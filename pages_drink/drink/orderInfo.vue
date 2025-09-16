<template>
	<view class="room-order-info">
		<view class="order-num">
			<image class="left" src="@/static/images/time-icon.png"></image>
			<view class="right">
				<view>订单号：{{ orderInfo.data }}</view>
				<!-- <view>请在{{ orderInfo.endPayDate ? orderInfo.endPayDate.slice(11, 16) : '' }}分之前完成支付！</view> -->
			</view>
		</view>

		<!-- <view class="person-box">
			<view class="list flex" v-for='(item,i) in drinkcar.orderDetailList' :key="i">
				<view class="imagebox">
					<image :src="item.pictureUrl"></image>
				</view>
				<view class="right_txt">
					<view class="title2">
						{{item.drinkObjectName}}
						<view class="monye">￥{{item.unitPrice}}</view>
					</view>
					<view class="computed">
						{{item.drinkObjectDetail}}
						<view class="title c999">×{{item.amount}}</view>
						{{item.sumPrice}}
					</view>
				</view>
			</view>
			<view class="left c33">
				合计：<text class="total">￥ {{total}} 元</text>
			</view>
		</view>

		<view class="fixed-btn">
			<view class="left">
				订单总额：<text class="total"> {{total}}元 </text>
			</view>
			<view class="right">
				<button class="btn" @click="handleConfirm" :class="{'btn-light':total > 0}">去支付
				</button>
			</view>
		</view> -->

	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 订单信息
				orderInfo: '',
				drinkcar: '',
				drinkdatalist: uni.getStorageSync("drinkdatalist"),
			}
		},
		onLoad(option) {
			this.orderInfo = JSON.parse(decodeURIComponent(option.orderInfo));
			
			 
			// this.drinkcar = JSON.parse(decodeURIComponent(option.drinkcar));
			// console.log("1==========", this.orderInfo);
			// console.log("2==========", this.drinkcar);
		},

		computed: {
			//合计
			total() {
				let total = 0;
				this.drinkcar.orderDetailList.forEach((e => {
					total += Number(e.unitPrice) * Number(e.amount)
				}));
				this.drinkcar.amount = total;
				return total == 0 ? 0 : total.toFixed(2);
			},
		},

		methods: {
			// 微信支付
			handlePay() {
				let orderId = this.orderInfo.orderId;
				this.$http({
					url: "/fishery/wechat/order/prepay",
					method: "post",
					data: {
						orderId: this.orderInfo.data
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
								uni.setStorageSync('tabsIndex', 5);
								uni.setStorageSync('orderType', "4");
								uni.setStorageSync('orderStatusList', []);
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
										orderId: orderId
									}
								}).then(res => {
									uni.setStorageSync('tabsIndex', 5);
									uni.setStorageSync('orderType', "4");
									uni.setStorageSync('orderStatusList', []);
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
		}
	}
</script>

<style lang="scss" scoped>
	.room-order-info {
		padding: 34rpx;

		.order-num {
			height: 140rpx;
			padding: 24rpx 28rpx;
			background: #456686;
			border-radius: 60rpx;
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

		.list {
			display: flex;
			font-size: 28rpx;
			border-bottom: 1px solid #EFEFEF;
			padding-bottom: 17rpx;
			margin-bottom: 12rpx;

			.flex {
				display: flex;
			}

			.imagebox {
				width: 138rpx;
				height: 138rpx;
				margin-right: 16rpx;

				& image {
					width: 100%;
					height: 138rpx;
					margin-top: 7rpx;
					border-radius: 10rpx;
				}
			}

			.title2 {
				text-overflow: ellipsis;
				display: -webkit-box;
				-webkit-line-clamp: 1;
				-webkit-box-orient: vertical;
				display: -moz-box;
				-moz-line-clamp: 1;
				-moz-box-orient: vertical;
				overflow-wrap: break-word;
				word-break: break-all;
				white-space: normal;
				overflow: hidden;
				font-size: 32rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #000;
				line-height: 45rpx;
				position: relative;
				padding-right: 106rpx;

				.monye {
					position: absolute;
					/* left: 0px; */
					right: 0px;
					top: 0rpx;
				}
			}

			.title1 {
				color: #999;
				font-size: 20rpx;
			}

		}

		.right_txt {
			font-size: 28rpx;
			flex: 1;

			.computed {
				font-size: 24rpx;
				font-weight: 400;
				color: #666666;
				line-height: 33rpx;
				padding: 3rpx 0;
			}

		}



	}
</style>
