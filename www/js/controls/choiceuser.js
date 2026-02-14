Vue.component('form-config-choice', {
    props: {
        cdata: {
            type: [Object],
            default: function () {
                return {
                    class: "",
                    // 对应数据库内类型
                    type: 'choice',
                    // 是否可配置
                    config: true,
                    // 控件左侧label内容
                    label: '下拉菜单',
                    // 是否必填
                    require: true,
                    // 选项内数据
                    optionItems: [
                        "选项一",
                        "选项二",
                        "选项三"
                    ],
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
        },
    },
    data: function () {
        return {}
    },
    methods: {
        getItemsTexts: function () {
            var value = "";
            if (this.cdata.optionItems) {
                value = this.cdata.optionItems.join("\n");
            }
            return value;
        },
        itemChange: function (e) {
            this.cdata.optionItems = e.target.value.split("\n");
        }
    },
    template: `
    <div class="form-config form-config-select" style="display: none;">
    <div class="config-item">
        <label class="form-label">标题</label>
        <div class="input-block">
            <input maxlength="20" class="form-input" type="text" placeholder="请输入标题" v-model="cdata.label" />
        </div>
    </div>
    <div class="config-item">
        <label class="form-label">选项设置</label>
        <div class="input-block">
           <textarea class="form-textarea" rows="5" :value='getItemsTexts()' @input="itemChange"></textarea>
        </div>
    </div> 
    <div class="config-item">
        <label class="form-label">是否必填</label>
        <div class="input-block">
            <label>
                <input class="form-checkbox" type="checkbox" v-model="cdata.require" />
                <span>必填</span>
            </label>
        </div>
    </div>
</div>
    `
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
    optionItems: [
        "选项一",
        "选项二",
        "选项三"
    ],
    value: '1',
    // 表单name
    name: '',
    // 验证错误提示信息
    ruleError: '该字段不能为空'
}