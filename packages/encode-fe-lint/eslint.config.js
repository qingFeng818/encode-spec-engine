import {
  defaultConfigs,
  typescriptConfigs,
  reactConfigs,
  vueConfigs,
  typescriptReactConfigs,
  typescriptVueConfigs,
} from 'encode-eslint-config/flat.js';

import prettierConfig from 'eslint-config-prettier';

// Vue 项目（JavaScript）
export default [...vueConfigs, prettierConfig];
