/**
 * ESLint flat config. Extends the `@wordpress/scripts` default config.
 */

/**
 * WordPress dependencies
 */
import defaultConfig from '@wordpress/scripts/config/eslint.config.cjs';

export default [
	{
		ignores: [
			'artifacts/**',
			'dist/**',
			'node_modules/**',
			'release/**',
			'vendor/**',
		],
	},
	...defaultConfig,
	{
		files: [ 'assets/js/**/*.js', 'src/js/**/*.js' ],
		languageOptions: {
			globals: {
				adminAutoshareForTwitter: 'readonly',
				ajaxurl: 'readonly',
				jQuery: 'readonly',
				wp: 'readonly',
			},
		},
		settings: {
			// Provided by WordPress at runtime (webpack externals), not installed.
			'import/core-modules': [
				'@wordpress/api-fetch',
				'@wordpress/components',
				'@wordpress/compose',
				'@wordpress/data',
				'@wordpress/date',
				'@wordpress/edit-post',
				'@wordpress/element',
				'@wordpress/i18n',
				'@wordpress/plugins',
				'@wordpress/primitives',
				'lodash',
			],
		},
	},
];
