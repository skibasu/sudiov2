import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist/**', 'vendor/**']),
  js.configs.recommended,
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.recommended]
  },
  {
    files: ['{assets,Components}/**/*.{js,ts}'],
    languageOptions: { globals: globals.browser }
  },
  {
    files: ['*.js'],
    languageOptions: { globals: globals.node }
  }
])
