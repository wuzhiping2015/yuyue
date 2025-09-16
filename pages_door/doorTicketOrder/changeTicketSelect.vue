<template>
	<view class="change-ticket-select">
		<u-alert type = "warning" :show-icon="true" :description = "`请选择${orderData.quantity}张改签票！`"></u-alert>
		<view class="ticket-list">
			<view class="title-box">
				<view class="title">改签票选择</view>
				<view class="notice" @click="handleRule">
					<text>改签规则</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
			</view>
			<view class="ticket-item" v-for="(i, index) in newTicketList" :key="index">
				<view class="left">
					<view class="title">{{ i.ticketName }}</view>
					<view class="money">￥{{ i.price }}</view>
				</view>
				<view class="right">
					<image src="@/static/images/cut-disabled-icon.png" v-if="i.quantity == 0"></image>
					<image src="@/static/images/cut-checked-icon.png" v-else @click="handleCut(index)"></image>
					<view class="num">{{ i.quantity }}</view>
					<image src="@/static/images/add-disabled-icon.png" v-if="i.limitQty && i.limitQty == i.quantity"></image>
					<image src="@/static/images/add-checked-icon.png" v-else @click="handleAdd(index)"></image>
				</view>
			</view>
		</view>
		<button class="btn" @click="handleConfirm">确认并下一步</button>
		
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
		
		<loading ref="loading"></loading>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				steamshipId: uni.getStorageSync("steamshipId"),
				// 上一页面传来的数据
				orderData: {},
				// 现有票种类列表
				newTicketList: [],
				// 总票价
				totalMoney: 0,
				showNotice: false,
				remindContent: [],
			}
		},
		
		onLoad(option) {
			this.$refs.loading.show();
			this.orderData = JSON.parse(decodeURIComponent(option.orderData))
			this.getTicketListByDate();
		},
		
		methods: {
			// 获取门票列表
			getTicketListByDate() {
				this.newTicketList = [];
				this.$http({
					url: "/fishery/wechat/ticket/select-ticket-list",
					method: "get",
					data: {
						steamshipId: this.steamshipId,
						shipDate: this.orderData.ticketOrder.playDate,
					},
				}).then((res) => {
					if (res.code == 200) {
						res.data.map((item) => {
							this.newTicketList.push(Object.assign({}, item, {quantity: 0}))
						})
						setTimeout(() => {
							this.$refs.loading.hide();
						})
					} else {
						this.$refs.loading.hide();
					}
				})
			},
			
			// 确认并下一步
			handleConfirm() {
				let ticketNum = 0;
				let curList = this.newTicketList.filter(item => item.quantity != 0);
				curList.map((item) => {
					ticketNum += item.quantity
				});
				if (!curList.length || (ticketNum > this.orderData.quantity)) {
					return this.$showToast(`请选择${this.orderData.quantity}张改签票`)
				}
				this.$set(this.orderData.ticketOrder, "ticketList", curList);
				this.orderData = {...this.orderData, totalMoney: this.totalMoney};
				uni.navigateTo({
					url: `/pages_door/doorTicketOrder/orderFill?orderData=${encodeURIComponent(JSON.stringify(this.orderData))}`
				});
			},
			
			// 购票数量 减
			handleCut(index) {
				this.newTicketList[index].quantity--;
				// 避免计算失真
				this.totalMoney = Math.round((this.totalMoney - this.newTicketList[index].price * 1)*1000)/1000;
			},
			
			// 购票数量 加
			handleAdd(index) {
				this.newTicketList[index].quantity++;
				// 避免计算失真
				this.totalMoney = Math.round((this.totalMoney + this.newTicketList[index].price * 1)*1000)/1000;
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
.change-ticket-select {
	padding: 30rpx;
	.ticket-list {
		background: #ffffff;
		border-radius: 10rpx;
		padding: 0 20rpx 1rpx;
		margin-bottom: 100rpx;
		.title-box {
			height: 88rpx;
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
		.ticket-item {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 24rpx 24rpx 24rpx 36rpx;
			background: #F6FBFF;
			border-radius: 20rpx;
			margin-bottom: 24rpx;
			.left {
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #000000;
				.title {
					font-size: 32rpx;
					line-height: 45rpx;
					margin-bottom: 24rpx;
					font-weight: 400;
				}
				.money {
					font-size: 26rpx;
					font-weight: bold;
					color: #000F1C;
					line-height: 37rpx;
				}
			}
			.right {
				display: flex;
				align-items: center;
				image {
					width: 44rpx;
					height: 44rpx;
				}
				.num {
					font-size: 26rpx;
					font-family: AlibabaPuHuiTiM;
					font-weight: bold;
					color: #000F1C;
					margin: 0 24rpx;
				}
			}
		}
	}
	.btn {
		width: 690rpx;
		height: 92rpx;
		font-size: 36rpx;
		font-family: PingFangSC-Medium, PingFang SC;
		font-weight: 400;
		color: #FFFFFF;
		line-height: 92rpx;
		background: #003980;
		border-radius: 46rpx;
		margin-top: 60rpx;
		margin-bottom: 60rpx;
	}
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
