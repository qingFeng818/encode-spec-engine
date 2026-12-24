import path from 'path';
import requireAll from 'require-all';

const rules = requireAll({
  dirname: path.resolve(__dirname, 'rules'),
});

const configs = requireAll({
  dirname: path.resolve(__dirname, 'configs'),
});
const processors = {
  '.json': {
    preprocess(test) {
      return [`export default ${test}`];
    },
  },
};

export default {
  rules,
  configs,
  processors,
};
