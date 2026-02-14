Vue.component('form-checkbox', {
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
        return {
            selected: {}
        };
    },
    methods: {},
    render: function render(h) {
        var self = this;
        var item_icon = this.configIcon && this.configuration.config ? getConfigIcon(this, h) : [];
        var formItemOption = {
            class: {
                "form-item": true
            }
        };
        var formLabelOption = {
            class: {
                "form-label": true
            },
            domProps: {
                innerHTML: this.configuration.label
            }
        };
        var inputBlockOption = {
            class: {
                "input-block": true
            }
        };
        var checkboxGroupOption = {
            class: {
                "form-checkbox-group": true,
                "form-checkbox-group-vertical": this.configuration.orientation == "vertical"
            }
        };
        var checkboxs = [];
        for (var i = 0; i < this.configuration.checkboxItems.length; i++) {
            var checked = this.configuration.config && this.configIcon ? false : (',' + this.configuration.value + ',').indexOf(',' + i.toString() + ',') > -1;
            if (checked) {
                self.selected[i.toString()] = this.configuration.checkboxItems[i];
            }
            var checkBoxOption = {
                // :class api 设置样式
                class: {},
                // DOM 属性
                domProps: {
                    id: "checkbox" + this.configuration.maxnum + (i + 1).toString(),
                    type: "checkbox",
                    value: i.toString(),
                    name: "checkbox" + this.configuration.maxnum.toString(),
                    checked: checked
                },
                // 正常的 HTML 特性
                attrs: {},
                // 组件 props
                props: {},
                style: {},
                on: {
                    change: function change(event) {
                        if (event.target.checked) {
                            self.selected[event.target.value] = self.configuration.checkboxItems[parseInt(event.target.value)];
                        } else {
                            delete self.selected[event.target.value];
                        }
                        var valueArray = [];
                        var textArray = [];
                        for (var key in self.selected) {
                            if (self.selected.hasOwnProperty(key)) {
                                valueArray.push(key);
                                textArray.push(self.selected[key]);
                            }
                        }
                        self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, textArray.join(','), valueArray.join(','));
                    }
                }
            };
            checkboxs.push(h('label', {
                class: {
                    "form-checkbox": true
                }
            }, [h('input', checkBoxOption), h('span', this.configuration.checkboxItems[i])]));
        }
        var children = [h('label', formLabelOption), h('div', inputBlockOption, [h('div', checkboxGroupOption, checkboxs)])];
        return h('div', formItemOption, children.concat(item_icon));
    },
    mounted: function mounted() {
        this.$nextTick(function () {
            // 回填默认值
            var defaultValue = '';
            this.$parent.$emit('handler-value-change', this.index, this.configuration.label, this.configuration.name, defaultValue, defaultValue);
        });
    }
});
Vue.component('form-config-checkbox', {
    props: {
        cdata: {
            type: [Object],
            default: function _default() {
                return {
                    class: "",
                    // 对应数据库内类型
                    type: 'checkbox',
                    // 是否可配置
                    config: true,
                    // 控件左侧label内容
                    label: '复选框',
                    // 单选框的排列方式
                    orientation: "horizontal",
                    // 是否必填
                    require: true,
                    // 选项内数据
                    checkboxItems: ["选项一", "选项二", "选项三"],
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
            if (this.cdata.checkboxItems) {
                value = this.cdata.checkboxItems.join("\n");
            }
            return value;
        },
        itemChange: function itemChange(e) {
            this.cdata.checkboxItems = e.target.value.split("\n");
        }
    },
    template: "\n<div class=\"form-config form-config-checkbox\" style=\"display: none;\">\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u6807\u9898</label>\n        <div class=\"input-block\">\n            <input maxlength=\"20\" class=\"form-input\" type=\"text\" placeholder=\"\u8BF7\u8F93\u5165\u6807\u9898\" v-model=\"cdata.label\" />\n        </div>\n    </div>\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u9009\u9879\u8BBE\u7F6E</label>\n        <div class=\"input-block\">\n           <textarea class=\"form-textarea\" rows=\"5\" :value='getItemsTexts()' @input=\"itemChange\"></textarea>\n        </div>\n    </div>\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u6392\u5217\u65B9\u5F0F</label>\n        <div class=\"input-block\">\n            <label class=\"form-radio\"><input type=\"radio\" value=\"horizontal\" v-model=\"cdata.orientation\"><span>\u6A2A\u5411</span></label>\n            <label class=\"form-radio\"><input type=\"radio\" value=\"vertical\" v-model=\"cdata.orientation\"><span>\u7EB5\u5411</span></label>\n        </div>\n    </div>\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u662F\u5426\u5FC5\u586B</label>\n        <div class=\"input-block\">\n            <label>\n                <input class=\"form-checkbox\" type=\"checkbox\" v-model=\"cdata.require\" />\n                <span>\u5FC5\u586B</span>\n            </label>\n        </div>\n    </div>\n</div>\n    "
});
var checkBoxControl = {
    class: "",
    // 对应数据库内类型
    type: 'checkbox',
    // 是否可配置
    config: true,
    // 控件左侧label内容
    label: '复选框',
    // 单选框的排列方式
    orientation: "horizontal",
    // 是否必填
    require: false,
    // 选项内数据
    checkboxItems: ["选项一", "选项二", "选项三"],
    // 值
    value: '',
    // 表单name
    name: '',
    // 验证错误提示信息
    ruleError: '该字段不能为空'
};