<template>
	<view class="room-leave-time">
		<view class="container">
			<u-form :model="orderData" label-width="100">
				<u-form-item label="离船码头" @click="leaveWharf = true" borderBottom>
					<view :class="[orderData.leaveWharfName ? 'value-text' : 'plac-text']">{{ orderData.leaveWharfName ? orderData.leaveWharfName : "请选择离船码头" }}</view>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="离船时间" @click="leaveTimeShow = true">
					<u-input v-model="orderData.leaveTransferShipName" readonly="true" inputAlign="right" placeholder="请选择离船时间" placeholder-class="plac-text" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
			</u-form>
		</view>
		<view class="btn">
			<button class="primary" @click="handleConfirm">确定</button>
		</view>
		
		<!-- 离船码头弹窗 -->
		<u-picker :show="leaveWharf" :columns="wharfColumns" keyName="wharfName" @confirm="confirmLeaveWharf" @cancel="leaveWharf = false"></u-picker>
		<!-- 离船时间弹窗 -->
		<u-picker :show="leaveTimeShow" :columns="leaveTimeColumns" keyName="shipTime" @confirm="confirmLeaveTime" @cancel="leaveTimeShow = false"></u-picker>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orderData: {},
				wharfColumns: [],
				leaveWharf: false,
				leaveTimeColumns: [],
				leaveTimeShow: false,
			}
		},
		
		onLoad(option) {
			this.orderData = JSON.parse(decodeURIComponent(option.orderData));
			this.getWharfList(this.orderData.steamshipId);
			this.getLeaveTime(this.orderData);
		},
		
		methods: {
			// 获取码头列表
			getWharfList(steamshipId) {
				this.$http({
					url: "/fishery/wechat/wharf/select-wharf-list",
					method: "get",
					data: {
						steamshipId
					},
				}).then((res) => {
					this.wharfColumns = [res.data];
				})
			},
			
			// 获取离船时间
			getLeaveTime(data) {
				this.$http({
					url: "/fishery/wechat/transferShip/select-transfer-ship-list",
					method: "get",
					data: {
						steamshipId: data.steamshipId,
						wharfId: data.leaveWharfId,
						route: 1,
						startDate: data.startDate,
						endDate: data.endDate,
						quantity: Number(data.adultNum) + Number(data.childNum),
						ticketClassify: 1,
						transferShipId: data.startTransferShipId,
					},
				}).then((res) => {
					this.leaveTimeColumns = [res.data];
					this.orderData.leaveTransferShipName = "";
					this.orderData.leaveTransferShipId = "";
				})
			},
			
			// 离船码头确定
			confirmLeaveWharf(e) {
				this.orderData.leaveWharfName = e.value[0].wharfName;
				this.orderData.leaveWharfId = e.value[0].wharfId;
				this.leaveTimeColumns = [];
				this.orderData.leaveTransferShipName = "";
				this.orderData.leaveTransferShipId = "";
				this.getLeaveTime(this.orderData);
				this.leaveWharf = false;
			},
			
			// 离船时间 - 确定
			confirmLeaveTime(e) {
				this.orderData.leaveTransferShipName = e.value[0].shipTime;
				this.orderData.leaveTransferShipId = e.value[0].transferShipId;
				this.leaveTimeShow = false;
			},
			
			// 确定
			handleConfirm() {
				if (!this.orderData.leaveWharfId) {
					return this.$showToast("请选择离船码头")
				}
				if (!this.orderData.leaveTransferShipId) {
					return this.$showToast("请选择离船时间")
				}
				this.$http({
					url: "/fishery/wechat/roomOrder/change-leave-time",
					method: "post",
					data: {
						orderId: this.orderData.orderId,
						batchList: [
							{
								orderBatchId: this.orderData.orderBatchId,
								leaveWharfId: this.orderData.leaveWharfId,
								leaveTransferShipId: this.orderData.leaveTransferShipId,
							}
						]
					},
				}).then((res) => {
					if (res.code == 200) {
						this.$showToast("操作成功");
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/order/order'
							})
						}, 600)
					}
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
.room-leave-time {
	padding: 30rpx;
	.container {
		padding: 40rpx 24rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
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
	.btn {
		margin-top: 80rpx;
	}
}
</style>
