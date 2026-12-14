// @ts-check
import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'
import prettier from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/coverage/**',
      'apps/www/src/routeTree.gen.ts',
      'templates/*/src/routeTree.gen.ts',
      'templates/*/dist/**',
      'apps/www/public/**',
      '.specify/**',
      // Spec Kit artifacts: integration snippets are fragments, not modules.
      'specs/*/integration/**',
      '.claude/skills/**',
      'packages/react/dist/**',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
    },
  },
  {
    // Build scripts run under Node.
    files: ['scripts/**/*.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['apps/www/**/*.{ts,tsx}', 'templates/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks },
    rules: { ...reactHooks.configs.recommended.rules },
  },
  {
    // Registry items ship to other people's projects: they may only import shadcn primitives,
    // the shared lib and npm packages. Nothing from the docs site may leak in.
    files: ['apps/www/registry/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/routes/**',
                '@/docs/**',
                '@/demos/**',
                '@/components/site-*',
                '@registry/**',
              ],
              message:
                'Registry items import only @/components/ui/*, @/lib/* and npm packages (constitution: Registry rules).',
            },
          ],
        },
      ],
    },
  },
  {
    // Stock shadcn files are copied, not written here: keep them as the CLI emits them.
    files: ['apps/www/src/components/ui/**/*.tsx', 'templates/*/src/components/ui/**/*.tsx'],
    rules: { 'react-hooks/set-state-in-effect': 'off' },
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    ...tseslint.configs.disableTypeChecked,
  },
  prettier,
)
