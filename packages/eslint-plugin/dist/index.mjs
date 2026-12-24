// index.js
import path from "path";
import requireAll from "require-all";
var rules = requireAll({
  dirname: path.resolve(__dirname, "rules")
});
var configs = requireAll({
  dirname: path.resolve(__dirname, "configs")
});
var processors = {
  ".json": {
    preprocess(test) {
      return [`export default ${test}`];
    }
  }
};
var index_default = {
  rules,
  configs,
  processors
};
export {
  index_default as default
};
