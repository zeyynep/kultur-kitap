// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    ignores: ['server-api/data/**', 'public/**', '.output/**', 'scripts/generate_catalogs.py']
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'vue/multi-word-component-names': 'off',
      'vue/no-v-html': 'off',
      'no-console': 'off',
      // Form hata nesneleri reaktif kayıtlardır; alan anahtarıyla silme bilinçli bir tercihtir
      '@typescript-eslint/no-dynamic-delete': 'off'
    }
  }
)
