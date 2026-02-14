Vue.component('form-calendarb', {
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
        },
        design: {
            type: Boolean,
            default: false
        }
    },
    data: function data() {
        return {};
    },
    computed: {
        calendarType: function calendarType() {
            switch (this.configuration.format) {
                case 'yyyy-MM-dd HH:mm':
                    return 'datetime';
                    break;
                case 'yyyy-MM':
                    return 'month';
                    break;
                case 'yyyy-MM-dd':
                default:
                    return 'date';
                    break;
            }
        }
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
        var inputInlineOption = {
            class: {
                "input-block": true
            }
        };

        var inputOption = {
            // :class api 设置样式
            class: {
                "form-input form-date-range": true
            },
            // DOM 属性
            domProps: {
                id: "calendarRang" + this.configuration.maxnum,
                placeholder: "请选择日期",
                type: "text",
                readOnly: true,
                value: this.configuration.config && this.configIcon ? "" : this.configuration.value
            },
            // 正常的 HTML 特性
            attrs: {},
            // 组件 props
            props: {},
            style: {},
            on: {}
        };
        var children = [h('label', formLabelOption), h('div', inputInlineOption, [h('input', inputOption)])];
        return h('div', formItemOption, children.concat(item_icon));
    },
    mounted: function mounted() {
        this.$nextTick(function () {
            var self = this;
            var defaultValue = "";
            self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, defaultValue, defaultValue);
            if (!this.design) {
                //日期范围
                laydate.render({
                    elem: '#' + $(this.$el).find(".form-date-range").attr("id"),
                    type: this.calendarType,
                    range: true,
                    format: this.configuration.format,
                    min: 0, //今天
                    max: 7, //7天后
                    done: function done(value, date, endDate) {
                        self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, value, value);
                    }
                });
            }
        });
    }
});
Vue.component('form-config-calendarb', {
    props: {
        cdata: {
            type: [Object],
            default: function _default() {
                return {
                    class: "",
                    // 对应数据库内类型
                    type: 'calendarb',
                    // 是否可配置
                    config: true,
                    // 控件左侧label内容
                    label: '日期区间',
                    // 是否必填
                    require: false,
                    // 默认值
                    value: '',
                    // 表单name
                    name: '',
                    format: 'yyyy-MM-dd HH:mm',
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
    template: '\n    <div class="form-config form-config-calendarb" style="display: none;">\n    <div class="config-item">\n        <label class="form-label">\u6807\u9898</label>\n        <div class="input-block">\n            <input maxlength="20" class="form-input" type="text" v-model="cdata.label" placeholder="\u8BF7\u8F93\u5165\u6807\u9898" />\n        </div>\n    </div>\n    <div class="config-item">\n        <label class="form-label">\u65E5\u671F\u683C\u5F0F</label>\n        <div class="input-block">\n            <div class="form-radio-group form-radio-group-vertical">\n                <label class="form-radio"><input type="radio" value="yyyy-MM-dd HH:mm" v-model="cdata.format"><span>\u5E74-\u6708-\u65E5 \u65F6:\u5206</span></label>\n                <label class="form-radio"><input type="radio" value="yyyy-MM-dd" v-model="cdata.format"><span>\u5E74-\u6708-\u65E5</span></label>\n                <label class="form-radio"><input type="radio" value="yyyy-MM" v-model="cdata.format"><span>\u5E74-\u6708</span></label>\n            </div>\n        </div>\n    </div>\n    <div class="config-item">\n        <label class="form-label">\u662F\u5426\u5FC5\u586B</label>\n        <div class="input-block">\n            <label>\n                <input class="form-checkbox" type="checkbox" v-model="cdata.require" />\n                <span>\u5FC5\u586B</span>\n            </label>\n        </div>\n    </div>\n</div>\n    '
});
var calendarBControl = {
    class: "",
    // 对应数据库内类型
    type: 'calendarb',
    // 是否可配置
    config: true,
    // 控件左侧label内容
    label: '日期区间',
    // 是否必填
    require: false,
    // 默认值
    value: '',
    // 表单name
    name: '',
    format: 'yyyy-MM-dd HH:mm',
    // 验证错误提示信息
    ruleError: '该字段不能为空'
};