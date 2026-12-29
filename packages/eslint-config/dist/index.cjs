var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// index.js
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_eslint_parser = __toESM(require("@babel/eslint-parser"), 1);
var import_compat = require("@eslint/compat");
var import_js = __toESM(require("@eslint/js"), 1);
var import_config = require("eslint/config");
var import_eslint_plugin_import = __toESM(require("eslint-plugin-import"), 1);
var import_eslint_plugin_vue = __toESM(require("eslint-plugin-vue"), 1);
var import_vue_eslint_parser = __toESM(require("vue-eslint-parser"), 1);

// rules/base/best-practices.js
var config = {
  rules: {
    // 强制 getter 和 setter 在对象中成对出现
    "accessor-pairs": "off",
    // 某些数组方法的回调函数中必须包含 return 语句
    "array-callback-return": ["error", { allowImplicit: true }],
    // 把 var 语句看作是在块级作用域范围之内，不能在块外使用
    "block-scoped-var": "error",
    // 强制类的方法使用 this
    "class-methods-use-this": ["off", { exceptMethods: [] }],
    // 设置圈复杂度最大值
    // @reason IDE 插件会把大段代码标红，影响编码体验，此类问题适合做后置检查
    complexity: ["off", 10],
    // 要求 return 语句要么总是指定返回的值，要么不指定
    "consistent-return": "off",
    // 多行语句必须用大括号包裹，单行语句推荐用大括号包裹
    curly: ["error", "multi-line"],
    // switch 语句需要始终包含 default 分支
    "default-case": ["warn", { commentPattern: "^no default$" }],
    // 统一在点号之前换行
    // @unessential
    "dot-location": ["error", "property"],
    // 优先使用 . 访问对象的属性
    "dot-notation": ["error", { allowKeywords: true }],
    // 使用严格相等运算符
    eqeqeq: ["warn", "always", { null: "ignore" }],
    // for-in 循环中需要对 key 进行验证
    "guard-for-in": "warn",
    // enforce a maximum number of classes per file
    "max-classes-per-file": "off",
    // 禁止使用 alert
    "no-alert": "warn",
    // 禁止使用 arguments.caller 和 arguments.callee
    "no-caller": "error",
    // case 或 default 字句出现词法声明时，必须用块包裹
    "no-case-declarations": "error",
    // 禁止使用看起来像除法的正则表达式
    "no-div-regex": "off",
    // 如果一个 if 语句的结果总是返回一个 return 语句，那么最后的 else 是不必要的
    // @reason 很多人习惯写 else return
    "no-else-return": "off",
    // 不要出现空函数
    "no-empty-function": [
      "error",
      { allow: ["arrowFunctions", "functions", "methods"] }
    ],
    // 不要在解构中出现空模式，即 {} 或 []
    "no-empty-pattern": "error",
    // 与 null 的比较必须使用严格等于操作符
    "no-eq-null": "off",
    // 禁止使用 eval
    // @unessential 部分场景必须使用 eval
    "no-eval": "error",
    // 禁止扩展原生对象
    "no-extend-native": "error",
    // 禁止不必要的 .bind() 调用
    "no-extra-bind": "error",
    // 禁止不必要的 label
    "no-extra-label": "error",
    // 不要让 case 语句落空
    "no-fallthrough": "error",
    // 不要省略小数点前或小数点后的 0
    "no-floating-decimal": "error",
    // 禁止对原生对象或只读的全局对象进行赋值
    "no-global-assign": ["error", { exceptions: [] }],
    // 禁止使用较短的符号实现类型转换
    "no-implicit-coercion": [
      "off",
      { boolean: false, number: true, string: true, allow: [] }
    ],
    // 禁止在全局范围使用变量和函数声明
    // @reason 这条在 "parserOptions": { "sourceType": "module" } 下不起作用
    "no-implicit-globals": "off",
    // 禁止使用类 eval 的方法，如 setTimeout 传入字符串
    // @unessential
    "no-implied-eval": "error",
    // 禁止在 class 外使用 this
    "no-invalid-this": "off",
    // 禁止使用 __iterator__ 属性
    "no-iterator": "error",
    // 不要使用 label
    "no-labels": ["warn", { allowLoop: false, allowSwitch: false }],
    // 禁止使用不必要的代码块
    "no-lone-blocks": "error",
    // 禁止在循环中的函数内出现外部作用域中定义且会发生变化的变量，以防止闭包副作用
    "no-loop-func": "error",
    // 禁止使用魔术数字
    // @reason 魔术数字影响代码可读性，建议提取为常量
    "no-magic-numbers": [
      "off",
      {
        ignore: [],
        ignoreArrayIndexes: true,
        enforceConst: true,
        detectObjects: false
      }
    ],
    // 禁止出现多个连续空格
    // @unessential
    "no-multi-spaces": ["error", { ignoreEOLComments: false }],
    // 禁止使用多行字符串
    "no-multi-str": "error",
    // 禁止单独 new 一个构造函数而不用于赋值或比较
    "no-new": "error",
    // 不要使用 Function 构造函数创建函数
    // @reason Function 构造函数存在安全风险，性能较差
    "no-new-func": "error",
    // 不要使用 new Number/String/Boolean
    // @reason 使用字面量更简洁高效
    "no-new-wrappers": "error",
    // 禁用八进制字面量
    "no-octal": "error",
    // 禁止在字符串字面量中使用八进制转义序列，如 var foo = 'Copyright \251';
    "no-octal-escape": "error",
    // 不要修改函数参数
    // @reason 修改函数参数可能导致意外的副作用
    "no-param-reassign": [
      "warn",
      {
        props: true,
        ignorePropertyModificationsFor: [
          "acc",
          "e",
          "ctx",
          "draft",
          "req",
          "request",
          "res",
          "response",
          "$scope"
        ]
      }
    ],
    // 禁止使用 __proto__ 属性
    // @reason __proto__ 已废弃，应使用 Object.getPrototypeOf/setPrototypeOf
    "no-proto": "error",
    // 不要重复声明变量和函数
    // @reason 重复声明会导致变量覆盖，引发潜在错误
    "no-redeclare": "error",
    // 禁止使用某些对象的某些属性
    // @reason 可用于禁用特定 API 或不安全的属性
    "no-restricted-properties": "off",
    // 禁止在 return 语句中赋值
    // @reason return 语句中的赋值会降低代码可读性
    "no-return-assign": ["error", "always"],
    // 禁止不必要的 return await
    // @reason return await 会增加额外的 Promise 包装，降低性能
    "no-return-await": "warn",
    // 禁止使用 javascript:url，如 location.href = 'javascript:void(0)';
    // @unessential
    "no-script-url": "error",
    // 禁止自我赋值
    "no-self-assign": "error",
    // 禁止自我比较
    "no-self-compare": "error",
    // 禁止使用逗号操作符，除非用于 for 循环条件或明确用小括号包裹
    "no-sequences": "error",
    // 不要抛出字面量异常
    "no-throw-literal": "warn",
    // 禁用不变的循环条件
    // @reason 不变的循环条件可能导致无限循环
    "no-unmodified-loop-condition": "warn",
    // 禁止出现未使用的表达式
    "no-unused-expressions": [
      "error",
      {
        allowShortCircuit: true,
        allowTernary: true,
        allowTaggedTemplates: true
      }
    ],
    // 禁止未使用的标签
    "no-unused-labels": "error",
    // 禁用不必要的 .call() 和 .apply()
    "no-useless-call": "off",
    // 禁用不必要的 catch
    "no-useless-catch": "error",
    // 禁止不必要的字符串拼接
    "no-useless-concat": "error",
    // 禁止不必要的转义字符
    "no-useless-escape": "error",
    // 禁止多余的 return; 语句
    "no-useless-return": "error",
    // 不要使用 void 运算符
    "no-void": "error",
    // 禁止在注释中使用特定的警告术语
    "no-warning-comments": [
      "off",
      { terms: ["todo", "fixme"], location: "start" }
    ],
    // 禁止使用 with
    "no-with": "error",
    // ===== ESLint v9.x/v10.x 新增规则 =====
    // 禁止空的静态块
    // @reason 空的静态块没有意义，可能是代码错误
    "no-empty-static-block": "warn",
    // 禁止在 Promise executor 中返回值
    // @reason Promise executor 的返回值会被忽略，可能导致意外行为
    "no-promise-executor-return": "warn",
    // ===== ESLint v10.x 新增规则 =====
    // 禁止从未赋值的变量
    // @reason 从未赋值的变量通常是错误，可能导致 undefined 值
    "no-unassigned-vars": "warn",
    // 禁止无效的赋值
    // @reason 无效的赋值（如 x = x）没有意义，可能是代码错误
    "no-useless-assignment": "warn",
    // 保留捕获的错误
    // @reason 捕获的错误应该被使用或重新抛出，否则可能隐藏异常
    "preserve-caught-error": "warn",
    // Promise 的 reject 需要传入 Error 对象
    "prefer-promise-reject-errors": ["warn", { allowEmptyReject: true }],
    // 使用 parseInt() 方法时总是带上基数
    // @deprecated 在 ESLint v10.x 中选项已废弃，建议使用默认行为
    radix: "warn",
    // 禁止使用不带 await 表达式的 async 函数
    "require-await": "off",
    // 强制正则使用 u 参数
    "require-unicode-regexp": "off",
    // 要求所有的 var 声明出现在它们所在的作用域顶部
    "vars-on-top": "off",
    // 将立即执行函数表达式（IIFE）用小括号包裹
    "wrap-iife": ["error", "any", { functionPrototypeMethods: false }],
    // 使用 color === 'red' 而不是 'red' === color
    yoda: "warn"
  }
};
var best_practices_default = config;

// rules/base/possible-errors.js
var possible_errors_default = {
  rules: {
    // for 循环中的计数器应朝着正确方向移动
    "for-direction": "error",
    // getter 需要有返回值
    "getter-return": ["error", { allowImplicit: true }],
    // 不要使用 async 函数作为 Promise 的 executor
    "no-async-promise-executor": "error",
    // 不要在循环中使用 await，应使用 Promise.all()
    "no-await-in-loop": "warn",
    // 不要与负零进行比较
    "no-compare-neg-zero": "error",
    // 不要在条件表达式中使用赋值语句
    "no-cond-assign": ["error", "always"],
    // 生产环境禁止使用 console
    "no-console": "warn",
    // 不要在条件表达式中使用常量
    "no-constant-condition": "warn",
    // 禁止在正则中使用 ctrl 键的 ASCII 码
    "no-control-regex": "off",
    // 禁止使用 debugger
    "no-debugger": "error",
    // 函数的参数列表中禁止出现重复命名的参数
    "no-dupe-args": "error",
    // 对象中禁止出现重复命名的 key
    "no-dupe-keys": "error",
    // switch 语句中禁止出现重复的 case
    "no-duplicate-case": "error",
    // 不要出现空代码块
    "no-empty": "error",
    // 禁止在正则中使用空字符集 []，这不能匹配任何字符，可能是 typo
    "no-empty-character-class": "error",
    // 禁止对 catch 的入参重新赋值
    "no-ex-assign": "error",
    // 避免不必要的布尔类型转换
    "no-extra-boolean-cast": "error",
    // 禁止不必要的小括号
    "no-extra-parens": [
      "off",
      "all",
      {
        conditionalAssign: true,
        nestedBinaryExpressions: false,
        returnAssign: false,
        ignoreJSX: "all",
        // delegate to eslint-plugin-react
        enforceForArrowConditionals: false
      }
    ],
    // 禁止不必要的分号
    "no-extra-semi": "error",
    // 不要对函数声明重新赋值
    "no-func-assign": "error",
    // 不要在块中使用函数声明
    "no-inner-declarations": "error",
    // 禁止在 RegExp 构造函数中使用无效的正则表达式
    "no-invalid-regexp": "error",
    // 禁止不规则的空白符
    "no-irregular-whitespace": "error",
    // 禁止在正则的字符集语法 [] 中使用由多个字符点构成的字符
    "no-misleading-character-class": "error",
    // 禁止将全局对象 Math、JSON、Reflect 当作函数进行调用
    "no-obj-calls": "error",
    // 不要直接在对象上调用 Object.prototypes 上的方法
    // @unessential
    "no-prototype-builtins": "error",
    // 禁止在正则表达式中出现多个连续空格
    "no-regex-spaces": "error",
    // 禁用稀疏数组，如 var items = [,,];
    "no-sparse-arrays": "error",
    // 不要在普通字符串中出现模板字符串占位语法，如 "Hello ${name}!"，旨在防错写。
    // 但不排除有时普通字符串内容就是这样，因此这条开为 warn 级别
    "no-template-curly-in-string": "warn",
    // 避免令人困惑的多行表达式，多是由不加分号导致
    "no-unexpected-multiline": "error",
    // 不要在 return 等语句之后出现不可达的代码
    "no-unreachable": "error",
    // 禁止在 finally 中出现控制流语句，如 return, throw, break 或 continue
    "no-unsafe-finally": "error",
    // 禁止对关系运算符左边的运算元使用否定操作符，包括 in 和 instanceof
    "no-unsafe-negation": "error",
    // 避免因使用 await 或 yield 导致的竞争性赋值
    "require-atomic-updates": "warn",
    // 使用 Number.isNaN()，而不是直接与 NaN 进行比较
    // @reason Number.isNaN() 更准确
    "use-isnan": "error",
    // 同 typeof 表达式结果进行比较的值必须是有效的字符串，即 'undefined', 'object', 'boolean', 'number', 'string', 'function' 或 'symbol'
    "valid-typeof": ["error", { requireStringLiterals: true }],
    // ===== ESLint v10.x 新增规则 =====
    // 禁止重复的 else-if 条件
    // @reason 重复的条件可能是逻辑错误，应被检测为错误
    "no-dupe-else-if": "error",
    // 禁止常量二元表达式
    // @reason 常量表达式可能是代码错误，如 1 > 2 这样的条件永远为 false
    "no-constant-binary-expression": "warn"
  }
};

// rules/base/style.js
var style_default = {
  rules: {
    // 强制在数组开括号后和闭括号前换行
    "array-bracket-newline": "off",
    // 方括号内部两侧无空格-数组
    "array-bracket-spacing": ["error", "never"],
    // 强制数组元素间换行
    "array-element-newline": "off",
    // 单行代码块的大括号内部两侧有空格
    "block-spacing": ["error", "always"],
    // 大括号换行风格：one true brace style 风格，且单行代码块可不换行
    "brace-style": ["error", "1tbs", { allowSingleLine: true }],
    // 使用小驼峰命名风格
    camelcase: "off",
    // 强制或禁止对注释的第一个字母大写
    "capitalized-comments": "off",
    // 用逗号分隔的多行结构，始终加上最后一个逗号（单行不用）
    "comma-dangle": ["error", "always-multiline"],
    // 逗号的前面无空格，后面有空格
    "comma-spacing": ["error", { before: false, after: true }],
    // 用逗号分隔的多行结构，将逗号放到行尾
    "comma-style": ["error", "last"],
    // 方括号内部两侧无空格-计算属性
    "computed-property-spacing": ["error", "never"],
    // 使用一致的 this 别名
    "consistent-this": "off",
    // 在文件末尾保留一行空行
    "eol-last": ["warn", "always"],
    // 函数名与调用它的括号间无空格
    "func-call-spacing": ["error", "never"],
    // 要求函数名与赋值给它们的变量名或属性名相匹配
    "func-name-matching": [
      "off",
      "always",
      {
        includeCommonJSModuleExports: false
      }
    ],
    // 要求或禁止命名的函数表达式
    "func-names": "off",
    // 强制只能使用函数声明或函数表达式
    "func-style": "off",
    // 在函数的小括号内使用一致的换行风格
    "function-paren-newline": ["error", "consistent"],
    // 禁用指定的标识符
    "id-blacklist": "off",
    // 强制标识符的最小和最大长度
    "id-length": "off",
    // 要求标识符匹配一个指定的正则表达式
    "id-match": "off",
    // 隐式返回的箭头函数体不要换行
    // @reason 同 prettier 有冲突
    "implicit-arrow-linebreak": ["off", "beside"],
    // 使用 2 个空格缩进
    // @unessential
    indent: [
      "error",
      2,
      {
        SwitchCase: 1,
        VariableDeclarator: 1,
        outerIIFEBody: 1,
        // MemberExpression: null,
        FunctionDeclaration: {
          parameters: 1,
          body: 1
        },
        FunctionExpression: {
          parameters: 1,
          body: 1
        },
        CallExpression: {
          arguments: 1
        },
        ArrayExpression: 1,
        ObjectExpression: 1,
        ImportDeclaration: 1,
        flatTernaryExpressions: false,
        // list derived from https://github.com/benjamn/ast-types/blob/HEAD/def/jsx.js
        ignoredNodes: [
          "JSXElement",
          "JSXElement > *",
          "JSXAttribute",
          "JSXIdentifier",
          "JSXNamespacedName",
          "JSXMemberExpression",
          "JSXSpreadAttribute",
          "JSXExpressionContainer",
          "JSXOpeningElement",
          "JSXClosingElement",
          "JSXText",
          "JSXEmptyExpression",
          "JSXSpreadChild"
        ],
        ignoreComments: false
      }
    ],
    // JSX 属性使用双引号，不要使用单引号
    // @unessential
    "jsx-quotes": ["error", "prefer-double"],
    // 定义对象字面量时，key, value 之间有且只有一个空格
    "key-spacing": ["error", { beforeColon: false, afterColon: true }],
    // 关键字前后各一个空格
    "keyword-spacing": [
      "error",
      {
        before: true,
        after: true,
        overrides: {
          return: { after: true },
          throw: { after: true },
          case: { after: true }
        }
      }
    ],
    // 单行注释应单独一行写在被注释对象的上方，不要追加在某条语句的后面
    "line-comment-position": [
      "off",
      {
        position: "above",
        ignorePattern: "",
        applyDefaultPatterns: true
      }
    ],
    // 指定 unix 或 windows 风格的换行符
    "linebreak-style": "off",
    // 类成员之间保留一个空行
    "lines-between-class-members": [
      "off",
      "always",
      { exceptAfterSingleLine: false }
    ],
    // 要求在注释周围有空行
    "lines-around-comment": "off",
    // 控制语句的嵌套层级不要过深，不要超过 4 级
    // @reason 适合做后置检查
    "max-depth": ["off", 4],
    // 单行最大字符数：100
    "max-len": [
      "warn",
      100,
      2,
      {
        ignoreUrls: true,
        ignoreComments: false,
        ignoreRegExpLiterals: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true
      }
    ],
    // 文件最大行数：1000
    // @reason 适合做后置检查
    "max-lines": [
      "off",
      {
        max: 1e3,
        skipBlankLines: true,
        skipComments: true
      }
    ],
    // 函数最大行数：80
    // @reason 适合做后置检查
    "max-lines-per-function": [
      "off",
      {
        max: 80,
        skipBlankLines: true,
        skipComments: true,
        IIFEs: true
      }
    ],
    // 回调函数最大嵌套深度
    "max-nested-callbacks": "off",
    // 函数参数数量上限
    "max-params": ["off", 3],
    // 函数块最多允许的的语句数量
    "max-statements": ["off", 10],
    // 每一行中所允许的最大语句数量
    "max-statements-per-line": ["off", { max: 1 }],
    // 多行注释的风格
    "multiline-comment-style": ["off", "starred-block"],
    // 要求或禁止在三元操作数中间换行
    "multiline-ternary": ["off", "never"],
    // 使用大驼峰风格命名类和构造函数
    "new-cap": [
      "error",
      {
        newIsCap: true,
        newIsCapExceptions: [],
        capIsNew: false,
        capIsNewExceptions: [
          "Immutable.Map",
          "Immutable.Set",
          "Immutable.List"
        ]
      }
    ],
    // 禁止在调用构造函数时省略小括号
    "new-parens": "error",
    // 在长方法链式调用时进行换行
    "newline-per-chained-call": ["warn", { ignoreChainWithDepth: 4 }],
    // 不要使用 new Array() 和 Array() 创建数组，除非为了构造某一长度的空数组。
    "no-array-constructor": "error",
    // 不要使用按位操作符
    "no-bitwise": "warn",
    // 禁用 continue 语句
    "no-continue": "off",
    // 禁止行内注释
    "no-inline-comments": "off",
    // 禁止 if 作为唯一语句出现在 else 中，此时应写成 else if
    "no-lonely-if": "error",
    // 混合使用多种操作符时，用小括号包裹分组
    "no-mixed-operators": [
      "error",
      {
        groups: [
          ["%", "**"],
          ["%", "+"],
          ["%", "-"],
          ["%", "*"],
          ["%", "/"],
          ["**", "+"],
          ["**", "-"],
          ["**", "*"],
          ["**", "/"],
          ["&", "|", "^", "~", "<<", ">>", ">>>"],
          ["==", "!=", "===", "!==", ">", ">=", "<", "<="],
          ["&&", "||"],
          ["in", "instanceof"]
        ],
        allowSamePrecedence: false
      }
    ],
    // 不要混用空格和 tab
    "no-mixed-spaces-and-tabs": "error",
    // 禁止连续赋值
    "no-multi-assign": ["error"],
    // 禁止出现多个（大于 2 个）连续空行
    "no-multiple-empty-lines": ["error", { max: 2, maxEOF: 1 }],
    // 禁用否定的表达式
    "no-negated-condition": "off",
    // 不要使用嵌套的三元表达式
    "no-nested-ternary": "error",
    // 使用字面量创建对象
    "no-new-object": "error",
    // 不要使用一元自增自减运算符
    "no-plusplus": ["off", { allowForLoopAfterthoughts: true }],
    // 禁用特定的语法
    "no-restricted-syntax": "off",
    // 禁止使用 tab
    "no-tabs": "error",
    // 禁用三元操作符
    "no-ternary": "off",
    // 行尾不要留有空格
    "no-trailing-spaces": [
      "error",
      {
        skipBlankLines: false,
        ignoreComments: false
      }
    ],
    // 命名不要以下划线开头或结尾
    "no-underscore-dangle": "off",
    // 避免不必要的三元表达式
    "no-unneeded-ternary": ["error", { defaultAssignment: false }],
    // 禁止属性调用前有空格
    "no-whitespace-before-property": "error",
    // 省略大括号的单行语句前不要换行
    "nonblock-statement-body-position": ["error", "beside", { overrides: {} }],
    // 强制大括号内换行符的一致性
    "object-curly-newline": "off",
    // 大括号内部两侧有空格
    "object-curly-spacing": ["error", "always"],
    // 对象的属性需遵循一致的换行风格：即所有属性要么都换行，要么都写在一行
    "object-property-newline": [
      "error",
      {
        allowAllPropertiesOnSameLine: true
      }
    ],
    // 一条声明语句声明一个变量
    "one-var": ["error", "never"],
    // 一行声明一个变量
    "one-var-declaration-per-line": ["error", "always"],
    // 尽可能使用简写形式的赋值操作符
    "operator-assignment": ["warn", "always"],
    // 强制操作符使用一致的换行符
    // @note 已移至文件末尾的 ESLint v9.x/v10.x 新增规则部分
    // 块的开始和结束不能是空行
    "padded-blocks": [
      "warn",
      { blocks: "never", classes: "never", switches: "never" }
    ],
    // 要求或禁止在语句间填充空行
    "padding-line-between-statements": "off",
    // 使用扩展运算符替代 Object.assign
    "prefer-object-spread": "off",
    // 对象字面量的属性名不要用引号包裹，除非包含特殊字符
    "quote-props": [
      "error",
      "as-needed",
      { keywords: false, unnecessary: true, numbers: false }
    ],
    // 字符串优先使用单引号
    quotes: ["error", "single", { avoidEscape: true }],
    // 使用分号
    // @unessential
    semi: ["error", "always"],
    // 分号的前面无空格，后面有空格
    "semi-spacing": ["error", { before: false, after: true }],
    // 分号必须写在行尾
    // @unessential
    "semi-style": ["error", "last"],
    // 要求对对象属性名排序
    "sort-keys": ["off", "asc", { caseSensitive: false, natural: true }],
    // 要求对变量声明排序
    "sort-vars": "off",
    // 块的左大括号前有一个空格
    "space-before-blocks": "error",
    // 函数声明时，对于命名函数，参数的小括号前无空格；对于匿名函数和 async 箭头函数，参数的小括号前有空格
    "space-before-function-paren": [
      "error",
      {
        anonymous: "always",
        named: "never",
        asyncArrow: "always"
      }
    ],
    // 小括号内部两侧无空格
    "space-in-parens": ["error", "never"],
    // 中缀操作符两侧有空格
    "space-infix-ops": "error",
    // 一元操作符两侧无空格，包括 -、+、--、++、!、!!
    "space-unary-ops": [
      "error",
      {
        words: true,
        nonwords: false,
        overrides: {}
      }
    ],
    // 注释内容和注释符之间需留有一个空格
    "spaced-comment": [
      "error",
      "always",
      {
        line: {
          exceptions: ["-", "+"],
          markers: ["=", "!", "/"]
        },
        block: {
          exceptions: ["-", "+"],
          markers: ["=", "!"],
          balanced: true
        }
      }
    ],
    // switch 的 case 和 default 子句冒号前面无空格，后面有空格
    "switch-colon-spacing": ["error", { after: true, before: false }],
    // 模板字符串的 tag 后面无空格
    "template-tag-spacing": ["error", "never"],
    // 要求或禁止 Unicode 字节顺序标记 (BOM)
    "unicode-bom": ["off", "never"],
    // 要求正则表达式被括号括起来
    "wrap-regex": "off",
    // ===== ESLint v9.x/v10.x 新增规则 =====
    // 强制操作符换行风格：操作符放在行尾
    // @reason 操作符放在行尾更易读，与 prettier 对齐
    "operator-linebreak": [
      "warn",
      "after",
      { overrides: { "?": "before", ":": "before" } }
    ]
  }
};

// rules/base/variables.js
var import_globals = __toESM(require("globals"), 1);
var variables_default = {
  // 预设的全局变量，使用这些环境中的全局变量不会被 no-undef 报错
  // @link https://eslint.org/docs/latest/use/configure/language-options
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    globals: {
      ...import_globals.default.browser,
      // 浏览器环境
      ...import_globals.default.es2021,
      // ES2021 全局变量
      ...import_globals.default.jasmine,
      // Jasmine 测试框架
      ...import_globals.default.jest,
      // Jest 测试框架
      ...import_globals.default.jquery,
      // jQuery 库
      ...import_globals.default.mocha,
      // Mocha 测试框架
      ...import_globals.default.node
      // Node.js 环境
    }
  },
  rules: {
    // ===== 变量声明规则 =====
    // 强制或禁止在变量声明时进行赋值
    // @reason 允许声明时赋值，如 const a = 1
    "init-declarations": "off",
    // ===== 变量使用规则 =====
    // 禁止 delete 变量
    // @reason delete 操作符只能用于删除对象属性，不能用于删除变量
    "no-delete-var": "error",
    // 禁止标签与变量同名
    // @reason 避免标签和变量名冲突，提高代码可读性
    "no-label-var": "error",
    // 禁用使用特定的全局变量
    // @reason 可用于禁用某些全局变量，如 event、name 等
    "no-restricted-globals": "off",
    // 禁止变量与外层作用域已存在的变量同名
    // @reason 避免变量遮蔽，防止意外修改外层变量
    "no-shadow": "error",
    // 禁止使用保留字命名变量
    // @reason 防止使用 JavaScript 保留字作为变量名，如 if、for、while 等
    // @note 在 ESLint v10.x 中，此规则默认会报告 globalThis
    "no-shadow-restricted-names": "error",
    // 禁止使用未声明的变量
    // @reason 确保所有变量都已声明，避免全局变量污染
    "no-undef": "error",
    // 不要将变量初始化成 undefined
    // @reason undefined 是默认值，显式初始化为 undefined 没有意义
    "no-undef-init": "error",
    // 禁止使用 undefined
    // @reason 允许使用 undefined，某些场景下需要判断变量是否为 undefined
    "no-undefined": "off",
    // 声明的变量必须被使用
    // @reason 避免未使用的变量，减少代码冗余
    // vars: 'all' - 检查所有变量
    // args: 'after-used' - 只检查最后一个参数之后的未使用参数
    // ignoreRestSiblings: true - 忽略解构中的剩余属性
    "no-unused-vars": [
      "error",
      {
        vars: "all",
        args: "after-used",
        ignoreRestSiblings: true,
        caughtErrors: "all"
        // ESLint v10.x 默认值
      }
    ],
    // 不要在声明前就使用变量
    // @reason 函数声明会被提升，允许在声明前使用
    // functions: false - 允许在声明前使用函数
    // classes: false - 允许在声明前使用类（类不会被提升）
    // variables: false - 允许在声明前使用变量（变量声明会被提升）
    "no-use-before-define": [
      "error",
      {
        functions: false,
        classes: false,
        variables: false
      }
    ]
  }
};

// rules/base/es6.js
var es6_default = {
  rules: {
    // 箭头函数-函数体风格
    // @reason 允许灵活使用
    "arrow-body-style": [
      "off",
      "as-needed",
      { requireReturnForObjectLiteral: false }
    ],
    // 箭头函数-函数参数始终加上小括号
    // @reason 同 prettier 默认配置值一致：https://prettier.io/docs/en/options.html#arrow-function-parentheses
    "arrow-parens": ["warn", "always"],
    // 箭头函数的箭头前后各留一个空格
    // @unessential
    "arrow-spacing": ["error", { before: true, after: true }],
    // 子类的 constructor 中必须使用 super，非子类的 constructor 中不能使用 super
    // @reason 确保 ES6 类继承的正确性
    "constructor-super": "error",
    // 禁止构造函数返回值
    // @reason 构造函数返回值会导致意外的行为
    "no-constructor-return": "error",
    // ===== 对象和属性规则 =====
    // 禁止对类声明变量重新赋值
    // @reason 类声明是常量，不应被重新赋值
    "no-class-assign": "error",
    // 避免箭头函数与比较操作符产生混淆
    // @unessential
    "no-confusing-arrow": "error",
    // 禁止修改 const 声明的变量
    "no-const-assign": "error",
    // 避免重复的类成员命名
    "no-dupe-class-members": "error",
    // 不要用多个 import 引入同一模块
    // @reason replacedBy import/no-duplicates
    "no-duplicate-imports": "off",
    // 禁止使用 new Symbol
    "no-new-symbol": "error",
    // 禁止特定的 import
    "no-restricted-imports": [
      "off",
      {
        paths: [],
        patterns: []
      }
    ],
    // 在 constructor 中，禁止在调用 super() 前使用 this 或 super 关键字
    "no-this-before-super": "error",
    // 对象的属性名不要使用无必要的计算属性
    "no-useless-computed-key": "error",
    // 避免不必要的 constructor
    "no-useless-constructor": "error",
    // 禁止在解构/import/export时进行无用的重命名
    "no-useless-rename": [
      "error",
      {
        ignoreDestructuring: false,
        ignoreImport: false,
        ignoreExport: false
      }
    ],
    // 使用 const 或 let 声明变量，不要使用 var
    // @unessential
    "no-var": "error",
    // 使用对象属性和方法的简写语法
    // @unessential
    "object-shorthand": [
      "error",
      "always",
      {
        ignoreConstructors: false,
        avoidQuotes: true
      }
    ],
    // 回调函数使用箭头函数而不是匿名函数
    // @unessential
    "prefer-arrow-callback": [
      "error",
      {
        allowNamedFunctions: false,
        allowUnboundThis: true
      }
    ],
    // 优先使用 const，只有当变量会被重新赋值时才使用 let
    // @unessential
    "prefer-const": [
      "error",
      {
        destructuring: "any",
        ignoreReadBeforeAssign: true
      }
    ],
    // 使用对象和数组的解构
    "prefer-destructuring": [
      "warn",
      {
        VariableDeclarator: {
          array: false,
          object: true
        },
        AssignmentExpression: {
          array: false,
          object: false
        }
      },
      {
        enforceForRenamedProperties: false
      }
    ],
    // 禁止使用 parseInt() 进行二、八、十六禁止转换
    "prefer-numeric-literals": "off",
    // 使用 rest 操作符替代 arguments 对象
    "prefer-rest-params": "warn",
    // 使用扩展运算符 ... 替代 apply()
    "prefer-spread": "warn",
    // 使用模板字符串替代字符串拼接
    "prefer-template": "warn",
    // generator 函数内必须有 yield 语句
    "require-yield": "error",
    // 剩余和扩展操作符与操作对象间不应有空格
    "rest-spread-spacing": ["error", "never"],
    // 为 import 排序
    "sort-imports": [
      "off",
      {
        ignoreCase: false,
        ignoreMemberSort: false,
        memberSyntaxSortOrder: ["none", "all", "multiple", "single"]
      }
    ],
    // 创建 Symbol 时必须传入参数
    "symbol-description": "warn",
    // 模板字符串中的大括号内部两侧无空格
    // @unessential
    "template-curly-spacing": "warn",
    // yield* 表达式的 * 号前面无空格，后面有一个空格
    // @unessential
    "yield-star-spacing": ["error", "after"],
    // ===== ESLint v10.x 新增规则 =====
    // 禁止精度丢失
    // @reason 大数字可能导致精度丢失，ES6+ BigInt 可避免此问题
    "no-loss-of-precision": "error"
  }
};

// rules/base/strict.js
var strict_default = {
  rules: {
    // 不限制严格模式的使用
    strict: "off"
  }
};

// rules/imports.js
var imports_default = {
  settings: {
    "import/ignore": [
      "node_modules",
      "\\.(coffee|scss|css|less|hbs|svg|json)$"
    ]
  },
  rules: {
    /**
     * Static analysis
     */
    // ensure imports point to files/modules that can be resolved
    "import/no-unresolved": "error",
    // ensure named imports coupled with named exports
    "import/named": "error",
    // ensure default import coupled with default export
    "import/default": "error",
    // ensure imported namespaces contain dereferenced properties as they are dereferenced
    "import/namespace": "error",
    /**
     * Helpful warnings
     */
    // disallow invalid exports, e.g. multiple defaults
    "import/export": "error",
    // import 一个文件时，禁止 default import 的名字跟文件内的命名 export 相同
    "import/no-named-as-default": "error",
    // 访问 default export 的属性时，如果该文件有与属性同名的命名 export，则给出警告
    "import/no-named-as-default-member": "warn",
    // disallow use of jsdoc-marked-deprecated imports
    "import/no-deprecated": "off",
    // Forbid the use of extraneous packages
    "import/no-extraneous-dependencies": "off",
    // Forbid mutable exports
    "import/no-mutable-exports": "off",
    /**
     * Module systems
     */
    // Report potentially ambiguous parse goal (script vs. module)
    "import/unambiguous": "off",
    // disallow require()
    "import/no-commonjs": "off",
    // disallow AMD require/define
    "import/no-amd": "warn",
    // No Node.js builtin modules
    "import/no-nodejs-modules": "off",
    /**
     * Style guide
     */
    // import 语句需要放到模块的最上方
    // @unessential
    "import/first": "error",
    // 不要用多个 import 引入同一模块
    "import/no-duplicates": "error",
    // disallow namespace imports
    "import/no-namespace": "off",
    // Ensure consistent use of file extension within the import path
    "import/extensions": "off",
    // import 语句的排序
    "import/order": [
      "off",
      {
        groups: [
          "builtin",
          "external",
          "internal",
          "parent",
          "sibling",
          "index"
        ],
        "newlines-between": "never"
      }
    ],
    // 在最后一个 import / require 语句后保留一个空行
    "import/newline-after-import": "warn",
    // 当模块内只有一个 export 时，使用 default export
    "import/prefer-default-export": "off",
    // Restrict which files can be imported in a given folder
    "import/no-restricted-paths": "off",
    // Forbid modules to have too many dependencies
    "import/max-dependencies": ["off", { max: 10 }],
    // Forbid import of modules using absolute paths
    "import/no-absolute-path": "off",
    // Forbid require() calls with expressions
    "import/no-dynamic-require": "off",
    // prevent importing the submodules of other modules
    "import/no-internal-modules": [
      "off",
      {
        allow: []
      }
    ],
    // Forbid Webpack loader syntax in imports
    "import/no-webpack-loader-syntax": "off",
    // Prevent unassigned imports
    // importing for side effects is perfectly acceptable, if you need side effects.
    "import/no-unassigned-import": "off",
    // 禁止 import { default as foo } from './foo.js'
    // 应写成 import foo from './foo.js'
    "import/no-named-default": "off",
    // Reports if a module's default export is unnamed
    "import/no-anonymous-default-export": [
      "off",
      {
        allowArray: false,
        allowArrowFunction: false,
        allowAnonymousClass: false,
        allowAnonymousFunction: false,
        allowLiteral: false,
        allowObject: false
      }
    ],
    // This rule enforces that all exports are declared at the bottom of the file.
    "import/exports-last": "off",
    // Prefer named exports to be grouped together in a single export declaration
    "import/group-exports": "off",
    // forbid default exports. this is a terrible rule, do not use it.
    "import/no-default-export": "off",
    // 不要产生自引用
    "import/no-self-import": "error",
    // 不要产生循环引用
    "import/no-cycle": ["error", { maxDepth: Infinity }],
    // Ensures that there are no useless path segments
    "import/no-useless-path-segments": "off",
    // dynamic imports require a leading comment with a webpackChunkName
    "import/dynamic-import-chunkname": [
      "off",
      {
        importFunctions: [],
        webpackChunknameFormat: "[0-9a-zA-Z-_/.]+"
      }
    ],
    // Use this rule to prevent imports to folders in relative parent paths.
    "import/no-relative-parent-imports": "off"
  }
};

// rules/vue.js
var vue_default = {
  rules: {
    // 给 template 提供 eslint-disable 的能力，支持如下注释：
    // eslint-disable，eslint-enable，eslint-disable-line，eslint-disable-next-line
    "vue/comment-directive": "error",
    // 本条是对JS规约 no-unused-vars 的补充，防止变量被错误地标记为未使用
    "vue/jsx-uses-vars": "error",
    // 组件的 data 必须是一个函数
    "vue/no-shared-component-data": "error",
    // Prop 定义类型应该是构造函数
    "vue/require-prop-type-constructor": "error",
    // Prop 的默认值必须匹配它的类型
    "vue/require-valid-default-prop": "error",
    // 为 v-for 设置键值
    "vue/require-v-for-key": "error",
    // 避免 v-if 和 v-for 用在一起
    "vue/no-use-v-if-with-v-for": "warn",
    // 计算属性禁止包含异步方法
    "vue/no-async-in-computed-properties": "error",
    // 禁止在对象字面量中出现重复的键
    "vue/no-dupe-keys": "error",
    // 禁止出现重复的属性
    "vue/no-duplicate-attributes": "error",
    // 禁止出现语法错误
    // @link https://html.spec.whatwg.org/multipage/parsing.html#parse-errors
    "vue/no-parsing-error": [
      "error",
      {
        "x-invalid-end-tag": false,
        "invalid-first-character-of-tag-name": false
      }
    ],
    // 禁止使用 vue 中的关键字
    "vue/no-reserved-keys": "error",
    // 禁止在计算属性中对属性修改
    "vue/no-side-effects-in-computed-properties": "error",
    // 禁止 <template> 使用 key 属性
    "vue/no-template-key": "warn",
    // 禁止在 <textarea> 中出现 {{message}}
    "vue/no-textarea-mustache": "error",
    // 禁止注册没有使用的组件
    "vue/no-unused-components": "warn",
    // 禁止在 v-for 等指令或者 scope 中申明没有使用到的变量
    "vue/no-unused-vars": "warn",
    // <component> 必须有 v-bind:is
    "vue/require-component-is": "warn",
    // render 函数必须有返回值
    "vue/require-render-return": "error",
    // 计算属性必须有返回值
    "vue/return-in-computed-property": "error",
    // 强制在 v-on 指令使用 exact 修饰符，当同一个标签上有另一个带修饰符的 v-on 指令
    "vue/use-v-on-exact": "error",
    // 检查指令的合法性
    "vue/valid-template-root": "error",
    "vue/valid-v-bind": "error",
    "vue/valid-v-cloak": "error",
    "vue/valid-v-else-if": "error",
    "vue/valid-v-else": "error",
    "vue/valid-v-for": "error",
    "vue/valid-v-html": "error",
    "vue/valid-v-if": "error",
    "vue/valid-v-model": "error",
    "vue/valid-v-on": "error",
    "vue/valid-v-once": "error",
    "vue/valid-v-pre": "error",
    "vue/valid-v-show": "error"
  }
};

// index.js
var babelParserOptions = {
  requireConfigFile: false,
  babelOptions: {
    babelrc: false,
    configFile: false,
    parserOpts: {
      plugins: ["jsx"]
    }
  }
};
var index_default = (0, import_config.defineConfig)([
  {
    name: "encode/ignores",
    ignores: [
      "**/*.spec.js",
      // 所有测试文件
      "**/*.test.js",
      // 所有测试文件
      "dist/**",
      // 构建输出目录
      "build/**",
      // 构建输出目录
      "lib/**",
      // 构建输出目录
      "static/**",
      // 静态资源目录
      "node_modules/**",
      // Node.js 模块（默认忽略）
      "coverage/**",
      // 测试覆盖率报告
      ".git/**",
      // Git 目录
      "*.min.js",
      // 压缩文件
      "**/*-min.js",
      // 压缩文件
      "**/*.bundle.js",
      // 打包产物
      "vendor/**",
      // 第三方库目录
      "public/**",
      // 公共资源目录
      "demo/**",
      // 示例目录
      "zip/**",
      // 压缩包目录
      "sea-modules/**",
      // sea 模块目录
      "APP-META/**",
      // 应用元信息目录
      "test/fixtures/**"
      // 测试夹具
    ]
  },
  import_js.default.configs.recommended,
  {
    name: "encode/base",
    files: ["**/*.{js,mjs,cjs,jsx}"],
    languageOptions: {
      parser: import_eslint_parser.default,
      parserOptions: babelParserOptions
    },
    plugins: {
      // eslint-plugin-import 2.x 仍在读取 ESLint v10 已移除的 context.parserOptions，
      // 通过官方兼容工具修复后再注册
      import: (0, import_compat.fixupPluginRules)(import_eslint_plugin_import.default),
      vue: import_eslint_plugin_vue.default
    },
    extends: [
      best_practices_default,
      possible_errors_default,
      style_default,
      variables_default,
      es6_default,
      strict_default,
      imports_default
    ]
  },
  {
    name: "encode/vue",
    files: ["**/*.vue"],
    languageOptions: {
      parser: import_vue_eslint_parser.default,
      parserOptions: {
        parser: import_eslint_parser.default,
        ...babelParserOptions
      }
    },
    plugins: {
      vue: import_eslint_plugin_vue.default
    },
    extends: [vue_default]
  }
]);
