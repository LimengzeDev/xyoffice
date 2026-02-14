Vue.component("flow-show", {
    props: {
        mark: {
            type: [String],
            default: function _default() {
                return "";
            }
        },
        text: {
            type: [String],
            default: function _default() {
                return "";
            }
        },
        name: {
            type: [String],
            default: function _default() {
                return "";
            }
        },
        id: {
            type: [String],
            default: function _default() {
                return "";
            }
        },
        status: {
            type: [String],
            default: function _default() {
                return "";
            }
        },
        time: {
            type: [String],
            default: function _default() {
                return "";
            }
        },
        img: {
            type: [String],
            default: function _default() {
                return "../../images/photo_default.png";
            }
        }
    },
    methods: {},
    template: "\n        <div class=\"form-item\">\n    <table class=\"flow-table\">\n    <tr>\n   <td width=\"46\"> <img style=\"width:32px;height:32px;\" :src=\"img\"></td>\n   <td width=\"30%\">\n   <span class=\"sp-title\">\n   <span>\n   <span class=\"jgui-session\"><strong class=\"name\">{{name}}</strong></span>\n   </span><br>\n   <span :title=\"text\" style=\"color:#999;\">{{text}}</span></span>\n   </span>\n   </td>\n   <td width=\"20%\" class=\"approveuser-result\"><div style=\"position: relative;\"><span class=\"txtc3\" style=\"color:#ff851a!important;\">{{status}}</span><div></div></div></td>\n   <td class=\"detail-filecard\"><span class=\"txtc3\">{{mark}}</span></td>\n   <td width=\"120\">{{time}}</td>\n   </tr>\n    </table>\n</div>\n    "
});