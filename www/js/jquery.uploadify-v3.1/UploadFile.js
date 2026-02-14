(function ($) {
    //上传文件列表
    $.uploadFile_List = new Array();
    //
    $.uploadFile = function (documentId, directory, fileTypeExts,callback, num, multi) {

        //自动显示相册
        for (var i = 0; i < $.uploadFile_List.length; i++) {
            var photoList = $(documentId).next("#file_list");
            if (photoList.length == 0) {
                photoList = $("<div id=\"file_list\"><ul class=\"file_ul\"></ul></div>");
                $(documentId).parent().append(photoList);
            }
            var ul = photoList.find("ul");
            var src = $.uploadFile_List[i].Path
            var photo = "<li><div class=\"divfile\">";
            var name = $.uploadFile_List[i].Name + $.uploadFile_List[i].Format;
            if (name.length > 14) {
                name = name.substring(0, 14);
            }
            photo += "<a href=" + src + ">" + name + "</a><span class=\"file_delete\" title=\"删除\">&nbsp;</span>";
            photo += "</div></li>";
            ul.append(photo);
        }

        //允许多文件上传
        if (multi == undefined) {
            multi = true;//默认
        }
        if (num == undefined) {
            num = 999;
        }
        //声明上传文件对象
        function UploadFile(name, format, path) {
            this.Name = name;//名称
            this.Format = format;//格式
            this.Path = path;//路径
        };

        $(documentId).uploadify({
            //指定swf文件
            'swf': 'http://192.168.1.8:8083/js/jquery.uploadify-v3.1/uploadify.swf',
            //后台处理的页面
            'uploader': 'http://192.168.1.8:8082/api/UploadHandler.ashx',
            //按钮显示的文字
            'buttonText': '上传附件',
            //显示的高度和宽度，默认 height 30；width 120
            'height': 22,
            'width': 60,
            //上传文件的类型  默认为所有文件    'All Files'  ;  '*.*'
            //在浏览窗口底部的文件类型下拉菜单中显示的文本
            'fileTypeDesc': 'All Files',
            //允许上传的文件后缀
            'fileTypeExts': fileTypeExts,
            //发送给后台的其他参数通过formData指定
            'formData': { 'folder': directory },
            //上传文件页面中，你想要用来作为文件队列的元素的id, 默认为false  自动生成,  不带#
            //'queueID': 'fileQueue',
            //选择文件后自动上传
            'auto': true,
            //设置为true将允许多文件上传
            'multi': false,
            'fileSizeLimit': '200MB',
            'uploadLimit': num,
            'overrideEvents': ['onSelectError', 'onDialogClose', 'onUploadError'],
            //'debug': true,
            'removeCompleted': true,
            'onSelect': function (fileObj) {
                //if (fileObj.type.toLowerCase() == ".mp4" || fileObj.type.toLowerCase() == ".flv") {
                //    var a = directory.replace(/\/files\//g, "/videos/")
                //    $(documentId).uploadify('settings', 'formData', { 'folder': a });
                //    if (fileObj.size > 104857600) {
                //        alert("不能上传超过100MB的视频！");
                //        $(documentId).uploadify('cancel', fileObj.id)
                //    }

                //}
                //else {
                //    var a = directory.replace(/\/videos\//g, "/files/")
                //    $(documentId).uploadify('settings', 'formData', { 'folder': a });
                //    if (fileObj.size > 20971520) {
                //        alert("不能上传超过20MB的文件！");
                //        $(documentId).uploadify('cancel', fileObj.id)
                //    }
                //}
                if (fileObj.size > 209715200) {
                    alert("不能上传超过200MB的文件！");
                    $(documentId).uploadify('cancel', fileObj.id)
                }
                var ext = ".gif;*.jpg;*.jpeg;*.png;*.doc;*.xls;*.rar;*.ppt;*.mp4;*.xlsx;*.docx;*.zip;*.flv;*.mp3;";
                if (ext.indexOf(fileObj.type.toLowerCase()) == -1) {
                    $(documentId).uploadify('cancel')
                    alert("请上传符合规定的类型！ *.gif;*.jpg;*.jpeg;*.png;*.doc;*.xls;*.rar;*.ppt;*.mp4;*.xlsx;*.docx;x*.zip;*.flv;*.mp3;");
                }
            },
            'onUploadSuccess': function (file, path, response) {
                if (file.size == 0) {
                    return;
                }
                var fileName = file.name.replace(file.type, "");
                //显示相册
                var photoList = this.queue.next("#file_list");
                if (!multi) {
                    //单个文件上传
                    photoList.remove();
                    photoList.length = 0;
                    $.uploadFile_List = new Array();
                }
                if (photoList.length == 0) {
                    photoList = $("<div id=\"file_list\"><ul class=\"file_ul\"></ul></div>");
                    this.queue.parent().append(photoList);
                }
                var ul = photoList.find("ul");
                var photo = "<li><div class=\"divfile\">";
                var fi = "";
                var name = fileName + file.type;
                if (name.length > 14) {
                    name = name.substring(0, 14);
                }
                photo += "<a href=" + path + ">" + name + "</a><span class=\"file_delete\" title=\"删除\">&nbsp;</span>";
                photo += "<div></li>";
                fi += "{\"Name\":\"" + fileName + "\",\"Format\":\"" + file.type + "\",\"Path\":\"" + path + "\"}";
                ul.append(photo);
                //相册参数
                $.uploadFile_List[$.uploadFile_List.length] = new UploadFile(fileName, file.type, path);
                callback(fi,photo);
            },
            'onSelectError': function (file, errorCode, errorMsg) {
                switch (errorCode) {
                    case -100:
                        alert("上传的文件数量已经超出系统限制的" + num + "个文件！");
                        return false;
                        break;
                    case -110:
                        alert("文件 [" + file.name + "] 大小超出系统限制的" + "大小！");
                        return false;
                        break;
                    case -120:
                        alert("文件 [" + file.name + "] 大小异常！");
                        break;
                    case -130:
                        alert("文件 [" + file.name + "] 类型不正确！");
                        break;
                }
            }
        });
    }

    //删除按钮不显示方法
    $.uploadFile.delHide = function () {
        $("#file_list .file_delete").remove();
    }
})(jQuery);

$(function () {
    //相册标签Img删除事件
    $("#file_list .file_delete").live("click", function () {
        var img = $(this).siblings("a");
        var src = img.attr("href");
        console.log(src);
                    img.parent().parent().remove();
                    var swfuploadify = $('#uploadify').data("uploadify");
                    //var stats = swfuploadify.getStats();
                    //stats.successful_uploads--;
                    //swfuploadify.setStats(stats);
                    for (var i = 0; i < $.uploadFile_List.length; i++) {
                        if ($.uploadFile_List[i].Path != undefined && $.uploadFile_List[i].Path == src) {
                            $.uploadFile_List.splice(i, 1);
                            for (var g = 0; g < vm.formItems.length; g++)
                            {
                                switch(vm.formItems[g].ele)
                                {
                                    case "uploadfile":
                                        for (var k = 0; k < vm.formData[g].value.length;k++)
                                        {
                                            if (vm.formData[g].value[k].Path == src)
                                            {
                                                var index = vm.formData[g].value.indexOf(vm.formData[g].value[k]);

                                                vm.formData[g].value.splice(index, 1);
                                                var str = "<li><div class=\"divfile\"><a href=" + src + ">" + img.html()+"</a><span class=\"file_delete\" title=\"删除\">&nbsp;</span><div></li>";
                                                vm.formData[g].text = vm.formData[g].text.replace(str, '');
                                            }
                                        }
                                        break;
                                }
                            }
                            break;
                        }
                    }
    });
});