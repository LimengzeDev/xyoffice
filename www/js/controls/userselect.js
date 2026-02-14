//清空
function reSet1() {
    $('#txtShenPi').val("");
    $('#hidShenPi').val("");
};

function reSet2() {
    $('#txtChaoSong').val("");
    $('#hidChaoSong').val("");
};
// 审批
var shenpiCallBack;
var windowNow = window.screen.height;
var heightTrue;
if (windowNow < 600) {
    heightTrue = '100%';
}
else {
    heightTrue = '400px';
}
function chioseShenPi(nameInput, idInput,mode, fun) {
    var _id = $("#" + idInput + "").val();
    var _name = $("#" + nameInput + "").val();
    var url = "userchoise.html?t=1&model="+mode+"&ids=" + _id + "&names=" + _name;
    shenpiCallBack = fun;
    layer.open({
        type: 2,
        skin: 'layui-layer-rim',
        title: '选择人员',
        fix: false,
        shadeClose: false,
        maxmin: true,
        id: 'selectoneUser',
        move: false,
        closeBtn: 1,
        area: [, heightTrue],
        content: url,
        success: function (layero, index) {
        	layer.full(index);
        }
    })

};

function setChooseone(ret) {
    var json = JSON.parse(ret);
    if (shenpiCallBack) {
        shenpiCallBack(json)
    }
}

function setChoosemore(ret) {
    var json = JSON.parse(ret);
    if (chaosongCallBack) {
        chaosongCallBack(json);
    }
}

// 抄送
var chaosongCallBack;

function chioseChaosong(nameInput, idInput,mode, fun) {
    var _id = $("#" + idInput + "").val();
    var _name = $("#" + nameInput + "").val();
    var url = "userchoise.html?t=2&model=" + mode + "&ids=" + _id + "&names=" + _name;
    chaosongCallBack = fun;
    layer.open({
        type: 2,
        skin: 'layui-layer-rim',
        title: '选择人员',
        fix: false,
        shadeClose: false,
        maxmin: true,
        id: 'selectmoreUser',
        move: false,
        closeBtn: 1,
        area: [, heightTrue],
        content: url,
        success: function (layero, index) {
        	layer.full(index);
        }
    })

};