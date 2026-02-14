
$(function() {

	//vue开始
	var vm = new Vue({
		el: '#pullrefresh',
		data: {
			msgcates: []
		},
		computed: {},
		methods: {
			//限制内容字数
			subStr: function(value, num) {
				if(value != null) {
					var newVal = value.replace(/<.*?>/g, "");
					if(newVal.length > num) {
						return newVal.slice(0, num) + "...";
					} else {
						return newVal;
					}
				}
			},
			del: function(id) {
				//列表滑动菜单消失
				$("#" + id).removeClass("mui-transitioning mui-selected");
				$("#" + id).find("div.mui-slider-right").removeClass("mui-selected");
				$("#" + id).find("div.mui-slider-right a,div.mui-slider-handle").css("transform", "translate(0px, 0px)");

				//删除 id 等于 id 的对象，利用splice()方法
				//1. 首先我们要得到这个对象
				var _datalocalStorage = JSON.parse(localStorage.MsgCate);
				var _obj = _datalocalStorage.filter(p => {
					return p.id == id;
				});
				var _objcate = this.msgcates.filter((p) => {
					return p.id == id;
				});

				//2. 其次得到这个对象在数组中对应的索引
				var index = this.msgcates.indexOf(_objcate[0]);

				//3. 如果存在则将其删除，index > -1 代表存在
				index > -1 && this.msgcates.splice(index, 1);

				_obj[0].isdel = 1;
				localStorage.setItem("MsgCate", JSON.stringify(_datalocalStorage));

			},
			top: function(id, obj) {

				//列表滑动菜单消失
				$("#" + id).removeClass("mui-transitioning mui-selected");
				$("#" + id).find("div.mui-slider-right").removeClass("mui-selected");
				$("#" + id).find("div.mui-slider-right a,div.mui-slider-handle").css("transform", "translate(0px, 0px)");
				//1. 首先我们要得到这个对象
				var _obj = this.msgcates.filter((p) => {
					return p.id == id;
				});
				//console.log(JSON.stringify(_obj));
				if(_obj[0].istop == 0) {
					//标识置顶
					_obj[0].istop = 1;
					localStorage.setItem("MsgCate", JSON.stringify(this.msgcates.sort(sortNumber)));
				} else {
					//标识置顶
					_obj[0].istop = 0;
					localStorage.setItem("MsgCate", JSON.stringify(this.msgcates.sort(sortNumber)));
				}
			}
		},
		beforeCreate: function() {
			//初始化之前
		},
		created: function() {
			//创建完成
			if(localStorage.MsgCate != undefined) {
				this.msgcates = JSON.parse(localStorage.MsgCate).filter((p) => {
					return p.isdel == 0;
				}).sort(sortNumber);

				var msgNum = 0;
				this.msgcates.forEach(function(item, index) {
					msgNum += item.num;
				});

				if(msgNum > 0) {
					UpdateBadge("message", msgNum);
				} else {
					ClearBadge("message");
				}

				$("#pullrefresh").css("display", "block");
				

				plus.nativeUI.closeWaiting();
				//document.querySelector("#pullrefresh").style.display = "block";
			}
		},
		mounted: function() {
			//被挂载之后
			mui.init({
				//				pullRefresh: {
				//					container: '#pullrefresh',
				//					down: {
				//						height: 90, //可选,默认50.触发下拉刷新拖动距离,
				//						auto: true, //可选,默认false.首次加载自动下拉刷新一次
				//						contentdown: "下拉可以刷新", //可选，在下拉可刷新状态时，下拉刷新控件上显示的标题内容
				//						contentover: "释放立即刷新", //可选，在释放可刷新状态时，下拉刷新控件上显示的标题内容
				//						contentrefresh: "正在刷新...", //可选，正在刷新状态时，下拉刷新控件上显示的标题内容
				//						callback: pulldownRefresh
				//					}
				//					,up: {
				//						height: 50, //可选,默认50.触发下拉刷新拖动距离,
				//						//auto: true, //可选,默认false.首次加载自动下拉刷新一次
				//						contentrefresh: "", //可选，正在加载状态时，上拉加载控件上显示的标题内容
				//						contentnomore: "我是有底线的", //可选，请求完毕若没有更多数据时显示的提醒内容；
				//						callback: pullUpRefresh
				//					}
				//				}
			});

			//初始化scroll
			mui('.mui-scroll-wrapper').scroll({
				indicators: false, //是否显示滚动条
				deceleration: 0.0006 //flick 减速系数，系数越大，滚动速度越慢，滚动距离越小，默认值0.0006
			});

			//拉取新消息
			getMsgCate();
			//点击事件
			mui('.mui-table-view').on('tap', '.mui-slider-handle', function() {
				//plus.nativeUI.showWaiting("页面加载中…");
				var href = this.getAttribute('href');

				//非plus环境，直接走href跳转
				if(!mui.os.plus) {
					location.href = href;
					return;
				}

				var id = this.getAttribute("data-wid");
				if(!id) {
					id = href;
				}

				console.log(href);

				if(href && ~href.indexOf('.html')) {
					//打开窗口的相关参数
					var options = {
						styles: {
							popGesture: "close",
							bouncez: "vertical"
						},
						extras: {}
					};
					options.styles.titleNView = {
						autoBackButton: true,
						backgroundColor: '#16A2FF',
						titleText: this.getAttribute("data-title"),
						titleColor: '#fff',
					};
					// 							if (id == "my-profile") {
					// 								options.styles.titleNView.buttons = [{
					// 									text: '完成',
					// 									float: 'right',
					// 									fontSize: '16px',
					// 									onclick: function () {
					// 										var records_edit = plus.webview.getWebviewById(id);
					// 
					// 										mui.fire(records_edit, 'add');
					// 
					// 									}
					// 								}];
					// 							}
					options.show = {
						autoShow: true, //页面loaded事件发生后自动显示，默认为true
						aniShow: "pop-in", //页面显示动画，默认为”slide-in-right“；
						//duration: 300 //页面动画持续时间，Android平台默认100毫秒，iOS平台默认200毫秒；
					};
					//有原生标题的情况下，就不需要waiting框了
					options.waiting = {
						autoShow: false
					}

					//打开新窗口
					mui.openWindow(href, id, options);
					//关闭等待
//					var wv = plus.webview.getWebviewById(id);
//					wv.addEventListener("loaded", function() {
//						plus.nativeUI.closeWaiting();
//					}, false);

					//处理返回
				}
			});

		},
		updated: function() {
			//			if(window.plus) {
			//				var msgNum = 0;
			//				this.msgcates.forEach(function(item, index) {
			//					msgNum += item.num;
			//				});
			//
			//				if(msgNum > 0) {
			//					UpdateBadge("message", msgNum);
			//				} else {
			//					ClearBadge("message");
			//				}
			//			}
		}
	});

	/**
	 * 下拉刷新具体业务实现
	 */
	function pulldownRefresh() {
		getMsgCate();
		setTimeout(function() {
			mui('#pullrefresh').pullRefresh().endPulldownToRefresh(); //refresh completed
		}, 1200);
	}
	/**
	 * 上拉加载具体业务实现
	 */
	function pullUpRefresh() {
		mui('#pullrefresh').pullRefresh().endPullupToRefresh(true); //refresh completed				 
	}

	//获取消息模块
	function getMsgCate() {
		if(localStorage.TOKEN_USER != null) {
			//ajax 获取后台数据开始
			$.getJSON(appServiceApiUrl + "/API/info.ashx", {
					"action": "GetMsgCate",
					"UserId": JSON.parse(localStorage.TOKEN_USER).Id,
					"pid": "0"
				},
				function(json) {
					var _data = json.dt;
					var _len = _data.length;
					//console.log(JSON.stringify(_data));
					if(_data != null && _len > 0) {
						if(localStorage.MsgCate == undefined) {
							vm.msgcates = _data.sort(sortNumber);
							localStorage.setItem("MsgCate", JSON.stringify(_data));
						}

						var _msgCount = 0; //消息总数
						var _datalocalStorage = JSON.parse(localStorage.MsgCate);
						for(var i = 0; i < _len; i++) {
							var _cate = _datalocalStorage.filter((p) => {
								return p.id == _data[i].id;
							});

							//已存在,则更新
							if(_cate[0] != null) {
								_cate[0].setting = _data[i].setting;
								_cate[0].msg_title = _data[i].msg_title;
								_cate[0].msg_content = _data[i].msg_content;
								_cate[0].send_time = _data[i].send_time;
								_cate[0].pageUrl = _data[i].pageUrl;
								_cate[0].num = _data[i].num;
								_cate[0].num_old = _data[i].num_old;
								_cate[0].hasNum = _data[i].hasNum;

								//如果isdel=1,但num>0,则isdel=0
								if(_data[i].num > 0)
									_cate[0].isdel = 0;
							} else //不存在,则追加
							{
								_datalocalStorage.push(_data[i]);
							}

							//更新消息总数				
							_msgCount += _data[i].num;
						}

						//更新总消息数
						if(_msgCount > 0) {
							UpdateBadge("message", _msgCount);
						} else {
							ClearBadge("message");
						}
						localStorage.setItem("MsgCount", _msgCount);

						//更新数据
						localStorage.setItem("MsgCate", JSON.stringify(_datalocalStorage.sort(sortNumber)));
						vm.msgcates = JSON.parse(localStorage.MsgCate).filter((p) => {
							return p.isdel == 0;
						});

						//显示列表
						$("#pullrefresh").css("display", "block");
						//document.querySelector("#pullrefresh").style.display = "block";
					}
				}
			);
		}
	}

	//监听返回刷新
	window.addEventListener('RefreshMsgList', function(e) {
		//刷新消息列表
		getMsgCate();
	});

	/*************************分割线*********************************/

	/*************************WebSocket开始*********************************/

	var _userObj = JSON.parse(localStorage.getItem("TOKEN_USER"));
	if(_userObj == null) {
		console.log("未登录！");
		return;
	}

	//客户端类型
	var _clientType = 'android';
	if(mui.os.ios)
		_clientType = 'ios';

	//WebSocket对象
	var _ws = null; // 判断当前浏览器是否支持WebSocket
	var lockReconnect = false; //避免ws重复连接
	var _url = appWebSocketUrl;
	//连接ws
	createWebSocket(_url);

	//连接WebSocket(连接超时：至少需要20秒)
	function createWebSocket(url) {
		try {
			if("WebSocket" in window) {
				_ws = new WebSocket(url);
			} else if("MozWebSocket" in window) {
				_ws = new MozWebSocket(url);
			} else {
				//手机上不存在兼容问题 
			}

			//注册各类回调
			initEventHandle();
		} catch(e) {
			console.log(e);
		}
	}

	// 监听窗口关闭事件，当窗口关闭时，主动去关闭websocket连接，防止连接还没断开就关闭窗口，server端会抛异常。
	window.onbeforeunload = function() {
		if(_ws != null) {
			_ws.close();
		}
	}

	//定时刷新vue数据，重新计算时间格式（每25秒）
	var _intervalRefreshVueData = null;
	RefreshVueData();

	function RefreshVueData() {
		clearInterval(_intervalRefreshVueData);
		_intervalRefreshVueData = setInterval(function() {
			console.log(getNowFormatDate() + "，刷新消息列表");
			vm.msgcates = vm.msgcates.sort(sortNumber); //重新排序
		}, 25000);
	}

	//重连（30秒一次）
	function reconnect(url) {
		if(lockReconnect) return;
		lockReconnect = true;
		setTimeout(function() {
			//没连接上会一直重连，设置延迟避免请求过多
			//如果断网了，ws.send会无法发送消息出去。ws.bufferedAmount不会为0。
			//console.log("--" + _ws.bufferedAmount);
			//console.log("**" + _ws.readyState);
			console.log(getNowFormatDate() + "，重新向服务器发起握手连接")
			createWebSocket(_url);
			lockReconnect = false;
		}, 30000);
	}

	//心跳检测（2分钟一次）
	var heartCheck = {
		timeout: 120000,
		timeoutObj: null,
		serverTimeoutObj: null,
		reset: function() {
			clearTimeout(this.timeoutObj);
			clearTimeout(this.serverTimeoutObj);
			return this;
		},
		start: function() {
			var self = this;
			self.timeoutObj = setTimeout(function() {
				//这里发送一个心跳，后端收到后，返回一个心跳消息，
				//onmessage拿到返回的心跳就说明连接正常
				_ws.send("{'Action':'ping','Info':''}");
				console.log(getNowFormatDate() + "，心跳检测：ping")
				self.serverTimeoutObj = setTimeout(function() { //如果超过一定时间还没重置，说明后端主动断开了
					console.log(getNowFormatDate() + "，服务器没有响应心跳检测！");
					//如果onclose会执行reconnect，我们执行ws.close()就行了.如果直接执行reconnect 会触发onclose导致重连两次
					//客户端主动关闭连接
					_ws.close();
				}, self.timeout)
			}, self.timeout)
		}
	}

	//注册各类回调
	function initEventHandle() {
		if(_ws != null) {
			//建立 web socket 连接成功触发事件
			_ws.onopen = function() {
				heartCheck.reset().start(); //心跳检测重置
				console.log(getNowFormatDate() + "，连接服务器成功");
				_ws.send("{'Action':'open','Info':{'ClientType':'" + _clientType + "','UserId':'" + _userObj.Id + "','Cname':'" + _userObj.Cname + "','ClientId':'" + _userObj.ClientId + "','GroupId':'0'}}");
			};
			// 断开 web socket 连接成功触发事件
			_ws.onclose = function() {
				console.log(getNowFormatDate() + "，与服务器断开连接");
				//重连服务器
				reconnect(_url);
			};
			// 出现错误触发事件
			_ws.onerror = function() {
				console.log(getNowFormatDate() + "，数据传输发生错误");
			};
			// 接收服务端数据时触发事件
			_ws.onmessage = function(receiveMsg) {
				heartCheck.reset().start(); //如果获取到消息，心跳检测重置，拿到任何消息都说明当前连接是正常的
				//console.log(receiveMsg.data);
				if(receiveMsg.data == "live") {
					console.log(getNowFormatDate() + "，心跳响应：live");
					return;
				} else if(receiveMsg.data == "logout") { //被破下线						
					//删除localstorage
					localStorage.clear();
					//清除消息脚标
					plus.push.clear();
					//转到登录页
					plus.webview.open('login.html', 'login', {}, 'none', 200);
					mui.alert("你的账号已在另一台设备上登录", "下线通知", "确定");
				}

				console.log(getNowFormatDate() + "，接收到新数据");

				var _msg = JSON.parse(receiveMsg.data);

				if(localStorage.MsgCate != undefined) {
					var _datalocalStorage = JSON.parse(localStorage.MsgCate);

					var _cate = _datalocalStorage.filter((p) => {
						return p.id == _msg.cateId;
					});

					//已存在,则更新消息数+1
					if(_cate[0] != null) {
						_cate[0].msg_title = _msg.title;
						_cate[0].msg_content = _msg.content;
						_cate[0].send_time = _msg.time;
						_cate[0].num = _cate[0].num + 1;
						_cate[0].isdel = 0;
					}

					localStorage.setItem("MsgCate", JSON.stringify(_datalocalStorage.sort(sortNumber)));
					vm.msgcates = JSON.parse(localStorage.MsgCate).filter((p) => {
						return p.isdel == 0;
					});
					//更新总消息数
					var _msgCount = 1;
					if(localStorage.MsgCount != null) {
						_msgCount = Number(localStorage.MsgCount) + _msgCount;
					}
					localStorage.setItem("MsgCount", _msgCount);
					UpdateBadge("message", localStorage.MsgCount);
				}
			};
		}
	}

	/*************************WebSocket结束*********************************/

	/*********************************************分割线**********************************************/

	/*****************js数组排序开始***************/
	// 1.先根据属性istop排序(desc)
	// 2.如果属性istop相等，则根据属性hasNum排序(desc)
	// 3.如果属性hasNum相等，则根据属性send_time排序(desc)
	// 4.如果属性send_time相等，则根据属性num排序(desc)
	// 5.如果属性num相等，则根据属性orderId排序(asc)

	//第一参数a， 第二参数b ------  返回a-b升序   返回b-a降序。
	//排序规则(返回值越小，排序越前,a>b，返回1升序;a>b,返回-1降序)
	function sortNumber(a, b) {
		return SortByProps(a, b, {
			"istop": "desc",
			"hasNum": "desc",
			"send_time": "desc",
			"num": "desc",
			"orderId": "asc"
		});
	}

	function SortByProps(item1, item2) {
		"use strict";
		var props = [];
		for(var _i = 2; _i < arguments.length; _i++) {
			props[_i - 2] = arguments[_i];
		}

		var cps = []; // 存储排序属性比较结果。
		// 如果未指定排序属性，则按照全属性升序排序。    
		var asc = true;

		if(props.length < 1) {
			for(var p in item1) {
				console.log(item1[p] + "===" + item2[p]);
				if(item1[p] > item2[p]) {
					cps.push(1);
					break; // 大于时跳出循环。
				} else if(item1[p] === item2[p]) {
					cps.push(0);
				} else {
					cps.push(-1);
					break; // 小于时跳出循环。
				}
			}
		} else {
			for(var i = 0; i < props.length; i++) {
				var prop = props[i];
				for(var o in prop) {
					//console.log(JSON.stringify(o)+"****"+prop[o]);
					//o为排序属性
					//prop[o]为排序属性的排序方式asc/desc
					asc = prop[o] === "asc";

					//排序字段为Null为空不参与排序							
					var m = 0,
						n = 0;
					if(item1[o] == null || item1[o] === "")
						m = 1;
					if(item2[o] == null || item2[o] === "")
						n = 1;

					if(m > 0 || n > 0) {
						//asc=true表示正序,asc=false表示倒序
						cps.push(asc ? (n - m) : (m - n));
						break;
					}

					if(item1[o] > item2[o]) {
						cps.push(asc ? 1 : -1);
						break; // 大于时跳出循环。
					} else if(item1[o] === item2[o]) {
						cps.push(0);
					} else {
						cps.push(asc ? -1 : 1);
						break; // 小于时跳出循环。
					}
				}
			}
		}

		for(var j = 0; j < cps.length; j++) {
			if(cps[j] === 1 || cps[j] === -1) {
				return cps[j];
			}
		}
		return 0;
	}
	/*****************js数组排序结束***************/

	//本次是获取个推ClientID的方法
	//监听消息开始(透传消息)
	document.addEventListener("plusready", function() {
		// 监听点击消息事件(标准透传消息)
		plus.push.addEventListener("click", function(msg) {
			//alert("进入Click事件");
			var vData = JSON.stringify(msg);
			//console.log(vData);
			//console.log(msg.payload);
			//var vInfo = plus.push.getClientInfo();
			//var vInfoData = JSON.stringify(vInfo);

			//打开特点页面
			if(msg.payload.url != undefined && msg.payload.url != "") {
				//打开窗口的相关参数
				var options = {
					styles: {
						popGesture: "close",
						bouncez: "vertical"
					},
					extras: {}
				};
				options.styles.titleNView = {
					autoBackButton: true,
					backgroundColor: '#16A2FF',
					titleText: "test",
					titleColor: '#fff'
				};
				//打开窗口
				mui.openWindow(msg.payload.url, msg.title, options);
			}
			// 判断是从本地创建还是离线推送的消息
			//		switch(msg.payload) {
			//			case "LocalMSG":
			//				//outSet("点击本地创建消息启动：");
			//				break;
			//			default:
			//				//outSet("点击离线推送消息启动：");
			//				break;
			//		}
			// 提示点击的内容
			//plus.ui.alert(msg.content);
			//console.log(msg.content);
		}, false);

		// 监听在线消息事件(非标准透传消息)
		plus.push.addEventListener("receive", function(msg) {
			//alert("进入receive事件");

			var vData = JSON.stringify(msg);
			//console.log(vData);
			//ios特有参数：msp.type=receive 表示前面消息，msg.aps=null 否则msg.aps不为Null
			if(msg.aps == null) { //IOS在线消息 
				//打开特点页面
				//console.log(msg.payload);
				//console.log(msg.payload.url);
				if(msg.payload.url != undefined && msg.payload.url != "") {
					//打开窗口的相关参数
					var options = {
						styles: {
							popGesture: "close",
							bouncez: "vertical"
						},
						extras: {}
					};
					options.styles.titleNView = {
						autoBackButton: true,
						backgroundColor: '#16A2FF',
						titleText: "test",
						titleColor: '#fff'
					};
					//打开窗口
					mui.openWindow(msg.payload.url, msg.title, options);
				} else {
					//plus.push.createMessage(msg.content,"");
				}

			}

		}, false);
	}, false);

	//获取当前时间，  格式“yyyy-MM-dd HH:MM:SS”
	function getNowFormatDate() {
		var date = new Date();
		var year = date.getFullYear(); //获取当前年份   
		var month = date.getMonth() + 1; //获取当前月份   
		var day = date.getDate(); //获取当前日   
		var week = date.getDay(); //获取当前星期几 
		var h = date.getHours(); //获取小时   
		var m = date.getMinutes(); //获取分钟   
		var s = date.getSeconds(); //获取秒   

		if(month >= 1 && month <= 9) {
			month = "0" + month;
		}
		if(day >= 0 && day <= 9) {
			day = "0" + day;
		}
		if(h >= 0 && h <= 9) {
			h = "0" + h;
		}
		if(m >= 0 && m <= 9) {
			m = "0" + m;
		}
		if(s >= 0 && s <= 9) {
			s = "0" + s;
		}

		var currentdate = year + '-' + month + '-' + day + ' ' + h + ':' + m + ':' + s;
		return currentdate;
	}

});
/*********************************************分割线**********************************************/