var form_item = {};
var for_item_num = {};

var formItemRender = function formItemRender(_self, h) {
    {
        return [h("form-" + _self.obj.type, {
            props: {
                configuration: _self.obj,
                configIcon: _self.configIcon,
                index: _self.index,
                design: _self.design
            }
        })];
    }
};
form_item["input"] = formItemRender;
form_item["textarea"] = formItemRender;
form_item["radio"] = formItemRender;
form_item["checkbox"] = formItemRender;
form_item["select"] = formItemRender;
form_item["calendara"] = formItemRender;
form_item["calendarb"] = formItemRender;
form_item["uploadfile"] = formItemRender;
for (var i in form_item) {
    for_item_num[i] = 0;
}

Vue.component('form-renders', {
    props: {
        // 当前控件的类型
        ele: {
            type: String,
            default: "input"
        },
        // 当前控件的配置
        obj: {
            type: Object,
            default: function _default() {
                return {};
            }
        },
        // 当前控件的index,config 和 delete 会用到
        index: {
            type: Number,
            default: 0
        },
        // 整个表单的数据
        data: {
            type: Object,
            default: function _default() {
                return {};
            }
        },
        // 是否显示配置按钮
        configIcon: {
            type: Boolean,
            default: false
        },
        // 当前控件绑定的值 方便数据回填
        value: [String, Number, Array],
        design: {
            type: Boolean,
            default: false
        }
    },
    methods: {},
    render: function render(h) {
        var $this = this;
        // 获取当前控件渲染
        this.obj["maxnum"] = for_item_num[this.ele.toLowerCase()]++;
        var arr = form_item[this.ele.toLowerCase()] && form_item[this.ele.toLowerCase()](this, h) || [];
        // 非 Title Hr P 需要FormItem
        if (['title', 'hr', 'p'].indexOf(this.ele.toLowerCase()) < 0) {
            var FormItem = {
                class: {
                    'items': true
                },
                props: {
                    label: (this.obj.label || this.ele) + '：',
                    // 指定验证name
                    prop: this.obj.name || 'temp',
                    // 验证规则
                    rules: {
                        // required: validate,
                        // message: this.obj.ruleError || '该项为必填项',
                        // trigger: trigger[this.obj.type],
                        // validator: (rule, value, callback) => {
                        //     // 没有配置按钮并且允许验证
                        //     if (!this.configIcon && validate && !value) {
                        //         callback(new Error('该项为必填项'));
                        //     } else {
                        //         callback();
                        //     }
                        // }
                    }
                },
                attrs: {},
                style: {}
            };
            if (this.design) {
                FormItem["on"] = {
                    "click": function click(event) {
                        if (event.target.localName != "i" && !$(event.target).hasClass('items')) {
                            $this.$emit("handle-config-ele", $this.index);
                            event.preventDefault();
                            event.stopPropagation();
                        }
                    }
                };
            }
            // 将自定义class放进去
            FormItem.class[this.obj.class] = true;
            return h("div", FormItem, arr);
        } else {
            return h("div", {
                style: {
                    'position': 'relative'
                },
                class: {
                    items: true
                }
            }, arr);
        }
    }
});