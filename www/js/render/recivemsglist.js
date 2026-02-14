Vue.component("recive-msg", {
    props: {
        title: { //标题
            type: [String],
            default: function _default() {
                return "";
            }
        },
        applier: { //申请人
            type: [String],
            default: function _default() {
                return "";
            }
        },
        reason: { //原由
            type: [String],
            default: function _default() {
                return "";
            }
        },
        timequantum: { //时间段
            type: [String],
            default: function _default() {
                return "";
            }
        },
        leavecate: { //请假类型
            type: [String],
            default: function _default() {
                return "";
            }
        },
        status: {
            //状态
            type: [String],
            default: function _default() {
                return "";
            }
        }
    },
    methods: {},
    template: "\n    <div class=\"mui-card-header\">\n    <span class=\"mui-col-xs-3\">\u6807\u9898:</span>\n    <p class=\"mui-col-xs-9\" v-text=\"applier\" v-text=\"title\"></p>\n    </div>\n    <div class=\"mui-card-content\">\n    <div class=\"mui-row mui-content-padded\">\n    <span class=\"mui-col-xs-3\">\u7C7B\u578B:</span>\n    <p class=\"mui-col-xs-9\" v-text=\"timequantum\"></p>\n    </div>\n    </div>\n     <div class=\"mui-card-content\">\n    <div class=\"mui-row mui-content-padded\">\n    <span class=\"mui-col-xs-3\">\u65F6\u95F4\u6BB5:</span>\n    <p class=\"mui-col-xs-9\" v-text=\"leavecate\"></p>\n    </div>\n    </div>\n    <div class=\"mui-card-content\">\n    <div class=\"mui-row mui-content-padded\">\n    <span class=\"mui-col-xs-3\">\u539F\u56E0:</span>\n    <p class=\"mui-col-xs-9\" v-text=\"reason\"></p>\n    </div>\n    </div>\n    <div class=\"mui-card-footer\" v-if=\"status !=''\">\n    <span class=\"mui-col-xs-3\">\u72B6\u6001:</span>\n    <p class=\"mui-col-xs-9\" v-text=\"status\"></p>\n    </div>\n    "
});