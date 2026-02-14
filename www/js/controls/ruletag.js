Vue.component("rule-item",{
props:{
    rule:{
        type:[Object],
        default:function(){
            return {}
        }
    },
    index: {
        type: Number,
        default: 0
    }
},
template:`
<div class="bianhao_wrap" :num="index+1">
<div class="form-rule">
<div class="bianhao_show" @click="$emit('handle-config-ele')">
<div class="bianhao_title">{{rule.title}}</div>
<div class="bianhao_value">{{rule.value}}</div>
    </div>
<div class="bianhao_control icons">
    <i type="left" class="fa fa-angle-left" @click="$emit('left')"></i>
    <i type="right" class="fa fa-angle-right" @click="$emit('right')"></i>
    <i type="clear" class="fa fa-close" @click="$emit('remove')"></i>
    </div>
    </div>
    </div>
    `
})
Vue.component("rule-config", {
    props: {
        id: '',
        rdata: {
            type: Object,
            default () {
                return {
                    class: "",
                    // 标签名称
                    title: "",
                    // 标签规则
                    value: "",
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

    template:`
    <div class="form-config form-config-rule" style="display:none;min-height:220px;">
        <div class="config-item">
            <label class="form-label">标签类型</label>
            <div class="input-inline">
                <select class="form-select" v-model="rdata.title">
                    <option>标签</option>
                    <option>日期</option>
                    <option>增长值</option>
                    <option>输入框</option>
                </select>
            </div>
        </div>
        <div class="config-item" v-show="rdata.title=='标签'">
            <label class="form-label">标签</label>
            <div class="input-block">
                <input class="form-input" type="text" v-model="rdata.value" maxlength="4" />
            </div>
            <span  style="margin-left: 41px;">比如：标签或"BQ"1-4个字符</span>
        </div>
        <div class="config-item" v-show="rdata.title=='日期'">
            <label class="form-label">日期</label>
            <div class="input-block">
                <select class="form-select" v-model="rdata.value">
                    <option value="yyyy">年</option>
                    <option value="yyyyMM">年月</option>
                    <option value="yyyy-MM">年-月</option>
                    <option value="yyyyMMdd">年月日</option>
                    <option value="yyyy-MM-dd">年-月-日</option>
                </select>
            </div>
             <span  style="margin-left: 41px;">比如：20180810</span>
        </div>
        <div class="config-item" v-show="rdata.title=='增长值'">
            <label class="form-label">增长值</label>
            <div class="input-block">
                <input class="form-input" type="text"  v-model="rdata.value"  placeholder="位数|起始值|增长值" />
            </div>
             <span  style="margin-left: 41px;" >比如： 按位数|起始值|增长值 输入</span><br>
            <span  style="margin-left: 41px;" > 4位数起始值为1步增长为1 则：0001</span>
        </div>
        <div class="config-item" v-show="rdata.title=='输入框'">
            <label class="form-label">输入字符</label>
            <div class="input-block">
                <input class="form-input" type="text" maxlength="8" />
            </div>
             <span style="margin-left: 41px;">名称为0-8个字符</span>
        </div>
            </div>
    `
})

    var ruleItem=
    {
        class: "",
        // 标签名称
        title: "",
        // 标签规则
        value: "",
    }