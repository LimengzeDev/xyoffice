Vue.component("flow-item", {
    props: {
        flow: {
            type: [Object],
            default: function () {
                return {};
            }
        },
        index: {
            type: Number,
            default: 0
        }
    },
    template: `
    <div class="flow-level">
        <div class="order">
            <span>{{index+1}}</span>
        </div>
        <div class="info" @click="$emit('handle-config-ele')">
            <div class="name">{{flow.title}}</div>
            <div>
                <div class="check-user">审批人：{{flow.shenpi}}</div>
            </div>
            <div>
                <div class="carbon-copy">抄送人：{{flow.chaosong}}</div>
            </div>
        </div>
        <div class="icons" @click="$emit('remove')">
            <i class="icon-delete"></i>
        </div>
    </div>
    `
});

Vue.component("flow-config", {
    props: {
        id: '',
        cdata: {
            type: Object,
            default () {
                return {
                    class: "",
                    // 流程节点名称
                    title: "",
                    // 流程节点类型
                    mode: "0",
                    // 审批人
                    shenpi: "",
                    // 审批人id集
                    shenpiIds: "",
                    // 抄送人
                    chaosong: "",
                    // 抄送人id集
                    chaosongIds: "",
                    //当前节点
                    code:"",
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
    methods: {
        chooseShenPi: function (mode) {
            var _self = this;
            chioseShenPi('txtShenPi', 'hidShenPi',mode ,function (data) {
                _self.cdata.shenpi = data.name;
                _self.cdata.shenpiIds = data.Id;
                $('#hidShenPi').val(data.Id);
            });
        },
        chooseChangSong: function (mode) {
            var _self = this;
            chioseChaosong('txtChaoSong', 'hidChaoSong',mode, function (data) {
                _self.cdata.chaosong = data.name;
                _self.cdata.chaosongIds = data.Id;
                $('#hidChaoSong').val(data.Id);
            });
        }
    },
    template: `
      <div class="form-config form-config-flow" style="display: none;">
      <div class="config-item">
          <label class="form-label">节点名称</label>
          <div class="input-block">
              <input maxlength="20" class="form-input" type="text" placeholder="请输入节点名称" v-model="cdata.title" />
          </div>
      </div>
      <div class="config-item">
        <label class="form-label">审批类型</label>
        <div class="input-block">
            <label style="display:block;"><input class="form-radio" type="radio" value="0" v-model="cdata.mode" />普通</label>
            <span class="approval-type-tip">可设置一人或职务。选择职务时，由上一级指定其中一人作为审批人</span>
            <label style="display:block;"><input class="form-radio" type="radio" value="1" v-model="cdata.mode" />会签</label>
            <span class="approval-type-tip">可设置多人或职务。所有人同意时，流转到下一个审批节点；任一人不同意时，退回指定节点</span>
            <label style="display:block;"><input class="form-radio" type="radio" value="2" v-model="cdata.mode" />或签</label>
            <span class="approval-type-tip">可设置多人或职务。任一人同意时，流转到下一个审批节点；任一人不同意时，退回指定节点</span>
        </div>
      </div> 
      <div class="config-item">
          <label class="form-label">选择审批人</label>
          <div class="input-block">
              <label>
                  <input id='txtShenPi' class="form-input" style="width:90%;float: left;" type="text" v-model="cdata.shenpi" readonly/>
                  <div  style="text-align:center;float:right;"><i v-on:click="chooseShenPi(cdata.mode);" style="font-size:24px;vertical-align: middle;margin-left: 5px;color: #333;" class="fa fa-address-book-o" aria-hidden="true"></i></div>
                  <input id="hidShenPi" type="hidden" />
              </label>
          </div>
      </div>
      <div class="config-item">
          <label class="form-label">选择抄送人</label>
          <div class="input-block">
              <label>
                  <input id='txtChaoSong' class="form-input"  style="width:90%; float: left;"  type="text" v-model="cdata.chaosong" readonly/>
                  <div style="text-align:center;"><i v-on:click="chooseChangSong(cdata.mode);" style="font-size:24px;vertical-align: middle;margin-left: 5px;color: #333;" class="fa fa-address-book-o" aria-hidden="true"></i></div>
                  <input id="hidChaoSong" type="hidden" />
              </label>
          </div>
      </div>
  </div>
      `
});
var flowItem = {
    class: "",
    // 流程节点名称
    title: "",
    // 流程节点类型
    mode: "0",
    // 审批人
    shenpi: "",
    // 审批人id集
    shenpiIds: "",
    // 抄送人
    chaosong: "",
    // 抄送人id集
    chaosongIds: "",
    //当前节点
    code:"",
}