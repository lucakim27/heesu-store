import type { Principle, Spec } from '@/types/about';

// Text values are translation keys under "about" in app.json
export const PRINCIPLES: Principle[] = [
	{
		code : '01',
		title : 'principles.information.title',
		description : 'principles.information.description',
	},
	{
		code : '02',
		title : 'principles.browsing.title',
		description : 'principles.browsing.description',
	},
	{
		code : '03',
		title : 'principles.categories.title',
		description : 'principles.categories.description',
	}
];

export const SPECS: Spec[] = [
	{ label : 'specs.founded.label', value : 'specs.founded.value' },
	{ label : 'specs.studio.label', value : 'specs.studio.value' },
	{ label : 'specs.lineup.label', value : 'specs.lineup.value' },
	{ label : 'specs.warranty.label', value : 'specs.warranty.value' }
];
