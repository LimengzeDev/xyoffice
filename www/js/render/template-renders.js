Vue.component('template-input', {
    props: {
        configuration: {
            type: [Object],
            default: function () {
                return {};
            }
        }
    },
    data: function () {
        return {
            Number: 0
        }
    },
    methods: {
        getId: function () {
            this.Number++;
            return "input" + this.Number;
        }
    },
    render: function render(h) {
        var aProp = {
            class: {
                "template-item": true
            }
        }
        var spanProp = {
            class: {},
            domProps: {
                innerHTML: this.configuration.label
            }
        }
        return h('a', aProp, [
            h('span', spanProp)
        ])
    }
});
Vue.component('template-textarea', {
    props: {
        configuration: {
            type: [Object],
            default: function () {
                return {};
            }
        }
    },
    data: function () {
        return {
            Number: 0
        }
    },
    methods: {
        getId: function () {
            this.Number++;
            return "input" + this.Number;
        }
    },
    render: function render(h) {
        var aProp = {
            class: {
                "template-item": true
            }
        }
        var spanProp = {
            class: {},
            domProps: {
                innerHTML: this.configuration.label
            }
        }
        return h('a', aProp, [
            h('span', spanProp)
        ])
    }
});
Vue.component('template-radio', {
    props: {
        configuration: {
            type: [Object],
            default: function () {
                return {};
            }
        }
    },
    data: function () {
        return {
            Number: 0
        }
    },
    methods: {
        getId: function () {
            this.Number++;
            return "input" + this.Number;
        }
    },
    render: function render(h) {
        var aProp = {
            class: {
                "template-item": true
            }
        }
        var spanProp = {
            class: {},
            domProps: {
                innerHTML: this.configuration.label
            }
        }
        return h('a', aProp, [
            h('span', spanProp)
        ])
    }
});
Vue.component('template-checkbox', {
    props: {
        configuration: {
            type: [Object],
            default: function () {
                return {};
            }
        }
    },
    data: function () {
        return {
            Number: 0
        }
    },
    methods: {
        getId: function () {
            this.Number++;
            return "input" + this.Number;
        }
    },
    render: function render(h) {
        var aProp = {
            class: {
                "template-item": true
            }
        }
        var spanProp = {
            class: {},
            domProps: {
                innerHTML: this.configuration.label
            }
        }
        return h('a', aProp, [
            h('span', spanProp)
        ])
    }
});
Vue.component('template-item', {
    props: {
        configuration: {
            type: [Object],
            default: function () {
                return {};
            }
        }
    },
    data: function () {
        return {
            Number: 0
        }
    },
    methods: {
        getId: function () {
            this.Number++;
            return "input" + this.Number;
        }
    },
    render: function render(h) {
        var aProp = {
            class: {
                "template-item": true
            }
        }
        var spanProp = {
            class: {},
            domProps: {
                innerHTML: this.configuration.label
            }
        }
        return h('a', aProp, [
            h('span', spanProp)
        ])
    }
});
var templateItemFun = (_self, h) => {
    {
        return [
            h("template-item", {
                props: {
                    configuration: _self.obj
                }
            })
        ]
    }
};
Vue.component('template-renders', {
    props: {
        // 当前控件的类型
        ele: {
            type: String,
            default: "input"
        },
        // 当前控件的配置
        obj: {
            type: Object,
            default () {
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
            default () {
                return {}
            }
        },
        // 是否显示配置按钮
        configIcon: {
            type: Boolean,
            default: false
        },
        // 当前控件绑定的值 方便数据回填
        value: [String, Number, Array],
        // 当前被clone控件列表
        sortableItem: {
            type: Array,
            default () {
                return [];
            }
        }
    },
    render: function render(h) {
        var $this = this;
        // 获取当前控件渲染
        const arr = templateItemFun(this, h) || [];
        // 拥有绑定的值，需回填到控件
        this.$set(this.obj, 'value', typeof this.value !== "undefined" ? this.value : this.obj.value);
        // 显示配置按钮并且控件允许被配置
        const item_icon = []; //this.configIcon && this.obj.config ? ItemIcon(this, h) : [];
        // 已被绑定name,且require为必填,视为校验字段
        const validate = !!this.obj.name && !!this.obj.require;
        // 非 Title Hr P 需要FormItem
        if (['title', 'hr', 'p'].indexOf((this.ele.toLowerCase())) < 0) {
            let FormItem = {
                class: {
                    'items': true,
                    'sortable-items-required': validate
                },
                attrs: {
                    "target": this.ele,
                },
                style: {}
            };
            return h(
                "div", FormItem,
                arr.concat(item_icon)
            );
        } else {
            return h(
                "div", {
                    style: {
                        'position': 'relative'
                    },
                    class: {
                        items: true
                    },
                },
                arr.concat(item_icon)
            );
        }
    }
});