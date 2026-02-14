Vue.component('form-select', {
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
        // 表单元素容器
        var formItemOptions = {
            class: {
                "form-item": true
            }
            // label标签
        };var formLabelOptions = {
            class: {
                "form-label": true
            },
            domProps: {
                innerHTML: this.configuration.label
            }
            // 行内元素容器
        };var inputInlineOption = {
            class: {
                "input-inline": true
            }
            // 下拉框选项
        };var options = [];
        for (var i = 0; i < this.configuration.optionItems.length; i++) {
            var optionOption = {
                domProps: {
                    value: i.toString(),
                    innerHTML: this.configuration.optionItems[i]
                },
                class: {
                    "form-option": true
                }
            };
            options.push(h('option', optionOption));
        }
        // 下拉框元素
        var selectOption = {
            // :class api 设置样式
            class: {
                "form-select": true
            },
            // DOM 属性
            domProps: {
                id: "select" + this.configuration.maxnum,
                value: this.configuration.config && this.configIcon ? options[0].data.domProps.value : this.configuration.value
            },
            // 正常的 HTML 特性
            attrs: {},
            // 组件 props
            props: {},
            style: {},
            on: {
                change: function change(event) {
                    var value = event.target.value;
                    var text = self.configuration.optionItems[parseInt(value)];
                    self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, text, value);
                }
            }

            // var selectDom=
        };var children = [h('label', formLabelOptions), h('div', inputInlineOption, [h('select', selectOption, options)])];
        return h('div', formItemOptions, children.concat(item_icon));
    },
    mounted: function mounted() {
        this.$nextTick(function () {
            // 回填默认值
            var defaultValue = this.configuration.optionItems[0] ? 0 : '';
            var defaultText = this.configuration.optionItems[0] ? this.configuration.optionItems[0] : "";
            this.$parent.$emit('handler-value-change', this.index, this.configuration.label, this.configuration.name, defaultText, defaultValue);
        });
    }
});
Vue.component('form-config-select', {
    props: {
        cdata: {
            type: [Object],
            default: function _default() {
                return {
                    class: "",
                    // 对应数据库内类型
                    type: 'select',
                    // 是否可配置
                    config: true,
                    // 控件左侧label内容
                    label: '下拉菜单',
                    // 是否必填
                    require: true,
                    // 选项内数据
                    optionItems: ["选项一", "选项二", "选项三"],
                    value: '',
                    // 表单name
                    name: '',
                    // 验证错误提示信息
                    ruleError: '该字段不能为空'
                };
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
    methods: {
        getItemsTexts: function getItemsTexts() {
            var value = "";
            if (this.cdata.optionItems) {
                value = this.cdata.optionItems.join("\n");
            }
            return value;
        },
        itemChange: function itemChange(e) {
            this.cdata.optionItems = e.target.value.split("\n");
        }
    },
    template: "\n    <div class=\"form-config form-config-select\" style=\"display: none;\">\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u6807\u9898</label>\n        <div class=\"input-block\">\n            <input maxlength=\"20\" class=\"form-input\" type=\"text\" placeholder=\"\u8BF7\u8F93\u5165\u6807\u9898\" v-model=\"cdata.label\" />\n        </div>\n    </div>\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u9009\u9879\u8BBE\u7F6E</label>\n        <div class=\"input-block\">\n           <textarea class=\"form-textarea\" rows=\"5\" :value='getItemsTexts()' @input=\"itemChange\"></textarea>\n        </div>\n    </div> \n    <div class=\"config-item\">\n        <label class=\"form-label\">\u662F\u5426\u5FC5\u586B</label>\n        <div class=\"input-block\">\n            <label>\n                <input class=\"form-checkbox\" type=\"checkbox\" v-model=\"cdata.require\" />\n                <span>\u5FC5\u586B</span>\n            </label>\n        </div>\n    </div>\n</div>\n    "
});
var selectControl = {
    class: "",
    // 对应数据库内类型
    type: 'select',
    // 是否可配置
    config: true,
    // 控件左侧label内容
    label: '下拉菜单',
    // 是否必填
    require: false,
    // 选项内数据
    optionItems: ["选项一", "选项二", "选项三"],
    value: '1',
    // 表单name
    name: '',
    // 验证错误提示信息
    ruleError: '该字段不能为空'
};