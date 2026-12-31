import type { App, Component } from 'vue';

type ComponentModule = { default: Component };

const atomModules = import.meta.glob<ComponentModule>('./atoms/**/*.vue', { eager : true });
const moleculesModules = import.meta.glob<ComponentModule>('./molecules/**/*.vue', { eager : true });

// const organismModules = import.meta.glob<ComponentModule>('./organisms/**/*.vue', { eager : true });
// const templatesModules = import.meta.glob('./templates/**/*.vue', { eager: true });

const modules = {
	...atomModules,
	...moleculesModules
	// ...organismModules
};

function install(app: App) {
	for (const [path, componentConfig] of Object.entries(modules)) {
		const modulePath = path
			.replace(/^\.\//, '')
			.replace(/\.\w+$/, '')
			.split(/\//);

		const moduleName = `he-${modulePath.pop()}`;

		if (!app.component(moduleName)) {
			app.component(
				moduleName,
				componentConfig.default
			);
		}
	}
};

export default {
	install
};
