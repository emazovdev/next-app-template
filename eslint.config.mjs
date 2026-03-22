import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import prettier from 'eslint-config-prettier'

import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'

export default defineConfig([
	...nextVitals,

	{
		files: ['**/*.ts', '**/*.tsx'],

		languageOptions: {
			parser: tsParser,
		},

		plugins: {
			'@typescript-eslint': tsPlugin,
		},

		rules: {
			'no-console': 'warn',

			// отключаем базовое
			'no-unused-vars': 'off',

			// включаем TS версию
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
				},
			],
		},
	},

	prettier,

	globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])
