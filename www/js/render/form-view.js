Vue.component('form-view', {
    props: {
        label: {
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
        }
    },
    methods: {},
    template: "\n     <div class=\"form-item\">\n       <label class=\"form-label\">{{label}}</label>\n       <div class=\"input-block\">\n         <label v-html=\"text\"></label>\n       </div>\n     </div>\n     "
});