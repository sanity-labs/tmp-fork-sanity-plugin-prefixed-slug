import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'lib',
  minify: true,
  // Leave package.json#sideEffects as authored instead of writing a computed value on build
  sideEffects: false,
  // Remove this block to enable strict export validation
  tsdoc: {
    rules: {
      'ae-forgotten-export': 'off',
      'ae-incompatible-release-tags': 'off',
      'ae-internal-missing-underscore': 'off',
      'ae-missing-release-tag': 'off',
    },
  },
})
