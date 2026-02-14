Vue.component('form-uploadfile', {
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
        var inputBlockOption = {
            class: {
                "input-inline": true
            }
        };
        var inputOption = {
            // :class api 设置样式
            class: {
                "from-upload": true
            },
            // DOM 属性
            domProps: {
                id: "inputfile" + this.configuration.maxnum,
                type: "file",
                //value: this.configuration.value || "",
                placeholder: this.configuration.placeholder || "请选择上传的文件",
                disabled: this.design
            },
            // 正常的 HTML 特性
            attrs: {},
            // 组件 props
            props: {},
            style: {},
            on: {
                "change": function change(event) {
                    console.log(event.currentTarget.files);
                    var value = [];
                    var text = "";
                    //声明上传文件对象
                    function UploadFile(name, format, path) {
                        this.Name = name; //名称
                        this.Format = format; //格式
                        this.Path = path; //路径
                    };

                    for (var i = 0; i < event.currentTarget.files.length; i++) {
                        $.uploadFile_List = new Array();
                        if (event.currentTarget.files[i].size == 0) {
                            return;
                        }
                        var type = event.currentTarget.files[i].name.substring(event.currentTarget.files[i].name.lastIndexOf('.'));
                        var fileName = event.currentTarget.files[i].name.replace(type, "");
                        photoList = $("<div id=\"file_list\"><ul class=\"file_ul\"></ul></div>");
                        var path = "http:192.168.1.8:8083/userfiles/upload/files/" + fileName;
                        var ul = photoList.find("ul");
                        var photo = "<li><div class=\"divfile\">";
                        var fi = "";
                        var name = fileName + type;
                        if (name.length > 14) {
                            name = name.substring(0, 14);
                        }
                        photo += "<a href=" + path + ">" + name + "</a><span class=\"file_delete\" title=\"删除\">&nbsp;</span>";
                        photo += "<div></li>";
                        fi += "{\"Name\":\"" + fileName + "\",\"Format\":\"" + type + "\",\"Path\":\"" + path + "\"}";
                        ul.append(photo);
                        //相册参数
                        $.uploadFile_List[$.uploadFile_List.length] = new UploadFile(fileName, type, path);
                        value.push(JSON.parse(fi));
                        text += photo;
                        self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, text, value);
                        if ($('.file_ul').length > 0) {
                            $('.file_ul').append(photo);
                        } else {
                            $("#" + event.currentTarget.id).after(photoList);
                        }
                    }
                    // 获得上传文件DOM对象
                    var oFiles = event.currentTarget.files;
                    var formData = new FormData();
                    // 遍历图片文件列表，插入到表单数据中
                    for (var i = 0, file; file = oFiles[i]; i++) {
                        // 文件名称，文件对象
                        formData.append(file.name, file);
                    }
                    $.ajax({
                        url: 'http://192.168.1.8:8082/api/UploadHandler.ashx',
                        data: formData,
                        type: "post",
                        contentType: false,
                        cache: false,
                        currentType: false,
                        processData: false,
                        dataType: 'text',
                        async: false,
                        success: function success(result) {}
                    });
                    event.currentTarget.value = ''; //虽然file的value不能设为有字符的值，但是可以设置为空值
                }

            }
            // 按钮模板
        };uploadFileDivOption = {
            class: {
                "uploadify-button": true
            },
            style: {
                height: "36px",
                "line-height": "38px",
                width: "60px"
            }
        };
        uploadFileSpanOption = {
            class: {
                "uploadify-button-text": true
            },
            domProps: {
                innerHTML: "上传附件"
            }
        };
        uploadFileUlOption = {
            class: {
                "file_ul": true
            }
        };
        uploadFileListOption = {
            class: {
                "file_list": true
            }
        };
        var children = [h('label', formLabelOption), h('div', inputBlockOption, [this.design ? h('div', uploadFileDivOption, [h('span', uploadFileSpanOption)]) : h('input', inputOption)])];
        return h('div', formItemOption, children.concat(item_icon));
    },
    mounted: function mounted() {
        var self = this;
        var filelist = [];
        this.$nextTick(function () {
            var domId = '#' + $(this.$el).find("input[type=file]").attr("id");
            var value = [];
            var text = "";
            if (this.$parent.$parent.id) {
                var id = this.$parent.$parent.id;
                var index = this.index;
                $.ajax({
                    type: 'get',
                    url: 'http://192.168.1.8:8082/api/approve_record.ashx?action=getRecord',
                    data: {
                        id: id
                    },
                    dataType: 'json',
                    async: false,
                    success: function success(result) {
                        if (result.code == "0") {
                            //$.uploadFile_List = JSON.parse(result.msg)[index].value
                            filelist = JSON.parse(result.msg)[index].value;
                            for (var i = 0; i < JSON.parse(result.msg)[index].value.length; i++) {
                                value.push(JSON.parse(result.msg)[index].value[i]);
                                text += JSON.parse(result.msg)[index].text;
                            }
                        }
                    }
                });
            }
            $.uploadFile_List = filelist;
            $.uploadFile(domId, "/userfiles/upload/files", "*", function (data, photo) {

                value.push(JSON.parse(data));
                text += photo;
                self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, text, value);
            });
            self.$parent.$emit('handler-value-change', self.index, self.configuration.label, self.configuration.name, text, value);
        });
    }
});
Vue.component('form-config-uploadfile', {
    props: {
        cdata: {
            type: [Object],
            default: function _default() {
                return {
                    class: "",
                    // 对应数据库内类型
                    type: 'uploadfile',
                    // 是否可配置
                    config: true,
                    // 控件左侧label内容
                    label: '附件',
                    // 是否必填
                    require: true,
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
        }
    },
    data: function data() {
        return {};
    },
    template: "\n    <div class=\"form-config form-config-uploadfile\" style=\"display: none;\">\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u6807\u9898</label>\n        <div class=\"input-block\">\n            <input maxlength=\"20\" class=\"form-input\" type=\"text\" placeholder=\"\u8BF7\u8F93\u5165\u6807\u9898\" v-model=\"cdata.label\" />\n        </div>\n    </div>\n    <div class=\"config-item\">\n        <label class=\"form-label\">\u662F\u5426\u5FC5\u586B</label>\n        <div class=\"input-block\">\n            <label>\n                <input class=\"form-checkbox\" type=\"checkbox\" v-model=\"cdata.require\" />\n                <span>\u5FC5\u586B</span>\n            </label>\n        </div>\n    </div>\n</div>\n    "
});

var uploadFileControl = {
    class: "",
    // 对应数据库内类型
    type: 'uploadfile',
    // 是否可配置
    config: true,
    // 控件左侧label内容
    label: '附件',
    // 是否必填
    require: false,
    value: '',
    // 表单name
    name: '',
    // 验证错误提示信息
    ruleError: '该字段不能为空'
};