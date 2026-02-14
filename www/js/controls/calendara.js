Vue.component('form-calendara', {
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
                "input-inline": true
            }
        };
        var inputOption = {
            // :class api 设置样式
            class: {
                "form-input form-date": true
            },
            // DOM 属性
            domProps: {
                id: "calendar" + this.configuration.maxnum,
                type: "text",
                readOnly: true,
                value: this.configuration.config && this.configIcon ? "" : this.configuration.value
            },
            // 正常的 HTML 特性
            attrs: {},
            // 组件 props
            props: {},
            style: {},
            on: {
                focus: function focus() {
                    // WdatePicker({
                    //     dateFmt: self.configuration.format
                    // })
                }
            }
        };
        if (this.design) {
            inputOption.domProps["value"] = new Date().Format(this.configuration.format);
        }
        var children = [h('label', formLabelOption), h('div', inputInlineOption, [h('input', inputOption)])];
        return h('div', formItemOption, children.concat(item_icon));
    },
    mounted: function mounted() {
        this.$nextTick(function () {
            if (!this.design) {
                var self = this;
                var defaultValue = new Date().Format(this.configuration.format);
                self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, defaultValue, defaultValue);
                laydate.render({
                    elem: '#' + $(this.$el).find(".form-date").attr("id"), //指定元素
                    type: this.calendarType,
                    value: defaultValue,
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
Vue.component('form-config-calendara', {
    props: {
        cdata: {
            type: [Object],
            default: function _default() {
                return {
                    class: "",
                    // 对应数据库内类型
                    type: 'calendara',
                    // 是否可配置
                    config: true,
                    // 控件左侧label内容
                    label: '日期',
                    // 值
                    value: '',
                    // 是否必填
                    require: true,
                    // 表单name
                    name: '',
                    // 日期格式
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
    template: '\n    <div class="form-config form-config-calendara" style="display: none;">\n    <div class="config-item">\n        <label class="form-label">\u6807\u9898</label>\n        <div class="input-block">\n            <input maxlength="20" class="form-input" type="text" v-model="cdata.label" placeholder="\u8BF7\u8F93\u5165\u6807\u9898" />\n        </div>\n    </div>\n    <div class="config-item">\n        <label class="form-label">\u65E5\u671F\u683C\u5F0F</label>\n        <div class="input-block">\n            <div class="form-radio-group form-radio-group-vertical">\n                <label class="form-radio"><input type="radio" value="yyyy-MM-dd HH:mm" v-model="cdata.format"><span>\u5E74-\u6708-\u65E5 \u65F6:\u5206</span></label>\n                <label class="form-radio"><input type="radio" value="yyyy-MM-dd" v-model="cdata.format"><span>\u5E74-\u6708-\u65E5</span></label>\n                <label class="form-radio"><input type="radio" value="yyyy-MM" v-model="cdata.format"><span>\u5E74-\u6708</span></label>\n            </div>\n        </div>\n    </div>\n    <div class="config-item">\n        <label class="form-label">\u662F\u5426\u5FC5\u586B</label>\n        <div class="input-block">\n            <label>\n                <input class="form-checkbox" type="checkbox" v-model="cdata.require" />\n                <span>\u5FC5\u586B</span>\n            </label>\n        </div>\n    </div>\n</div>\n    '
});
var calendarAControl = {
    class: "",
    // 对应数据库内类型
    type: 'calendara',
    // 是否可配置
    config: true,
    // 控件左侧label内容
    label: '日期',
    // 是否必填
    require: false,
    // 初始值     
    value: '',
    // 表单name
    name: '',
    // 日期格式
    format: 'yyyy-MM-dd HH:mm',
    // 验证错误提示信息
    ruleError: '该字段不能为空'
};

Date.prototype.Format=function(fmt) {     
		    var o = {     
		    "M+" : this.getMonth()+1, //月份     
		    "d+" : this.getDate(), //日     
		    "h+" : this.getHours()%12 == 0 ? 12 : this.getHours()%12, //小时     
		    "H+" : this.getHours(), //小时     
		    "m+" : this.getMinutes(), //分     
		    "s+" : this.getSeconds(), //秒     
		    "q+" : Math.floor((this.getMonth()+3)/3), //季度     
		    "S" : this.getMilliseconds() //毫秒     
		    };     
		    var week = {     
		    "0" : "\u65e5",     
		    "1" : "\u4e00",     
		    "2" : "\u4e8c",     
		    "3" : "\u4e09",     
		    "4" : "\u56db",     
		    "5" : "\u4e94",     
		    "6" : "\u516d"    
		    };     
		    if(/(y+)/.test(fmt)){     
		        fmt=fmt.replace(RegExp.$1, (this.getFullYear()+"").substr(4 - RegExp.$1.length));     
		    }     
		    if(/(E+)/.test(fmt)){     
		        fmt=fmt.replace(RegExp.$1, ((RegExp.$1.length>1) ? (RegExp.$1.length>2 ? "\u661f\u671f" : "\u5468") : "")+week[this.getDay()+""]);     
		    }     
		    for(var k in o){     
		        if(new RegExp("("+ k +")").test(fmt)){     
		            fmt = fmt.replace(RegExp.$1, (RegExp.$1.length==1) ? (o[k]) : (("00"+ o[k]).substr((""+ o[k]).length)));     
		        }     
		    }     
		    return fmt;     
	}  
