Vue.component('item-config-icon', {
    props: {
        // 当前控件的index,config 和 delete 会用到
        index: {
            type: Number,
            default: 0
        },
    },
    render: function render(h) {
        var self = this;
        var iconOption = {
            // :class api 设置样式
            class: {
                "icon-delete": true
            },
            // DOM 属性
            domProps: {},
            // 正常的 HTML 特性
            attrs: {},
            // 组件 props
            props: {},
            style: {},
            on: {
                "click": function (val) {
                    self.$parent.$parent.$emit('handle-remove-ele', self.index)                     
                }
            }
        }
        return h('i', iconOption);
    }
});
var getConfigIcon = (_self, h) => {
    {
        var icons = [
            h("item-config-icon", {
                props: {
                    configuration: _self.obj,
                    index: _self.index
                }
            })
        ];
        var divOption = {
            class: {
                "icons": true
            }           
        }
        return [
            h('div', divOption, icons)
        ]
    }
};