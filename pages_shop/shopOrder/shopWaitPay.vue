<template>
	<view class="fishcomment">
		<view class="order-num">
			<image class="left" src="@/static/images/time-icon.png"></image>
			<view class="right">
				<view>订单号：{{ orderInfo.orderNo }}</view>
				<view>请在{{ orderInfo.endPayDate ? orderInfo.endPayDate.slice(11, 16) : '' }}分之前完成支付！</view>
			</view>
		</view>

		<view class="person-box ">
			<view class="title2">订单信息</view>
			<view class="list" v-for='(item,i) in orderInfo.goodsList' :key="i">
				<view class="imagebox">
					<view class="title"> {{item.goodsName}}</view>
					<view class="title1">数量</view>
				</view>
				<view class="right_txt">
					<view class="title tr">￥{{item.price}}<text class="c999">/{{item.goodsUnit}}</text> </view>
					<view class="money tr">
						<view class="computed">
							<text> {{item.quantity}}</text>
						</view>
					</view>
				</view>
			</view>
			<view class="left c33">
				小计：<text class="total">￥{{ orderInfo.actualAmount }}元</text>
			</view>
		</view>

		<view class="contacts-info">
			<view class="title">联络信息</view>
			<view class="contact">
				<text>配送方式</text>
				<view class="expressway">
					<text class="active">
						{{orderInfo.distributionType==0?'自提':'快递'}}
					</text>
				</view>
			</view>
			<view class="contact">
				<text>联络人</text>
				<text>{{ orderInfo.contacts }}</text>
			</view>
			<view class="contact">
				<text>手机号</text>
				<text>{{ orderInfo.phone }}</text>
			</view>
			<view class="contact">
				<text class="w145">{{orderInfo.distributionType==0?'自提点':'提货点'}}</text>
				<text v-if="orderInfo.distributionType==0" class="resflex">{{ orderInfo.selfPoint }}</text>
				<text v-if="orderInfo.distributionType==1"
					class="resflex">{{ orderInfo.areaName }}&nbsp;{{ orderInfo.address }}</text>
			</view>
			<view class="contact">
				<text>备注</text>
				<text>{{ orderInfo.remark==null? '~暂无备注信息': orderInfo.remark}}</text>
			</view>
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
				tabIndex: 0,
				tabsList: [],
				orderId: '',
			}
		},
		onLoad(option) {
			console.log(option, "==============option");
			this.orderId = option.orderId;
			this.$refs.loading.show();
			this.getOrderDetail(option.orderId);
		},
		methods: {
			//订单详情
			getOrderDetail(orderId) {
				this.$http({
					url: `/fishery/goodsOrder/get-goods-order-by-id/${orderId}`,
					method: 'get'
				}).then(res => {
					console.log(res, "============bbbbbbbbb");
					this.orderInfo = res.data;

					setTimeout(() => {
						this.$refs.loading.hide();
					}, 300);
				});
			},
			// 转换图片
			turnImg(type) {
				switch (type) {
					case '0':
					case '1':
					case '2':
						return "/static/images/order-status-0.png";
					case '3':
						return "/static/images/order-status-1.png";
					case '5':
					case '92':
					case '93':
						return "/static/images/order-status-3.png";
					case '6':
					case '7':
					case '90':
					case '91':
						return "/static/images/order-status-2.png";
				}
			},

			// 转换状态
			turnStatus(type) {
				switch (type) {
					case '0':
						return "待支付";
					case '1':
						return "待发货/待提货";
					case '2':
						return "支付中";
					case '3':
						return "已完成";
					case '5':
						return "使用中";
					case '6':
						return "已过期";
					case '7':
						return "锁定中";
					case '90':
						return "取消支付";
					case '91':
						return "超时未支付";
					case '92':
						return "已退款";
					case '93':
						return "已改签";
				}
			},

			// 微信支付
			handlePay() {
				this.$http({
					url: "/fishery/wechat/order/prepay",
					method: "post",
					data: {
						orderId: this.orderInfo.orderId
					},
				}).then((res) => {
					if (res.code == 200 && res.data) {
						let that = this;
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
								//取消支付
								that.$http({
									url: '/fishery/wechat/order/cancel',
									method: 'post',
									data: {
										orderId: that.orderId
									}
								}).then(res => {
									that.$showToast("已取消支付");
									setTimeout(() => {
										uni.switchTab({
											url: '/pages/order/order'
										})
									}, 600)
								});
							}
						})
					}
				})
			},

		},

	}
</script>

<style lang="scss" scoped>
	.order-box {
		height: 170rpx;
		display: flex;
		flex-direction: column;
		margin-bottom: 20rpx;

		.computed {
			padding: 0rpx;
		}

		.one {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: 400;
			line-height: 68rpx;

			.left {
				display: flex;
				align-items: center;
				font-size: 32rpx;
				font-weight: bold;
				color: #000F1C;

				image {
					width: 56rpx;
					height: 46rpx;
					margin-right: 8rpx;
				}
			}

			.right {
				display: flex;
				align-items: center;
				font-size: 36rpx;
				font-weight: bold;
				color: #000000;

				image {
					width: 30rpx;
					height: 30rpx;
					margin-left: 12rpx;
				}
			}
		}

		.two {
			font-size: 24rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #999999;
			line-height: 34rpx;
		}
	}



	.left.c33 {
		text-align: right;

		.total {
			font-size: 32rpx;
		}
	}

	.title2 {
		height: 70rpx;
		font-size: 32rpx;
		font-weight: bold;
		color: #000F1C;
		line-height: 64rpx;
		border-bottom: 1px dashed #D4DEE7;
	}

	.expressway {
		border-radius: 24px;
		color: #999;
		font-size: 24rpx;
		display: flex;
		align-items: center;
		justify-content: space-evenly;

		& text {
			border-radius: 24rpx;
			padding: 8rpx 21rpx;
		}

		.active {
			background-color: #456686;
			color: #fff;
			border-radius: 24rpx;
		}
	}

	.list {
		display: flex;
		font-size: 28rpx;
		border-bottom: 1px solid #EFEFEF;
		padding: 17rpx 0;
		margin-bottom: 12rpx;

		.imagebox {
			flex: 1;
		}

		.tr {
			text-align: right;
		}

		.title {
			text-overflow: ellipsis;
			display: -webkit-box;
			-webkit-line-clamp: 2;
			-webkit-box-orient: vertical;
			display: -moz-box;
			-moz-line-clamp: 2;
			-moz-box-orient: vertical;
			overflow-wrap: break-word;
			word-break: break-all;
			white-space: normal;
			overflow: hidden;
			height: 71rpx;
			font-size: 28rpx;
		}

		.title1 {
			color: #999;
			font-size: 20rpx;
		}

	}




	.order-num {
		height: 140rpx;
		padding: 24rpx 28rpx;
		background: #456686;
		border-radius: 24rpx;
		display: flex;
		margin-bottom: 24rpx;

		.left {
			width: 64rpx;
			height: 64rpx;
		}

		.right {
			margin-left: 24rpx;

			& :nth-child(1) {
				font-size: 32rpx;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: bold;
				color: #FFFFFF;
				line-height: 42rpx;
				margin-bottom: 10rpx;
			}

			& :nth-child(2) {
				font-size: 30rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #7B93A9;
				line-height: 40rpx;
			}
		}
	}

	.check-in {
		background: #FFFFFF;
		border-radius: 24rpx;
		padding: 0 24rpx;
		margin-bottom: 24rpx;

		.date {
			height: 88rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 30rpx;
			font-weight: 400;
			border-bottom: 1px dashed #D4DEE7;

			& text:nth-child(1) {
				color: #666666;
			}

			& text:nth-child(2) {
				color: #191919;
			}
		}

		.room-info {
			min-height: 88rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 30rpx;
			font-weight: 400;
			border-bottom: 1px dashed #D4DEE7;
			padding: 12rpx 0;

			.left {
				width: 120rpx;
				color: #666666;
			}

			.right {
				width: 400rpx;

				.item {
					height: 48rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;

					view {
						font-size: 24rpx;
						color: #333333;
					}
				}
			}
		}

		.total-money {
			height: 90rpx;
			display: flex;
			justify-content: flex-end;
			align-items: center;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;

			& text:nth-child(1) {
				font-size: 22rpx;
				color: #999999;
				margin-right: 12rpx;
			}

			& text:nth-child(2) {
				font-size: 30rpx;
				color: #333333;
			}

			& text:nth-child(3) {
				font-weight: bold;
			}
		}
	}

	.ticket-info {
		background: #FFFFFF;
		border-radius: 24rpx;
		padding: 24rpx;
		font-family: PingFangSC-Medium, PingFang SC;
		font-weight: 400;
		margin-bottom: 24rpx;

		.title {
			font-size: 32rpx;
			font-weight: bold;
			color: #000F1C;
			line-height: 32rpx;
			margin-bottom: 18rpx;
		}

		.info-item {
			height: 88rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			border-bottom: 1px dashed #D4DEE7;

			.label {
				font-size: 30rpx;
				font-weight: 400;
				color: #666666;
			}

			.value {
				font-size: 30rpx;
				font-weight: 400;
				color: #333333;
			}

			&:first-child {
				margin-top: 18rpx;
			}

			&:last-child {
				border: none;
			}
		}

		.bath {
			display: flex;
			justify-content: flex-end;
			align-items: center;
			margin: 24rpx 0;

			text {
				font-size: 24rpx;
				color: #999999;
			}
		}

		.ticket-box {
			border-radius: 24rpx;
			background: #F5F5F5;
			padding: 1rpx 26rpx 0;
			margin-bottom: 10rpx;

			.pople-box {
				height: 88rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				border-bottom: 1px solid #D4DEE7;

				&:last-child {
					border: none;
				}

				.left {
					width: calc(100% - 400rpx);
					font-size: 30rpx;
					color: #666666;
				}

				.right {
					font-size: 30rpx;
					font-weight: 400;
					color: #333333;
				}
			}

			.tabs-box {
				height: 64rpx;
				display: flex;
				justify-content: space-around;
				align-items: center;
				background: #FFFFFF;
				margin-top: 24rpx;
				border-radius: 24rpx;

				.tabs {
					font-size: 30rpx;
					font-weight: 400;
					color: #456686;
					position: relative;

					&.line::after {
						position: absolute;
						left: -8rpx;
						bottom: -14rpx;
						content: '';
						width: 86rpx;
						height: 4rpx;
						background: #456686;
					}
				}
			}
		}
	}

	.member-box {
		height: 88rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 30rpx;
		font-weight: 400;
		border-top: 2rpx solid #D4DEE7;

		& text:nth-child(1) {
			color: #666666;
		}

		& text:nth-child(2) {
			color: #333333;
		}
	}

	.contacts-info {
		padding: 0 24rpx;
		background: #FFFFFF;
		border-radius: 24rpx;
		margin-bottom: 170rpx;
		font-family: PingFangSC-Medium, PingFang SC;
		font-weight: 400;

		.title {
			height: 88rpx;
			font-size: 32rpx;
			font-weight: bold;
			color: #000F1C;
			line-height: 88rpx;
			border-bottom: 1px dashed #D4DEE7;
		}

		.contact {
			min-height: 90rpx;
			max-height: auto;
			display: flex;
			justify-content: space-between;
			align-items: center;
			border-bottom: 1px solid #D4DEE7;
			font-size: 30rpx;

			.w145 {
				width: 145rpx;
			}

			.resflex {
				flex: 1;
				text-align: right;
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
			font-size: 28rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #666666;

			.total {
				font-size: 38rpx;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: bold;
				color: #456686;
			}
		}

		.right {
			width: 210rpx;
			font-size: 32rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: bold;

			.btn-light {
				color: #FFFFFF;
				height: 74rpx;
				line-height: 74rpx;
				border-radius: 38rpx;
				background: #456686;
			}
		}
	}
</style>
