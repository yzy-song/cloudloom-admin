/*
 * @Author: yzy
 * @Date: 2025-08-29 15:46:10
 * @LastEditors: yzy
 * @LastEditTime: 2025-08-29 16:10:58
 */
import vuetify from 'eslint-config-vuetify'

export default vuetify(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  skipFormatting,

  // ✅ 导入排序、单引号和分号配置
  {
    plugins: {
      import: pluginImport,
      perfectionist: pluginPerfectionist,
    },
    rules: {
      // 启用 perfectionist 插件的导入排序规则，这比 import/order 更简单
      'perfectionist/sort-imports': [
        'error',
        {
          type: 'natural',
          groups: [
            'type',
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
            'unknown',
          ],
          'newlines-between': 'ignore',
        },
      ],

      // 强制使用单引号，并忽略模板字面量
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true, allowTemplateLiterals: true }],

      // 强制不使用分号
      '@stylistic/semi': ['error', 'never'],

      // console.log 警告（但允许 warn 和 error）
      'no-console': ['warn', { allow: ['warn', 'error', 'log', 'info', 'debug'] }],

      // 关闭 Vue 里的一些规则
      'vue/multi-word-component-names': 'off',
      'vue/no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
)
