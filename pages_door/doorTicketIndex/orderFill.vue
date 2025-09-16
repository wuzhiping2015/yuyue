<template>
	<view class="order-fill">
		<u-alert type = "warning" :show-icon="true" description ="船票含往返，在航班允许的情况下，离船时间可变更！"></u-alert>
		<view class="order-info">
			<text class="title">订单信息</text>
			<u-form :model="orderData" ref="orderDataForm" :rules="rules" label-width="100">
				<u-form-item label="日期" borderBottom>
					<u-input v-model="orderData.playDate" readonly="true" inputAlign="right" slot="right" border="none"></u-input>
				</u-form-item>
				<u-form-item label="目的地" borderBottom>
					<view class="value-text">{{ orderData.steamshipName }}</view>
				</u-form-item>
				<u-form-item label="出发码头" @click="startWharf = true" borderBottom>
					<view :class="[orderData.startWharfName ? 'value-text' : 'plac-text']">{{ orderData.startWharfName ? orderData.startWharfName : "请选择出发码头" }}</view>
					<u-icon slot="right" name="arrow-right" color="#999999" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="出发时间" @click="handleStartTime" borderBottom>
					<u-input v-model="orderData.startTransferShipName" readonly="true" inputAlign="right" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#999999" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="离船码头" @click="leaveWharf = true" borderBottom>
					<view :class="[orderData.leaveWharfName ? 'value-text' : 'plac-text']">{{ orderData.leaveWharfName ? orderData.leaveWharfName : "请选择离船码头" }}</view>
					<u-icon slot="right" name="arrow-right" color="#999999" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="离船时间" @click="handleLeaveTime">
					<u-input v-model="orderData.leaveTransferShipName" readonly="true" inputAlign="right" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#999999" size="18"></u-icon>
				</u-form-item>
			</u-form>
		</view>
		<view class="tick-info">
			<view v-for="(i, index) in orderData.ticketList" :key="index">
				<view class="ticket-item" v-if="i.quantity">
					<view class="top">
						<text>{{ i.ticketName }}</text>
						<text>实付:{{ Math.round((i.price * i.quantity)*1000)/1000 }}</text>
					</view>
					<view class="top bottom">
						<text>￥{{ i.price }}/张</text>
						<text>x{{ i.quantity }}</text>
					</view>
				</view>
			</view>
			<view class="total-money">
				小计：<text>￥{{ orderData.totalMoney }}</text>
			</view>
		</view>
		<view class="btn">
			<button class="primary" @click="handleNext">确定并下一步</button>
		</view>
		
		<!-- 出发码头弹窗 -->
		<u-picker :show="startWharf" :columns="wharfColumns" :defaultIndex="startWhartDefault" keyName="wharfName" @confirm="confirmStartWharf" @cancel="startWharf = false"></u-picker>
		<!-- 出发时间弹窗 -->
		<u-picker ref="startTimePicker" :show="startTimeShow" :columns="startTimeColumns" keyName="shipTime" @confirm="confirmStartTime" @cancel="startTimeShow = false"></u-picker>
		<!-- 离船码头弹窗 -->
		<u-picker :show="leaveWharf" :columns="wharfColumns" :defaultIndex="leaveWhartDefault" keyName="wharfName" @confirm="confirmLeaveWharf" @cancel="leaveWharf = false"></u-picker>
		<!-- 离船时间弹窗 -->
		<u-picker ref="leaveTimePicker" :show="leaveTimeShow" :columns="leaveTimeColumns" keyName="shipTime" @confirm="confirmLeaveTime" @cancel="leaveTimeShow = false"></u-picker>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orderData: {},
				startWharf: false,
				startTimeShow: false,
				leaveWharf: false,
				leaveTimeShow: false,
				wharfColumns: [],
				startTimeColumns: [],
				leaveTimeColumns: [],
				startWhartDefault: [],
				leaveWhartDefault: [],
				rules: {},
			}
		},
		
		onLoad(option) {
			this.orderData = JSON.parse(decodeURIComponent(option.doorData))
			this.getWharfList();
		},
		
		methods: {
			// 获取码头列表
			getWharfList() {
				this.$http({
					url: "/fishery/wechat/wharf/select-wharf-list",
					method: "get",
					data: {
						// steamshipId: "125525580686286848"
						steamshipId: this.orderData.steamshipId
					},
				}).then((res) => {
					this.wharfColumns = [res.data];
					// 设置默认项
					res.data.map((item, index) => {
						if (this.orderData.startWharfId == item.wharfId) {
							this.startWhartDefault = [index];
						}
						if (this.orderData.leaveWharfId == item.wharfId) {
							this.leaveWhartDefault = [index];
						}
					})
					this.getStartTime();
				})
			},
			
			// 获取出发时间
			getStartTime() {
				this.$http({
					url: "/fishery/wechat/transferShip/select-transfer-ship-list",
					method: "get",
					data: {
						// steamshipId: "125525580686286848",
						steamshipId: this.orderData.steamshipId,
						// wharfId: "125526037836062720",
						wharfId: this.orderData.startWharfId,
						route: 2,
						// startDate: "2022-05-12",
						// endDate: "2022-05-12",
						startDate: this.orderData.playDate,
						endDate: this.orderData.playDate,
						// quantity: "5",
						quantity: this.orderData.totalQuantity,
						ticketClassify: 0,
					},
				}).then((res) => {
					this.startTimeColumns = [res.data];
				})
			},
			
			// 获取离船时间
			getLeaveTime(transferShipId) {
				this.$http({
					url: "/fishery/wechat/transferShip/select-transfer-ship-list",
					method: "get",
					data: {
						// steamshipId: "125525580686286848",
						steamshipId: this.orderData.steamshipId,
						// wharfId: "125526037836062720",
						wharfId: this.orderData.leaveWharfId,
						route: 1,
						// startDate: "2022-05-12",
						// endDate: "2022-05-12",
						startDate: this.orderData.playDate,
						endDate: this.orderData.playDate,
						// quantity: "5",
						quantity: this.orderData.totalQuantity,
						ticketClassify: 0,
						transferShipId: transferShipId,
					},
				}).then((res) => {
					this.leaveTimeColumns = [res.data];
				})
			},
			
			// 出发时间
			handleStartTime() {
				if (!this.startTimeColumns.length) {
					return this.$showToast("暂无可选时间")
				}
				this.$refs.startTimePicker.setIndexs([0]);
				this.startTimeShow = true;
			},
			
			// 出发时间 - 确定
			confirmStartTime(e) {
				this.orderData.startTransferShipName = e.value[0].shipTime;
				this.orderData.startTransferShipId = e.value[0].transferShipId;
				this.leaveTimeColumns = [];
				this.orderData.leaveTransferShipName = "";
				this.orderData.leaveTransferShipId = "";
				this.getLeaveTime(e.value[0].transferShipId);
				this.startTimeShow = false;
			},
			
			// 离船时间
			handleLeaveTime() {
				if (!this.orderData.startTransferShipName) {
					return this.$showToast("请先选择出发时间")
				}
				if (!this.leaveTimeColumns.length) {
					return this.$showToast("暂无可选时间")
				}
				this.$refs.leaveTimePicker.setIndexs([0]);
				this.leaveTimeShow = true;
			},
			
			// 离船时间 - 确定
			confirmLeaveTime(e) {
				this.orderData.leaveTransferShipName = e.value[0].shipTime;
				this.orderData.leaveTransferShipId = e.value[0].transferShipId;
				this.leaveTimeShow = false;
			},
			
			// 出行码头确定
			confirmStartWharf(e) {
				this.orderData.startWharfName = e.value[0].wharfName;
				this.orderData.startWharfId = e.value[0].wharfId;
				this.startTimeColumns = [];
				this.orderData.startTransferShipName = "";
				this.orderData.startTransferShipId = "";
				this.leaveTimeColumns = [];
				this.orderData.leaveTransferShipName = "";
				this.orderData.leaveTransferShipId = "";
				this.getStartTime();
				this.startWharf = false;
			},
			
			// 离船码头确定
			confirmLeaveWharf(e) {
				this.orderData.leaveWharfName = e.value[0].wharfName;
				this.orderData.leaveWharfId = e.value[0].wharfId;
				this.leaveTimeColumns = [];
				this.orderData.leaveTransferShipName = "";
				this.orderData.leaveTransferShipId = "";
				this.getLeaveTime(this.orderData.startTransferShipId || "");
				this.leaveWharf = false;
			},
			
			// 确定并下一步
			handleNext() {
				if (!this.orderData.startTransferShipId) {
					return this.$showToast("请选择出发时间");
				}
				if (!this.orderData.leaveTransferShipId) {
					return this.$showToast("请选择离船时间");
				}
				uni.navigateTo({
				  url: '/pages_door/doorTicketIndex/personFill?doorData=' + encodeURIComponent(JSON.stringify(this.orderData))
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.order-fill {
	padding: 28rpx 30rpx;
	.order-info {
		padding: 30rpx 24rpx;
		border-radius: 10rpx;
		background: #FFFFFF;
		.title {
			font-size: 32rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: bold;
			color: #000F1C;
		}
		.plac-text {
			color: #c0c4cc;
			font-size: 32rpx;
			text-align: end;
		}
		.value-text {
			color: #303133;
			font-size: 32rpx;
			text-align: end;
		}
	}
	.tick-info {
		padding: 24rpx 24rpx 0;
		border-radius: 10rpx;
		background: #FFFFFF;
		margin-top: 24rpx;
		.ticket-item {
			height: 94rpx;
			margin-bottom: 36rpx;
			.top {
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 32rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #333333;
				line-height: 40rpx;
				margin-bottom: 24rpx;
			}
			.bottom {
				width: 240rpx;
				font-size: 24rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #999999;
				line-height: 20rpx;
			}
		}
		.total-money {
			height: 92rpx;
			line-height: 92rpx;
			font-size: 32rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #333333;
			text-align: end;
			border-top: 1px solid #EEEEEE;
			text {
				font-weight: bold;
			}
		}
	}
	.btn {
		margin-top: 80rpx;
	}
	::v-deep.u-alert--warning--light {
		border-radius: 24rpx;
		margin-bottom: 20rpx;
		.u-alert__text--warning--light {
			font-size: 24rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #666666;
		}
	}
}
</style>
