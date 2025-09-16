<template>
	<view class="door-wait-pay">
		<view class="order-num">
			<image class="left" src="@/static/images/new/time-icon.png"></image>
			<view class="right">
				<view>订单号：{{ orderInfo.orderNo }}</view>
				<view>请在{{ orderInfo.endPayDate ? orderInfo.endPayDate.slice(11, 16) : '' }}分之前完成支付！</view>
			</view>
		</view>
		<view class="ticket-info">
			<view class="date">
				<text class="label">日期</text>
				<text class="value">{{ orderInfo.playDate }}</text>
			</view>
			<view v-for="(i, index) in orderInfo.ticketList" :key="index">
				<view class="list-item" v-if="i.quantity">
					<view class="left">
						<text>{{ i.ticketName }}</text>
						<text class="money">单价：￥{{ i.price }}/张</text>
					</view>
					<view>共{{ i.quantity }}张</view>
				</view>
			</view>
			<view class="total-money">
				合计：￥<text>{{ orderInfo.oldPayAmount }}</text>
			</view>
		</view>
		<view class="ticket-info info-two">
			<view class="date">
				<text class="value label-text">目的地</text>
				<text class="label value-text">{{ steamshipName }}</text>
			</view>
			<view class="date">
				<text class="value">出发码头</text>
				<text class="label">{{ orderInfo.startWharfName }}</text>
			</view>
			<view class="date">
				<text class="value">出发时间</text>
				<text class="label">{{ orderInfo.startTime }}</text>
			</view>
			<view class="date">
				<text class="value">离船码头</text>
				<text class="label">{{ orderInfo.leaveWharfName }}</text>
			</view>
			<view class="date">
				<text class="value">离船时间</text>
				<text class="label">{{ orderInfo.leaveTime }}</text>
			</view>
		</view>
		<view class="person-info">
			<view class="title">人员信息</view>
			<view class="person-list" :class="{ 'show-all': showAll }">
				<view class="item" v-for="(item, idx) in orderInfo.personList" :key="idx">
					<view class="left">出行人员{{ idx + 1 }}</view>
					<view class="right">
						<text class="name">{{ item.name }}</text>
						<text class="left">{{ item.idNum }}</text>
					</view>
				</view>
			</view>
			<view class="show-all-btn" v-if="orderInfo.personList.length > 2">
				<template v-if="!showAll">
					<text @click="handleShowAll">展开全部</text>
					<u-icon @click="handleShowAll" name="arrow-down" color="#456686" size="16"></u-icon>
				</template>
				<template v-else>
					<text @click="handleHiddenAll">收起</text>
					<u-icon @click="handleHiddenAll" name="arrow-up" color="#456686" size="16"></u-icon>
				</template>
			</view>
		</view>
		<view class="contacts-info">
			<view class="title">联络人</view>
			<view class="contact">
				<text>{{ orderInfo.contacts }}</text>
				<text>{{ orderInfo.phone }}</text>
			</view>
			<!-- <view class="contact">
				<text>备注</text>
				<text>{{ orderInfo.remark ? orderInfo.remark : '无' }}</text>
			</view> -->
		</view>
		<view class="fixed-btn">
			<view class="left">
				订单总额：<text class="total">{{ orderInfo.actualAmount }} 元</text>
			</view>
			<view class="right">
				<button class="btn-light" @click="handlePay">微信支付</button>
			</view>
		</view>
		
		<loading ref="loading"></loading>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 订单信息
				orderInfo: {},
				// 从缓存读取目的地名称
				steamshipName: uni.getStorageSync("steamshipName"),
				showAll: false,
			}
		},
		
		onLoad(option) {
			this.$refs.loading.show();
			this.getOrderDetail(option.orderId);
		},
		
		methods: {
			// 获取订单详情
			getOrderDetail(orderId) {
				this.$http({
					url: `/fishery/wechat/ticketOrder/get-ticket-order-by-id/${orderId}`,
					method: "get",
				}).then((res) => {
					this.orderInfo = res.data;
					setTimeout(() => {
						this.$refs.loading.hide();
					}, 300);
				})
			},
			
			// 支付
			handlePay() {
				this.$http({
					url: "/fishery/wechat/order/prepay",
					method: "post",
					data: {
						orderId: this.orderInfo.orderId
					},
				}).then((res) => {
					let that = this;
					if (res.code == 200 && res.data) {
						uni.requestPayment({
							provider: 'wxpay',
							timeStamp: res.data.timeStamp,
							nonceStr: res.data.nonceStr,
							package: res.data.packageValue,
							signType: res.data.signType,
							paySign: res.data.paySign,
							success: function(res) {
								that.$showToast("支付成功");
								setTimeout(() => {
									uni.switchTab({
										url: '/pages/order/order'
									})
								}, 600)
							},
							fail: function(err) {
								that.$http({
									url: "/fishery/wechat/order/cancel",
									method: "post",
									data: {
										orderId: that.orderInfo.orderId
									},
								}).then((res) => {
									that.$showToast("取消支付");
									setTimeout(() => {
										uni.switchTab({
											url: '/pages/order/order'
										})
									}, 600)
								})
							}
						})
					} else if (res.code == 200) {
						that.$showToast("操作成功");
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/order/order'
							})
						}, 600)
					} else {
						that.$showToast("操作失败");
					}
				})
			},
			
			// 展开全部
			handleShowAll() {
				this.showAll = true;
			},
			
			// 收起
			handleHiddenAll() {
				this.showAll = false;
			}
		}
	}
</script>

<style lang="scss" scoped>
.door-wait-pay {
	padding: 30rpx;
	.order-num {
		height: 160rpx;
		padding: 24rpx 28rpx;
		background: #003980;
		border-radius: 10rpx 10rpx 0 0;
		display: flex;
		align-items: center;
		.left {
			width: 64rpx;
			height: 64rpx;
		}
		.right {
			margin-left: 24rpx;
			& :nth-child(1) {
				font-size: 30rpx;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: bold;
				color: #FFFFFF;
				line-height: 42rpx;
				margin-bottom: 10rpx;
			}
			& :nth-child(2) {
				font-size: 28rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #CFA972;
				line-height: 40rpx;
			}
		}
	}
	.ticket-info {
		padding: 0 24rpx;
		background: #FFFFFF;
		border-radius: 0 0 10rpx 10rpx;
		margin-bottom: 24rpx;
		.date {
			height: 112rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			border-bottom: 1rpx solid #eeeeee;
			.label {
				font-size: 30rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #333333;
			}
			.label-text {
				width: 150rpx;
			}
			.value {
				font-size: 30rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #000000;
			}
			.value-text {
				width: calc(100% - 150rpx);
				text-align: end;
			}
			&:last-child {
				border: none;
			}
		}
		.list-item {
			height: 170rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 30rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #333333;
			border-bottom: 1rpx solid #EEEEEE;
			.left {
				height: 100%;
				display: flex;
				flex-direction: column;
				justify-content: space-evenly;
				.money {
					font-size: 24rpx;
					color: #999999;
				}
			}
		}
		.total-money {
			height: 92rpx;
			font-size: 30rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #333333;
			line-height: 92rpx;
			text-align: end;
			text {
				font-size: 32rpx;
				font-weight: bold;
			}
		}
	}
	.info-two {
		border-radius: 10rpx;
	}
	.person-info {
		padding: 0 24rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		margin-bottom: 24rpx;
		.title {
			height: 88rpx;
			font-size: 32rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: bold;
			color: #000F1C;
			line-height: 88rpx;
		}
		.person-list {
			max-height: 322rpx;
			overflow: hidden;
			.item {
				height: 160rpx;
				padding: 24rpx 0;
				display: flex;
				border-bottom: 1rpx solid #EEEEEE;
				.left {
					font-size: 30rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #999999;
					line-height: 40rpx;
					margin-right: 64rpx;
				}
				.right {
					display: flex;
					flex-direction: column;
					justify-content: space-between;
					.name {
						font-size: 30rpx;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: bold;
						color: #000000;
					} 
				}
				&:last-child {
					border: none;
				}
			}
		}
		.show-all {
			max-height: max-content;
		}
		.show-all-btn {
			height: 86rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 30rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #003980;
		}
	}
	.contacts-info {
		padding: 0 24rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		margin-bottom: 170rpx;
		.title {
			height: 100rpx;
			font-size: 32rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: bold;
			color: #000F1C;
			line-height: 100rpx;
		}
		.contact {
			min-height: 112rpx;
			max-height: auto;
			display: flex;
			justify-content: space-between;
			align-items: center;
			border-bottom: 1rpx solid #EEEEEE;
			& text:nth-child(1) {
				font-size: 30rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #666666;
			}
			& text:nth-child(2) {
				width: 400rpx;
				text-align: end;
				font-size: 30rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #999999;
			}
			&:last-child {
				border: none;
			}
		}
	}
	.fixed-btn {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 750rpx;
		height: 134rpx;
		padding: 0 34rpx;
		background: #FFFFFF;
		display: flex;
		align-items: center;
		justify-content: space-between;
		box-shadow: 0px 1px 8px 0px #E8E8E8;
		.left {
			font-size: 26rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #666666;
			.total {
				font-size: 38rpx;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: bold;
				color: #CFA972;
			}
		}
		.right {
			width: 260rpx;
			font-size: 32rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: bold;
			.btn-light {
				color: #FFFFFF;
				height: 74rpx;
				line-height: 74rpx;
				border-radius: 38rpx;
				background: #003980;
			}
		}
	}
}
</style>
