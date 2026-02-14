/**
 * 参考文档：http://ask.dcloud.net.cn/article/431
 * 升级文件为JSON格式数据，如下：
 * 
 * 需升级
 {
	"status":1,
	"version": "2.6.0",
	"title": "Hello MUI版本更新",
	"note": "修复“选项卡+下拉刷新”示例中，某个选项卡滚动到底时，会触发所有选项卡上拉加载事件的bug；\n修复Android4.4.4版本部分手机上，软键盘弹出时影响图片轮播组件，导致自动轮播停止的bug；",
	"url": "http://www.dcloud.io/hellomui/HelloMUI.apk"
}
*
* 无需升级
{"status":0}
 */
var _server = appServiceApiUrl + "/API/update.ashx"; //获取升级描述文件服务器地址

function update() {
	var _client = "Android";
	if (mui.os.ios)
		client = "IOS";

	var _data = {
		"action": "check",
		"appid": plus.runtime.appid, //plus.runtime.appid,
		"version": plus.runtime.version, //plus.runtime.version,
		"client": _client
	};
	//console.log(JSON.stringify(_data));
	$.getJSON(_server, _data, function(data) {
		//console.log(JSON.stringify(data));
		if (data.code > 0) {
			localStorage.setItem("TOKEN_CANUPDATE", "1");
			UpdateBadge("mine", "");
			plus.ui.confirm(data.note.replace(/<br\/>/g, "\r\n").replace(/&nbsp;/g, " "), function(e) {
				if (e.index == 0) {
					//立即更新
					if (_client == "Android") {
						openFloat(data.url);
					} else if (_client == "IOS") {
						//上新APPStore下载地址
						plus.runtime.openURL("");
					}
				} else {
					//下次再说
				}
			}, "发现新版本：" + data.version, ["立即更新", "下次再说"]);
		} else {
			//mui.toast(data.msg);
			localStorage.setItem("TOKEN_CANUPDATE", "");
			ClearBadge("mine");
		}
		//plus.nativeUI.closeWaiting();
	});
}

// 创建悬浮窗口
var floatw = null;

function openFloat(url) {
	if (floatw) {
		return;
	} // 避免打开多个 
	floatw = plus.webview.create('update-progressbar.html', 'float', {
		width: '85%',
		height: '235px',
		margin: 'auto',
		background: 'rgba(0,0,0,0.7)',
		scrollIndicator: 'none', //窗口不显示滚动条
		scalable: false, //窗口不可缩放
		popGesture: 'none', //窗口无侧滑返回功能
	}, {
		url: url
	});
	floatw.addEventListener('loaded', function() {
		floatw.show('fade-in', 300);
		floatw = null;
	}, false);
}


//mui.os.plus && !mui.os.stream && mui.plusReady(update);
