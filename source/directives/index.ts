import type { Directive, Plugin } from 'vue';

const modules = import.meta.glob<Record<string, Directive>>(
	['./*/*.ts', '!./*/*.{test,spec}.ts'],
	{ eager : true },
);

const directives: Plugin = {
	install(app) {
		for (const moduleObj of Object.values(modules)) {
			for (const [exportName, directive] of Object.entries(moduleObj)) {
				const name = exportName.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
				app.directive(name, directive);
			}
		}
	},
};

export default directives;
