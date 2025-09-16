<template>
	<view class="room-order-fill">
		<view class="check-in">
			<view class="room-detail">
				<text>{{ roomData.roomInfo.roomTicketName }}</text>
				<text @click="handleRoomDetail(roomData.roomInfo)">房间详情</text>
			</view>
			<view class="date-box">
				<view class="date">{{ roomData.startDate }} ~ {{ roomData.endDate }} 共{{ roomData.dateRange.length-1 }}晚</view>
				<view class="desc">{{ roomData.roomInfo ? turnDesc(roomData.roomInfo) : "" }}</view>
				<view class="price-box">
					<text>单价</text>
					<text>￥{{ roomData.roomInfo.price }}</text>
				</view>
				<view class="room-box">
					<text>房间数量</text>
					<view class="btn">
						<image src="@/static/images/cut-disabled-icon.png" v-if="roomData.roomInfo.quantity == 1"></image>
						<image src="@/static/images/cut-checked-icon.png" v-else @click="handleCut"></image>
						<view class="num">{{ roomData.roomInfo.quantity }}</view>
						<image src="@/static/images/add-disabled-icon.png" v-if="roomData.roomInfo.limitQty && roomData.roomInfo.limitQty == roomData.roomInfo.quantity"></image>
						<image src="@/static/images/add-checked-icon.png" v-else @click="handleAdd"></image>
					</view>
				</view>
			</view>
			<view class="total-money">
				<view class="notice" @click="handleNotice">
					<text>预定须知</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
				<view class="total">
					<text>小计:</text>
					<text>￥{{ totalMoney }}</text>
				</view>
			</view>
		</view>
		<u-alert type = "warning" :show-icon="true" description ="船票含往返，在航班允许的情况下，离船时间可变更！"></u-alert>
		<view class="ticket-info">
			<view class="title">船票</view>
			<view class="ship">
				<view class="left">目的地</view>
				<view class="right" @click="showAddress = true">
					<view class="value-text">{{ steamshipName }}</view>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</view>
			</view>
			<view class="ticket-box">
				<view class="tabs-box" v-if="isBatch">
					<scroll-view scroll-x="true" style="height: 100%; white-space: nowrap;">
						<view class="tabs" :class="{'line': tabIndex == idx}" v-for="(item, idx) in tabsList" :key="idx" @click="handleTabs(idx)">{{ item.name }}</view>
					</scroll-view>
				</view>
				<view v-for="(i, index) in batchList" :key="index">
					<view v-if="tabIndex == index">
						<view class="pople-box">
							<view class="left" style="margin-top: 0;">入住人数</view>
							<view class="right">
								<view class="item">
									<view class="label">成人</view>
									<view class="btn">
										<image src="@/static/images/cut-disabled-icon.png" v-if="i.adultNum == 1"></image>
										<image src="@/static/images/cut-checked-icon.png" v-else @click="handleAdultCut(index)"></image>
										<view class="num">{{ i.adultNum }}</view>
										<image src="@/static/images/add-disabled-icon.png" v-if="showChildDisBtn || roomData.roomInfo.adultNum == i.adultNum"></image>
										<image src="@/static/images/add-checked-icon.png" v-else @click="handleAdultAdd(index)"></image>
									</view>
								</view>
								<view class="item">
									<view class="label">儿童</view>
									<view class="btn">
										<image src="@/static/images/cut-disabled-icon.png" v-if="i.childNum == 0"></image>
										<image src="@/static/images/cut-checked-icon.png" v-else @click="handleChildCut(index)"></image>
										<view class="num">{{ i.childNum }}</view>
										<image src="@/static/images/add-disabled-icon.png" v-if="showChildDisBtn"></image>
										<image src="@/static/images/add-checked-icon.png" v-else @click="handleChildAdd(index)"></image>
									</view>
								</view>
							</view>
						</view>
						<view class="pople-box">
							<view class="left">出发信息</view>
							<view class="right">
								<view class="item">
									<view class="label">出发码头</view>
									<view class="select" @click="showStartWharf(index)">
										<view :class="[i.startWharfName ? 'value-text' : 'plac-text']">{{ i.startWharfName ? i.startWharfName : "请选择出发码头" }}</view>
										<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
									</view>
								</view>
								<view class="item">
									<view class="label">出发时间&nbsp;{{roomData.startDate}}</view>
									<view class="select select-time" @click="handleStartTime(index)">
										<u-input v-model="i.startTransferShipName" readonly="true" inputAlign="right" placeholder="请选择" placeholder-class="plac-text" slot="right" border="none"></u-input>
										<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
									</view>
								</view>
							</view>
						</view>
						<view class="pople-box">
							<view class="left">离船信息</view>
							<view class="right">
								<view class="item">
									<view class="label">离船码头</view>
									<view class="select" @click="showLeaveWharf(index)">
										<view :class="[i.leaveWharfName ? 'value-text' : 'plac-text']">{{ i.leaveWharfName ? i.leaveWharfName : "请选择离船码头" }}</view>
										<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
									</view>
								</view>
								<view class="item" style="border: none;">
									<view class="label">离船时间&nbsp;{{roomData.endDate}}</view>
									<view class="select select-time" @click="handleLeaveTime(index)">
										<u-input v-model="i.leaveTransferShipName" readonly="true" inputAlign="right" placeholder="请选择" placeholder-class="plac-text" slot="right" border="none"></u-input>
										<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="bottom-btn" style="bottom: 2rpx; z-index: 999;">
			<button class="primary" @click="handleConfirm">确定并下一步</button>
		</view>
		
		<!-- 房间详情 -->
		<room-detail ref="roomDetail"></room-detail>
		<!-- 目的地弹窗 -->
		<u-picker :show="showAddress" :columns="addressColumns" keyName="name" @confirm="confirmAddress" @cancel="showAddress = false"></u-picker>
		<!-- 出发码头弹窗 -->
		<u-picker ref="startWharfPicker" :show="startWharf" :columns="wharfColumns" keyName="wharfName" @confirm="confirmStartWharf" @cancel="startWharf = false"></u-picker>
		<!-- 出发时间弹窗 -->
		<u-picker ref="startTimePicker" :show="startTimeShow" :columns="startTimeColumns" keyName="shipTime" @confirm="confirmStartTime" @cancel="startTimeShow = false"></u-picker>
		<!-- 离船码头弹窗 -->
		<u-picker ref="leaveWharfPicker" :show="leaveWharf" :columns="wharfColumns" keyName="wharfName" @confirm="confirmLeaveWharf" @cancel="leaveWharf = false"></u-picker>
		<!-- 出发时间弹窗 -->
		<u-picker ref="leaveTimePicker" :show="leaveTimeShow" :columns="leaveTimeColumns" keyName="shipTime" @confirm="confirmLeaveTime" @cancel="leaveTimeShow = false"></u-picker>
		<!-- 预定须知 -->
		<u-popup :show="showNotice" :round="12" mode="bottom" :closeOnClickOverlay="false">
			<view class="room-booking-notice-popup">
				<view class="title">
					预定须知
					<image src="@/static/images/close.png" @click="showNotice = false"></image>
				</view>
				<view class="content">
					<view v-if="remindContent">
						<view class="box">
							<rich-text :nodes="remindContent"></rich-text>
						</view>
					</view>
					<view v-else>暂未设置预定须知</view>
				</view>
				<button v-if="remindContent" class="primary" @click="showNotice = false">确认，已了解</button>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import roomDetail from "./roomDetail.vue"
	export default {
		components: {
			roomDetail,
		},
		
		data() {
			return {
				// 上一页面传来的数据
				roomData: {},
				// 小计金额
				totalMoney: 0,
				showNotice: false,
				// 预定须知内容
				remindContent: "",
				// 是否分批
				isBatch: false,
				steamshipId: "",
				steamshipName: "",
				showAddress: false,
				// 轮船数据
				addressColumns: [],
				startWharf: false,
				leaveWharf: false,
				// 码头数据
				wharfColumns: [],
				startTimeShow: false,
				// 出发时间
				startTimeColumns: [],
				leaveTimeShow: false,
				leaveTimeColumns: [],
				// 当前选择的房间索引
				curIndex: 0,
				batchList: [
					{
						batchName: "房间1",
						adultNum: 1,
						childNum: 0,
						startWharfName: "",
						startWharfId: "",
						leaveWharfName: "",
						leaveWharfId: "",
						startTransferShipName: "",
						startTransferShipId: "",
						leaveTransferShipName: "",
						leaveTransferShipId: "",
					}
				],
				tabIndex: 0,
				tabsList: [],
				showChildDisBtn: false,
			}
		},
		
		onLoad(option) {
			this.roomData = JSON.parse(decodeURIComponent(option.roomData))
		},
		
		onShow() {
			this.getShipList();
			this.totalMoney = Math.round((this.roomData.roomInfo.price * (this.roomData.dateRange.length-1) * 1)*1000)/1000;
			if (this.batchList[this.curIndex].adultNum == this.roomData.roomInfo.perNum) {
				this.showChildDisBtn = true;
			} else {
				this.showChildDisBtn = false;
			}
		},
		
		methods: {
			// 获取我的船只列表
			getShipList() {
				this.$http({
					url: "/fishery/steamship/select-steamship-list",
					method: "get",
				}).then((res) => {
					this.addressColumns = [res.data];
					this.steamshipName = res.data[0].name;
					this.steamshipId = res.data[0].steamshipId;
					this.getWharfList();
				})
			},
			
			// 获取码头列表
			getWharfList() {
				this.$http({
					url: "/fishery/wechat/wharf/select-wharf-list",
					method: "get",
					data: {
						steamshipId: this.steamshipId
					},
				}).then((res) => {
					this.wharfColumns = [res.data];
					if (!this.batchList[this.curIndex].startWharfId) {
						this.batchList[this.curIndex].startWharfId = res.data[0].wharfId;
						this.batchList[this.curIndex].startWharfName = res.data[0].wharfName;
						this.batchList[this.curIndex].leaveWharfId = res.data[0].wharfId;
						this.batchList[this.curIndex].leaveWharfName = res.data[0].wharfName;
					}
					this.getStartTime();
					this.getLeaveTime(this.batchList[this.curIndex].startTransferShipId || "");
				})
			},
			
			// 获取出发时间
			getStartTime() {
				let numQuantity = 0;
				numQuantity = this.batchList[this.curIndex].adultNum + this.batchList[this.curIndex].childNum;
				let curBatchList = JSON.parse(JSON.stringify(this.batchList));
				curBatchList.map((item, index) => {
					if (this.curIndex == index) {
						curBatchList.splice(index, 1);
					}
				})
				this.$http({
					url: "/fishery/wechat/transferShip/select-transfer-ship-time-list",
					method: "post",
					data: {
						steamshipId: this.steamshipId,
						wharfId: this.batchList[this.curIndex].startWharfId,
						route: 2,
						startDate: this.roomData.startDate,
						endDate: this.roomData.endDate,
						quantity: numQuantity,
						// quantity: this.roomData.totalQuantity,
						ticketClassify: 1,
						batchList: curBatchList,
					},
				}).then((res) => {
					this.startTimeColumns = [res.data];
				})
			},
			
			// 获取离船时间
			getLeaveTime(transferShipId) {
				let numQuantity = 0;
				numQuantity = this.batchList[this.curIndex].adultNum + this.batchList[this.curIndex].childNum;
				let curBatchList = JSON.parse(JSON.stringify(this.batchList));
				curBatchList.map((item, index) => {
					if (this.curIndex == index) {
						curBatchList.splice(index, 1);
					}
				})
				this.$http({
					url: "/fishery/wechat/transferShip/select-transfer-ship-time-list",
					method: "post",
					data: {
						steamshipId: this.steamshipId,
						wharfId: this.batchList[this.curIndex].leaveWharfId,
						route: 1,
						startDate: this.roomData.startDate,
						endDate: this.roomData.endDate,
						quantity: numQuantity,
						ticketClassify: 1,
						transferShipId: transferShipId,
						batchList: curBatchList,
					},
				}).then((res) => {
					this.leaveTimeColumns = [res.data];
				})
			},
			
			// 目的地确定
			confirmAddress(e) {
				this.steamshipName = e.value[0].name;
				this.steamshipId = e.value[0].steamshipId;
				this.showAddress = false;
			},
			
			// 出发码头
			showStartWharf(index) {
				this.curIndex = index;
				this.$refs.startWharfPicker.setIndexs([0]);
				this.startWharf = true;
			},
			
			// 出行码头确定
			confirmStartWharf(e) {
				this.batchList[this.curIndex].startWharfName = e.value[0].wharfName;
				this.batchList[this.curIndex].startWharfId = e.value[0].wharfId;
				this.batchList[this.curIndex].startTransferShipName = "";
				this.batchList[this.curIndex].startTransferShipId = "";
				this.startTimeColumns = [];
				this.getStartTime();
				this.startWharf = false;
			},
			
			// 出发时间
			handleStartTime(index) {
				this.curIndex = index;
				this.$refs.startTimePicker.setIndexs([0]);
				if (!this.batchList[this.curIndex].startWharfName) {
					return this.$showToast("请先选择出发码头")
				}
				if (!this.startTimeColumns.length) {
					return this.$showToast("暂无可选时间")
				}
				this.startTimeShow = true;
			},
			
			// 出发时间 - 确定
			confirmStartTime(e) {
				this.batchList[this.curIndex].startTransferShipName = e.value[0].shipTime;
				this.batchList[this.curIndex].startTransferShipId = e.value[0].transferShipId;
				this.leaveTimeColumns = [];
				this.batchList[this.curIndex].leaveTransferShipName = "";
				this.batchList[this.curIndex].leaveTransferShipId = "";
				if (this.batchList[this.curIndex].leaveWharfId) {
					this.getLeaveTime(e.value[0].transferShipId);
				}
				this.startTimeShow = false;
			},
			
			// 离船码头
			showLeaveWharf(index) {
				this.curIndex = index;
				this.$refs.leaveWharfPicker.setIndexs([0]);
				this.leaveWharf = true;
			},
			
			// 离船码头确定
			confirmLeaveWharf(e) {
				this.batchList[this.curIndex].leaveWharfName = e.value[0].wharfName;
				this.batchList[this.curIndex].leaveWharfId = e.value[0].wharfId;
				this.leaveTimeColumns = [];
				this.batchList[this.curIndex].leaveTransferShipName = "";
				this.batchList[this.curIndex].leaveTransferShipId = "";
				this.getLeaveTime(this.batchList[this.curIndex].startTransferShipId || "");
				this.leaveWharf = false;
			},
			
			// 离船时间
			handleLeaveTime(index) {
				this.curIndex = index;
				this.$refs.leaveTimePicker.setIndexs([0]);
				if (!this.batchList[this.curIndex].startTransferShipName) {
					return this.$showToast("请先选择出发时间")
				}
				if (!this.leaveTimeColumns.length) {
					return this.$showToast("暂无可选时间")
				}
				this.leaveTimeShow = true;
			},
			
			// 离船时间 - 确定
			confirmLeaveTime(e) {
				this.batchList[this.curIndex].leaveTransferShipName = e.value[0].shipTime;
				this.batchList[this.curIndex].leaveTransferShipId = e.value[0].transferShipId;
				this.leaveTimeShow = false;
			},
			
			// 订房数量 减
			handleCut() {
				this.roomData.roomInfo.quantity--;
				this.tabIndex = 0;
				this.curIndex = 0;
				this.countRoom();
				// 避免计算失真
				this.totalMoney = Math.round((this.totalMoney - this.roomData.roomInfo.price * (this.roomData.dateRange.length-1) * 1)*1000)/1000;
				if (this.roomData.roomInfo.quantity > 1) {
					this.isBatch = true;
				} else {
					this.isBatch = false;
				}
			},
			
			// 订房数量 加
			handleAdd() {
				this.roomData.roomInfo.quantity++;
				this.tabIndex = 0;
				this.curIndex = 0;
				this.countRoom();
				// 避免计算失真
				this.totalMoney = Math.round((this.totalMoney + this.roomData.roomInfo.price * (this.roomData.dateRange.length-1) * 1)*1000)/1000;
				this.isBatch = true;
			},
			
			// 计算几个房间
			countRoom() {
				this.tabsList = [];
				this.batchList = [];
				for(let i = 0; i < this.roomData.roomInfo.quantity; i++) {
					this.tabsList.push(
						{
							name: `房间${i+1}`,
						}
					)
					this.batchList.push(
						{
							batchName: `房间${i+1}`,
							adultNum: 1,
							childNum: 0,
							startWharfName: "",
							startWharfId: "",
							leaveWharfName: "",
							leaveWharfId: "",
							startTransferShipName: "",
							startTransferShipId: "",
							leaveTransferShipName: "",
							leaveTransferShipId: "",
						}
					)
				}
				this.getWharfList();
				this.countPerNum();
			},
			
			// 计算成人儿童可加减数量
			countPerNum() {
				let perNum = this.batchList[this.curIndex].adultNum + this.batchList[this.curIndex].childNum;
				if (perNum == this.roomData.roomInfo.perNum) {
					this.showChildDisBtn = true;
				} else {
					this.showChildDisBtn = false;
				}
			},
			
			// 成人 - 减
			handleAdultCut(index) {
				this.batchList[index].adultNum--;
				this.startTimeColumns = [];
				this.batchList[this.curIndex].startTransferShipName = "";
				this.batchList[this.curIndex].startTransferShipId = "";
				this.leaveTimeColumns = [];
				this.batchList[this.curIndex].leaveTransferShipName = "";
				this.batchList[this.curIndex].leaveTransferShipId = "";
				this.getStartTime();
				this.getLeaveTime(this.batchList[this.curIndex].startTransferShipId || "");
				this.countPerNum();
			},
			
			// 成人 - 加
			handleAdultAdd(index) {
				this.batchList[index].adultNum++;
				this.startTimeColumns = [];
				this.batchList[this.curIndex].startTransferShipName = "";
				this.batchList[this.curIndex].startTransferShipId = "";
				this.leaveTimeColumns = [];
				this.batchList[this.curIndex].leaveTransferShipName = "";
				this.batchList[this.curIndex].leaveTransferShipId = "";
				this.getStartTime();
				this.getLeaveTime(this.batchList[this.curIndex].startTransferShipId || "");
				this.countPerNum();
			},
			
			// 儿童 - 减
			handleChildCut(index) {
				this.batchList[index].childNum--;
				this.startTimeColumns = [];
				this.batchList[this.curIndex].startTransferShipName = "";
				this.batchList[this.curIndex].startTransferShipId = "";
				this.leaveTimeColumns = [];
				this.batchList[this.curIndex].leaveTransferShipName = "";
				this.batchList[this.curIndex].leaveTransferShipId = "";
				this.getStartTime();
				this.getLeaveTime(this.batchList[this.curIndex].startTransferShipId || "");
				this.countPerNum();
			},
			
			// 儿童 - 加
			handleChildAdd(index) {
				this.batchList[index].childNum++;
				this.startTimeColumns = [];
				this.batchList[this.curIndex].startTransferShipName = "";
				this.batchList[this.curIndex].startTransferShipId = "";
				this.leaveTimeColumns = [];
				this.batchList[this.curIndex].leaveTransferShipName = "";
				this.batchList[this.curIndex].leaveTransferShipId = "";
				this.getStartTime();
				this.getLeaveTime(this.batchList[this.curIndex].startTransferShipId || "");
				this.countPerNum();
			},
			
			// 切换房间
			handleTabs(index) {
				// this.checkRequire();
				// if (this.checkRequire()) {
				this.tabIndex = index;
				this.curIndex = index;
				this.startTimeColumns = [];
				this.leaveTimeColumns = [];
				this.getWharfList();
				this.countPerNum();
				// this.getLeaveTime(this.batchList[this.curIndex].startTransferShipId || "");
				// }
			},
			
			// 确定并下一步
			handleConfirm() {
				// this.checkRequire();
				// let hasList = this.batchList.filter(item => (item.adultNum || item.childNum));
				// if (!hasList.length) {
				// 	return this.$showToast("请选择入住人数")
				// }
				if (this.checkRequire()) {
					// this.checkMember();
					// if (this.checkMember()) {
						
					// 逻辑改变，次接口先不用调了。
					// this.$http({
					// 	url: "/fishery/wechat/roomOrder/check-ticket-qty",
					// 	method: "post",
					// 	data: {
					// 		steamshipId: this.steamshipId,
					// 		startDate: this.roomData.startDate,
					// 		endDate: this.roomData.endDate,
					// 		roomId: this.roomData.roomInfo.roomId,
					// 		quantity: this.roomData.roomInfo.quantity,
					// 	},
					// }).then((res) => {
					// 	if (res.code == 200) {
							let curList = this.batchList.filter(item => item.startWharfId !="");
							let roomData = {
								...this.roomData, 
								isBatch: this.isBatch, 
								steamshipId: this.steamshipId, 
								steamshipName: this.steamshipName,
								batchList: curList,
								tabsList: this.tabsList,
							}
							uni.navigateTo({
								url: '/pages_room/roomTicketIndex/personFill?roomData=' + encodeURIComponent(JSON.stringify(roomData))
							})
					// 	}
					// })
					// }
				}
			},
			
			// 检验入住人数是否大于可上船数
			checkMember() {
				let total = 0;
				let maxTotal = this.roomData.totalQuantity * 2;
				this.batchList.map((item) => {
					total += (item.adultNum + item.childNum);
				})
				if (total > maxTotal) {
					return this.$showToast("入住人数不能大于上船人数")
				}
				return true;
			},
			
			// 检验必填项
			checkRequire() {
				let data = this.batchList;
				if (data.length > 1) {
					for (let i = 0; i < data.length; i++) {
						// 如果有选择入住人数在进入必填项校验
						if (data[i].adultNum || data[i].childNum) {
							let curTotalPer = data[i].adultNum + data[i].childNum;
							if (curTotalPer > this.roomData.roomInfo.perNum) {
								return this.$showToast(`${data[i].batchName}入住数不能大于${this.roomData.roomInfo.perNum}`);
							}
							if (!data[i].startWharfId) {
								return this.$showToast(`请选择${data[i].batchName}出发码头`);
							}
							if (!data[i].startTransferShipId) {
								return this.$showToast(`请选择${data[i].batchName}出发时间`);
							}
							if (!data[i].leaveWharfId) {
								return this.$showToast(`请选择${data[i].batchName}离船码头`);
							}
							if (!data[i].leaveTransferShipId) {
								return this.$showToast(`请选择${data[i].batchName}离船时间`);
							}
						}
					}
				} else {
					if (!data[0].adultNum && !data[0].childNum) {
						return this.$showToast(`请选择入住人数`);
					}
					let curTotalPer = data[0].adultNum + data[0].childNum;
					if (curTotalPer > this.roomData.roomInfo.perNum) {
						return this.$showToast(`入住数不能大于${this.roomData.roomInfo.perNum}`);
					}
					if (!data[0].startWharfId) {
						return this.$showToast(`请选择出发码头`);
					}
					if (!data[0].startTransferShipId) {
						return this.$showToast(`请选择出发时间`);
					}
					if (!data[0].leaveWharfId) {
						return this.$showToast(`请选择离船码头`);
					}
					if (!data[0].leaveTransferShipId) {
						return this.$showToast(`请选择离船时间`);
					}
				}
				return true;
			},
			
			// 预定须知
			handleNotice() {
				this.$http({
					url: "/fishery/wechat/ticketRemind/get-ticket-remind-by-type",
					method: "get",
					data: {
						steamshipId: this.steamshipId,
						remindType: 1,
					},
				}).then((res) => {
					if (res.code == 200 && res.data) {
						this.remindContent = res.data.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
					}
					this.showNotice = true;
				})
			},
			
			// 房间详情
			handleRoomDetail(data) {
				this.$refs.roomDetail.init(data);
			},
			
			// 转换信息描述
			turnDesc(data) {
				let desc = [];
				let numDesc = "";
				desc =
					(data.buildInfos && data.baseInfos) ? [data.buildInfos,data.baseInfos] : 
						(data.buildInfos && !data.baseInfos) ? [data.buildInfos] : 
							(!data.buildInfos && data.baseInfos) ? [data.baseInfos] : [];
				numDesc = `可住${data.perNum}人(最多住${data.adultNum}大)`
				return `${desc.join("，")}${desc.length ? "," : ""}${numDesc}`;
			},
		}
	}
</script>

<style lang="scss" scoped>
	@import "@/static/css/roomOrderFill.scss";
	.room-order-fill {
		padding: 30rpx;
		font-family: PingFangSC-Regular, PingFang SC;
		::v-deep.u-alert--warning--light {
			border-radius: 10rpx;
			margin-bottom: 20rpx;
			.u-alert__text--warning--light {
				font-size: 24rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #666666;
			}
		}
		::v-deep .room-booking-notice-popup {
			min-height: 500rpx;
			.title {
				height: 90rpx;
				line-height: 90rpx;
				text-align: center;
				position: relative;
				font-size: 36rpx;
				font-weight: bold;
				color: #333333;
				border-bottom: 1px solid #E5E5E5;
				image {
					width: 25rpx;
					height: 24rpx;
					position: absolute;
					right: 38rpx;
					top: 50%;
					transform: translate(-50%, -50%);
				}
			}
			.content {
				max-height: 1000rpx;
				overflow: auto;
				padding: 34rpx;
				margin-bottom: 34rpx;
				.til {
					font-size: 28rpx;
					font-weight: bold;
					color: #333333;
				}
				.box {
					font-size: 24rpx;
					font-weight: 400;
					color: #333333;
					line-height: 30rpx;
					margin-top: 15rpx;
					padding: 36rpx 24rpx;
					background: #F5F5F5;
					border-radius: 24rpx;
				}
			}
		}
	}
</style>
