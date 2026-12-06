import next from '@next/eslint-plugin-next'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['.next/**', '.velite/**', '.playwright/**', '.playwright-cli/**', 'public/static/**', 'playwright-report/**', 'test-results/**', 'next-env.d.ts']),
  ...tseslint.configs.recommended,
  next.configs['core-web-vitals']
])
