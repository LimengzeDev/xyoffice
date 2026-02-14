document.addEventListener( "plusready",  function()
{
    var _BARCODE = 'PluginPush',
		B = window.plus.bridge;
    var PluginPush = 
    {
    	PluginPushFunction : function (Argus1, Argus2, Argus3, Argus4, successCallback, errorCallback ) 
		{
			var success = typeof successCallback !== 'function' ? null : function(args) 
			{
				successCallback(args);
			},
			fail = typeof errorCallback !== 'function' ? null : function(code) 
			{
				errorCallback(code);
			};
			callbackID = B.callbackId(success, fail);

			return B.exec(_BARCODE, "PluginPushFunction", [callbackID, Argus1, Argus2, Argus3, Argus4]);
		},
		PluginPushFunctionArrayArgu : function (Argus, successCallback, errorCallback ) 
		{
			var success = typeof successCallback !== 'function' ? null : function(args) 
			{
				successCallback(args);
			},
			fail = typeof errorCallback !== 'function' ? null : function(code) 
			{
				errorCallback(code);
			};
			callbackID = B.callbackId(success, fail);
			return B.exec(_BARCODE, "PluginPushFunctionArrayArgu", [callbackID, Argus]);
		},		
        PluginPushFunctionSync : function (Argus1, Argus2, Argus3, Argus4) 
        {                                	
            return B.execSync(_BARCODE, "PluginPushFunctionSync", [Argus1, Argus2, Argus3, Argus4]);
        },
        PluginPushFunctionSyncArrayArgu : function (Argus) 
        {                                	
            return B.execSync(_BARCODE, "PluginPushFunctionSyncArrayArgu", [Argus]);
        }
    };
    window.plus.PluginPush = PluginPush;
}, true );