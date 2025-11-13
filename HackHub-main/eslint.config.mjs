import nextPlugin from '@next/eslint-plugin-next'

export default [
  {
    ignores: ['node_modules', '.next', 'dist'],
  },
  // Next.js recommended rules (flat config object)
  nextPlugin.configs['core-web-vitals'],
]