module.exports = {
	root : true,
	env : {
		jest : true,
		es2021 : true
	},
	extends : [
		'plugin:vue/essential',
		'eslint:recommended',
		'@vue/typescript/recommended',
        'prettier',
	],
	ignorePatterns : ['/dist/**'],
	rules : {
		'no-console' : process.env.NODE_ENV !== 'development' ?  ['error', { allow : ['warn', 'error'] }] : 'off',
		'no-debugger' : process.env.NODE_ENV !== 'development' ? 'error' : 'off',
		'vue/multi-word-component-names' : 'off', // Disabled for atomic design pattern (atoms like button, card, icon, etc.)
		'vue/component-name-in-template-casing' : ['error', 'kebab-case'],
		'no-var' : 'off',
		semi : ['error', 'always'],
		indent : [1, 'tab'],
		'space-before-function-paren' : [
			'warn',
			{
				anonymous : 'always',
				named : 'never'
			}
		],
		'key-spacing' : [
			'warn',
			{
				beforeColon : true
			}
		],
		'operator-linebreak' : ['error', 'after'],
		'no-nested-ternary' : 'error',
		quotes : ['error', 'single'],
		'arrow-parens' : ['error', 'always'],
		// Vue-specific rules - downgraded to warnings for practicality
		'vue/require-valid-default-prop' : 'warn',
		'vue/no-v-for-template-key' : 'warn',
		'vue/require-v-for-key' : 'warn',
		'vue/no-unused-vars' : 'warn',
		'vue/no-multiple-template-root' : 'warn',
		'vue/no-v-model-argument' : 'warn',
		// `#name` for slots, not `v-slot:name`. A warning, not an error: existing
		// files switch when touched rather than in one mass rewrite.
		'vue/v-slot-style' : ['warn', { atComponent : 'v-slot', default : 'shorthand', named : 'shorthand' }],
		// TypeScript rules
		'@typescript-eslint/no-explicit-any' : 'warn',
		'@typescript-eslint/ban-types' : 'warn',
		'@typescript-eslint/no-empty-function' : 'warn',
		// General rules
		'no-empty' : 'warn',
		'prefer-const' : 'warn'
	},
	plugins : ['vue', '@typescript-eslint', 'prettier'],
	parser: 'vue-eslint-parser',
    parserOptions: {
        'parser': '@typescript-eslint/parser',
    },
	globals : {
		"_" : true
	}
};
