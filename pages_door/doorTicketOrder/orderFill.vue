<template>
	<view class="change-ticket-order-fill">
		<view class="order-info">
			<view class="title-box">
				<view class="title">订单信息</view>
				<view class="notice" @click="handleRule">
					<text>改签规则</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
			</view>
			<u-form :model="fillData" ref="fillDataForm" :rules="rules" label-width="120">
				<u-form-item label="日期" borderBottom>
					<u-input v-model="fillData.playDate" readonly="true" inputAlign="right" slot="right" border="none"></u-input>
				</u-form-item>
				<u-form-item label="目的地" @click="showAddress = true" borderBottom>
					<view class="value-text">{{ fillData.steamshipName }}</view>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="出发码头" prop="startWharfName" @click="startWharf = true" borderBottom>
					<view :class="[fillData.startWharfName ? 'value-text' : 'plac-text']">{{ fillData.startWharfName ? fillData.startWharfName : "请选择出发码头" }}</view>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="出发时间" prop="startTransferShipName" @click="handleStartTime" borderBottom>
					<u-input v-model="fillData.startTransferShipName" readonly="true" placeholder="请选择出发时间" placeholder-class="plac-text" inputAlign="right" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="离船码头" prop="leaveWharfName" @click="leaveWharf = true" borderBottom>
					<view :class="[fillData.leaveWharfName ? 'value-text' : 'plac-text']">{{ fillData.leaveWharfName ? fillData.leaveWharfName : "请选择离船码头" }}</view>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="离船时间" prop="leaveTransferShipName" @click="handleLeaveTime">
					<u-input v-model="fillData.leaveTransferShipName" readonly="true" placeholder="请选择离船时间" placeholder-class="plac-text" inputAlign="right" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
			</u-form>
		</view>
		<view class="tick-info">
			<view class="ticket-item" v-for="(i, index) in orderData.ticketOrder.ticketList" :key="index">
				<view class="top">
					<text>{{ i.ticketName }}</text>
					<text>实付:{{ Math.round((i.price * i.quantity)*1000)/1000 }}</text>
				</view>
				<view class="top bottom">
					<text>￥{{ i.price }}/张</text>
					<text>x{{ i.quantity }}</text>
				</view>
			</view>
			<view class="total-money">
				合计：<text>￥{{ orderData.totalMoney }}</text>
			</view>
		</view>		
		<view class="btn">
			<button class="primary" @click="handleNext">确定并下一步</button>
		</view>
		
		<!-- 目的地弹窗 -->
		<u-picker :show="showAddress" :columns="addressColumns" keyName="name" @confirm="confirmAddress" @cancel="showAddress = false"></u-picker>
		<!-- 出发码头弹窗 -->
		<u-picker :show="startWharf" :columns="wharfColumns" keyName="wharfName" @confirm="confirmStartWharf" @cancel="startWharf = false"></u-picker>
		<!-- 出发时间弹窗 -->
		<u-picker ref="startTimePicker" :show="startTimeShow" :columns="startTimeColumns" keyName="shipTime" @confirm="confirmStartTime" @cancel="startTimeShow = false"></u-picker>
		<!-- 离船码头弹窗 -->
		<u-picker :show="leaveWharf" :columns="wharfColumns" :defaultIndex="leaveWhartDefault" keyName="wharfName" @confirm="confirmLeaveWharf" @cancel="leaveWharf = false"></u-picker>
		<!-- 离船时间弹窗 -->
		<u-picker ref="leaveTimePicker" :show="leaveTimeShow" :columns="leaveTimeColumns" keyName="shipTime" @confirm="confirmLeaveTime" @cancel="leaveTimeShow = false"></u-picker>
		<!-- 改签规则 -->
		<u-popup :show="showNotice" :round="12" mode="bottom" :safeAreaInsetBottom="true" :closeOnClickOverlay="false">
			<view class="booking-notice-popup">
				<view class="title">
					改签规则
					<image src="@/static/images/close.png" @click="showNotice = false;"></image>
				</view>
				<view class="content">
					<view v-if="remindContent.length">
						<view class="uni-container" v-for="(item, index) in remindContent" :key="index" style="margin-bottom: 14rpx;;">
							<view class="ticket-name">{{ item.ticketName }}</view>
							<uni-table border stripe>
								<uni-tr>
									<uni-th align="center">离出行日期</uni-th>
									<uni-th align="center">执行</uni-th>
								</uni-tr>
								<uni-tr v-for="(i, idx) in item.ruleConfigs" :key="idx">
									<uni-td align="center">{{ i.ruleCondition }}{{ i.quantity }}天</uni-td>
									<uni-td align="center">{{ i.execContent == '0' ? '无限制' : '只能改签当天' }}</uni-td>
								</uni-tr>
							</uni-table>
						</view>
					</view>
					<view v-else>暂未设置改签规则</view>
				</view>
				<button v-if="remindContent.length" class="primary" @click="showNotice = false;">确认，已了解</button>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 上一页面传来的数据
				orderData: {},
				// 当前页面数据
				fillData: {
					quantity: "",
					playDate: "",
					startWharfName: "",
					startTransferShipName: "",
					leaveWharfName: "",
					leaveTransferShipName: "",
				},
				// 目的地
				showAddress: false,
				addressColumns: [],
				// 出发码头
				startWharf: false,
				wharfColumns: [],
				// 出发时间
				startTimeShow: false,
				startTimeColumns: [],
				// 离船码头
				leaveWharf: false,
				// 离船时间
				leaveTimeShow: false,				
				leaveTimeColumns: [],
				showNotice: false,
				remindContent: [],
				rules: {
					startWharfName: { required: true, message: '请选择出发码头', trigger: ['blur','change'] },
					startTransferShipName: { required: true, message: '请选择出发时间', trigger: ['blur','change'] },
					leaveWharfName: { required: true, message: '请选择离船码头', trigger: ['blur','change'] },
					leaveTransferShipName: { required: true, message: '请选择离船时间', trigger: ['blur','change'] },
				}
			}
		},
		
		onLoad(option) {
			this.orderData = JSON.parse(decodeURIComponent(option.orderData))
			this.fillData.playDate = this.orderData.ticketOrder.playDate;
			this.fillData.quantity = this.orderData.quantity;
			this.getShipList();
		},
		
		methods: {
			// 获取我的船只列表
			getShipList() {
				this.$http({
					url: "/fishery/steamship/select-steamship-list",
					method: "get",
				}).then((res) => {
					this.addressColumns = [res.data];
					this.fillData.steamshipName = res.data[0].name;
					this.fillData.steamshipId = res.data[0].steamshipId;
					this.getWharfList();
				})
			},
			
			// 获取码头列表
			getWharfList() {
				this.$http({
					url: "/fishery/wechat/wharf/select-wharf-list",
					method: "get",
					data: {
						steamshipId: this.fillData.steamshipId
					},
				}).then((res) => {
					this.wharfColumns = [res.data];
					this.fillData.startWharfId = res.data[0].wharfId;
					this.fillData.startWharfName = res.data[0].wharfName;
					this.fillData.leaveWharfId = res.data[0].wharfId;
					this.fillData.leaveWharfName = res.data[0].wharfName;
					this.getStartTime();
				})
			},
			
			// 获取出发时间
			getStartTime() {
				this.$http({
					url: "/fishery/wechat/transferShip/select-transfer-ship-list",
					method: "get",
					data: {
						steamshipId: this.fillData.steamshipId,
						wharfId: this.fillData.startWharfId,
						route: 2,
						startDate: this.fillData.playDate,
						endDate: this.fillData.playDate,
						quantity: this.fillData.quantity,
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
						steamshipId: this.fillData.steamshipId,
						wharfId: this.fillData.leaveWharfId,
						route: 1,
						startDate: this.fillData.playDate,
						endDate: this.fillData.playDate,
						quantity: this.fillData.quantity,
						ticketClassify: 0,
						transferShipId: transferShipId,
					},
				}).then((res) => {
					this.leaveTimeColumns = [res.data];
				})
			},
			
			// 目的地确定
			confirmAddress(e) {
				this.fillData.steamshipName = e.value[0].name;
				this.fillData.steamshipId = e.value[0].steamshipId;
				this.showAddress = false;
				this.$refs.fillDataForm.clearValidate("steamshipName");
			},
			
			// 出行码头确定
			confirmStartWharf(e) {
				this.fillData.startWharfName = e.value[0].wharfName;
				this.fillData.startWharfId = e.value[0].wharfId;
				this.startTimeColumns = [];
				this.fillData.startTransferShipName = "";
				this.fillData.startTransferShipId = "";
				this.leaveTimeColumns = [];
				this.fillData.leaveTransferShipName = "";
				this.fillData.leaveTransferShipId = "";
				this.getStartTime();
				this.startWharf = false;
				this.$refs.fillDataForm.clearValidate("startWharfName");
			},
			
			// 出发时间
			handleStartTime() {
				if (!this.fillData.startWharfId) {
					return this.$showToast("清先选择出发码头")
				}
				if (!this.startTimeColumns.length) {
					return this.$showToast("暂无可选时间")
				}
				this.$refs.startTimePicker.setIndexs([0]);
				this.startTimeShow = true;
			},
			// 出发时间 - 确定
			confirmStartTime(e) {
				this.fillData.startTransferShipName = e.value[0].shipTime;
				this.fillData.startTransferShipId = e.value[0].transferShipId;
				this.leaveTimeColumns = [];
				this.fillData.leaveTransferShipName = "";
				this.fillData.leaveTransferShipId = "";
				this.getLeaveTime(e.value[0].transferShipId);
				this.startTimeShow = false;
				this.$refs.fillDataForm.clearValidate("startTransferShipName");
			},
			
			// 离船码头确定
			confirmLeaveWharf(e) {
				this.fillData.leaveWharfName = e.value[0].wharfName;
				this.fillData.leaveWharfId = e.value[0].wharfId;
				this.leaveTimeColumns = [];
				this.fillData.leaveTransferShipName = "";
				this.fillData.leaveTransferShipId = "";
				this.getLeaveTime(this.fillData.startTransferShipId || "");
				this.leaveWharf = false;
				this.$refs.fillDataForm.clearValidate("leaveWharfName");
			},
			
			// 离船时间
			handleLeaveTime() {
				if (!this.fillData.startTransferShipName) {
					return this.$showToast("请先选择出发时间")
				}
				if (!this.fillData.leaveWharfId) {
					return this.$showToast("请先选择离船码头")
				}
				
				if (!this.leaveTimeColumns.length) {
					return this.$showToast("暂无可选时间")
				}
				this.$refs.leaveTimePicker.setIndexs([0]);
				this.leaveTimeShow = true;
			},
			
			// 离船时间 - 确定
			confirmLeaveTime(e) {
				this.fillData.leaveTransferShipName = e.value[0].shipTime;
				this.fillData.leaveTransferShipId = e.value[0].transferShipId;
				this.leaveTimeShow = false;
				this.$refs.fillDataForm.clearValidate("leaveTransferShipName");
			},
			
			// 确定并下一步
			handleNext() {
				this.orderData.ticketOrder = {...this.orderData.ticketOrder, ...this.fillData}
				this.$refs.fillDataForm.validate().then(res => {
					uni.navigateTo({
					  url: '/pages_door/doorTicketOrder/changeTicketPerson?orderData=' + encodeURIComponent(JSON.stringify(this.orderData))
					})
				})
			},
			
			// 改签规则
			handleRule() {
				this.$http({
					url: `/fishery/wechat/order/get-order-rule-by-id/${this.orderData.ticketOrderChange.orderId}/1`,
					method: "get",
				}).then((res) => {
					this.remindContent = res.data;
					this.showNotice = true;
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
.change-ticket-order-fill {
	padding: 30rpx;
	.order-info {
		padding: 30rpx 24rpx;
		border-radius: 10rpx;
		background: #FFFFFF;
		.title-box {
			height: 60rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			font-family: PingFangSC-Medium, PingFang SC;
			.title {
				font-size: 32rpx;
				font-weight: bold;
				color: #000F1C;
			}
			.notice {
				display: flex;
				align-items: center;
				font-size: 28rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #000000;
				image {
					width: 28rpx;
					height: 28rpx;
					margin-left: 10rpx;
				}
			}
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
		margin-top: 28rpx;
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
			border-top: 1rpx solid #EEEEEE;
			text {
				font-weight: bold;
			}
		}
	}
	.btn {
		margin-top: 80rpx;
	}
	::v-deep .booking-notice-popup {
			min-height: 500rpx;
			.title {
				height: 90rpx;
				line-height: 90rpx;
				text-align: center;
				position: relative;
				font-size: 36rpx;
				font-family: PingFangSC-Medium, PingFang SC;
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
				.ticket-name {
					font-size: 30rpx;
					margin-bottom: 6rpx;
				}
			}
		}
}
</style>
