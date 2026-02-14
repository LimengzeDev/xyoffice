function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

Vue.component('form-textarea', {
    props: {
        configuration: {
            type: [Object],
            default: function _default() {
                return {};
            }
        },
        // 是否显示配置按钮
        configIcon: {
            type: Boolean,
            default: false
        },
        // 当前控件的index,config 和 delete 会用到
        index: {
            type: Number,
            default: 0
        }
    },
    data: function data() {
        return {};
    },
    methods: {},
    render: function render(h) {
        var self = this;
        var item_icon = this.configIcon && this.configuration.config ? getConfigIcon(this, h) : [];
        var divProp = {
            class: {
                "form-item": true
            }
        };
        var labelProp = {
            class: {
                "form-label": true
            },
            domProps: {
                innerHTML: this.configuration.label
            }
        };
        var inputBlock = {
            class: {
                "input-block": true
            }
        };
        var textarea = {
            // :class api 设置样式
            class: {
                "form-textarea": true
            },
            // DOM 属性
            domProps: {
                id: "textarea" + this.configuration.maxnum,
                placeholder: this.configuration.placeholder || "这是一个输入框",
                value: this.configuration.config && this.configIcon ? "" : this.configuration.value
            },
            // 正常的 HTML 特性
            attrs: {
                maxlength: this.configuration.maxLength || 20
            },
            // 组件 props
            props: {},
            style: {},
            on: {
                "input": function input(event) {
                    self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, event.target.value, event.target.value);
                }
            }
        };
        var children = [h('label', labelProp), h('div', inputBlock, [h('textarea', textarea)])];
        return h('div', divProp, children.concat(item_icon));
    },
    mounted: function mounted() {
        this.$nextTick(function () {
            // 回填默认值
            var defaultValue = "";
            this.$parent.$emit('handler-value-change', this.index, this.configuration.label, this.configuration.name, defaultValue, defaultValue);
        });
    }
});
Vue.component('form-config-textarea', {
    props: {
        // 当前控件的配置
        cdata: {
            type: Object,
            default: function _default() {
                var _ref;

                return _ref = {
                    class: "",
                    // 对应数据库内类型
                    type: 'textarea',
                    // 是否可配置
                    config: true,
                    // 控件左侧label内容
                    label: '多行文本',
                    // 值
                    value: '',
                    // 提示
                    placeholder: '请输入详情',
                    // 是否显示行内元素
                    inlineBlock: false,
                    // 是否必填
                    require: true,
                    // 最大长度
                    maxLength: 20
                }, _defineProperty(_ref, "value", ''), _defineProperty(_ref, "name", ''), _defineProperty(_ref, "ruleError", '该字段不能为空'), _ref;
            }
        },
        // 当前控件的index,config 和 delete 会用到
        index: {
            type: Number,
            default: 0
        }
    },
    data: function data() {
        return {};
    },
    template: "\n    <div class=\"form-config form-config-textarea\" style=\"display: none;\">\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u6807\u9898</label>\n        <div class=\"input-block\">\n            <input maxlength=\"20\" class=\"form-input\" type=\"text\" placeholder=\"\u8BF7\u8F93\u5165\u6807\u9898\" v-model=\"cdata.label\" />\n        </div>\n    </div>\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u63D0\u793A\u6587\u5B57</label>\n        <div class=\"input-block\">\n            <input maxlength=\"20\" class=\"form-input\" type=\"text\" :placeholder=\"cdata.label\" v-model=\"cdata.placeholder\">\n        </div>\n    </div>\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u662F\u5426\u5FC5\u586B</label>\n        <div class=\"input-block\">\n            <label>\n                <input class=\"form-checkbox\" type=\"checkbox\" v-model=\"cdata.require\" />\n                <span>\u5FC5\u586B</span>\n            </label>\n        </div>\n    </div>\n</div>\n    "
});
var textAreaControl = {
    class: "",
    // 对应数据库内类型
    type: 'textarea',
    // 是否可配置
    config: true,
    // 控件左侧label内容
    label: '多行文本',
    placeholder: '请输入详情',
    // 是否显示行内元素
    inlineBlock: false,
    // 是否必填
    require: false,
    // 最大长度
    maxLength: 20,
    value: '',
    // 表单name
    name: '',
    // 验证错误提示信息
    ruleError: '该字段不能为空'
};