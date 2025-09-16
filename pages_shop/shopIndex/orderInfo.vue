<template>
	<view class="room-order-info">
		<view class="order-num">
			<image class="left" src="@/static/images/time-icon.png"></image>
			<view class="right">
				<view>订单号：{{ orderInfo.orderNo }}</view>
				<view>请在{{ orderInfo.endPayDate ? orderInfo.endPayDate.slice(11, 16) : '' }}分之前完成支付！</view>
			</view>
		</view>

		<view class="contacts-info">
			<!-- <view class="title">联络信息</view> -->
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
				<text>联络人手机</text>
				<text>{{ orderInfo.phone }}</text>
			</view>
			<view class="contact">
				<text class="w145">{{orderInfo.distributionType==0?'自提点':'提货点'}}</text>
				<text v-if="orderInfo.distributionType==0" class="resflex">{{ orderInfo.selfPoint }}</text>
				<text v-if="orderInfo.distributionType==1"
					class="resflex">{{ orderInfo.areaName }}&nbsp;{{ orderInfo.address }}</text>
			</view>
			<view class="contact" v-if="orderInfo.distributionType==0">
				<text class="w145">提货时间</text>
				<text class="resflex">{{ orderInfo.pickUpTime }}</text>
			</view>
			<!-- pickUpTime -->
			<!-- <view class="contact">
				<text class="w145">备注</text>
				<text>{{ orderInfo.remark }}</text>
			</view> -->
		</view>


		<view class="person-box ">
			<!-- <view class="title2">订单信息</view> -->
			<view class="list" v-for='(item,i) in orderInfo.goodsList' :key="i">
				<!-- <view class="imagebox">
					<view class="title"> {{item.goodsName}}</view>
					<view class="title1">数量</view>
				</view>
				<view class="right_txt">
					<view class="title tr">￥{{item.price}}<text class="c999">/{{item.goodsUnit}}</text></view>
					<view class="money tr">
						<view class="computed">
							<text> {{item.quantity}}</text>
						</view>
					</view>
				</view> -->
				<view class="imagebox">
					<image :src="item.imgPath"></image>
				</view>
				<view class="right_txt">
					<text class="title">
						{{item.goodsName}}
					</text>
					<view class="money">
						<view class="mon_txt"><text>￥</text>{{item.price}}<text class="c999">/{{item.goodsUnit}}</text>
						</view>
						<view class="computed">
							<!-- 	<image src="@/static/images/cut-disabled-icon.png" v-if="0===item.count">
							</image> -->
							<image src="@/static/images/cut-disabled-icon.png">
							</image>
							<text>{{item.quantity}}</text>
							<image src="@/static/images/add-disabled-icon.png">
							</image>
						</view>
					</view>
				</view>
			</view>

		</view>

		<view class="fixed-btn">
			<view class="left">
				合计：<text class="total">{{ orderInfo.actualAmount }} 元</text>
			</view>
			<view class="right">
				<button class="btn-light" @click="handlePay">去支付</button>
			</view>
		</view>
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

			}
		},
		onLoad(option) {
			this.orderInfo = JSON.parse(decodeURIComponent(option.orderInfo));
			// console.log(this.orderInfo, "================");;
		},
		methods: {
			// 微信支付
			handlePay() {
				let orderId = this.orderInfo.orderId;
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
								uni.setStorageSync('tabsIndex', 4);
								uni.setStorageSync('orderType', "3");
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
									uni.setStorageSync('tabsIndex', 4);
									uni.setStorageSync('orderType', "3");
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
				background-color: #003980;
				color: #fff;
				border-radius: 24rpx;
			}
		}

		.person-box {
			padding-top: 30rpx;
		}

		.list {
			display: flex;
			font-size: 28rpx;
			margin-bottom: 40rpx;

			.imagebox {
				width: 136rpx;
				height: 136rpx;
				margin-right: 16rpx;

				& image {
					width: 100%;
					height: 136rpx;
					margin-top: 7rpx;
					border-radius: 10rpx;
				}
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
				height: 89rpx;
				font-size: 28rpx;
			}

			.title1 {
				color: #999;
				font-size: 20rpx;
			}
		}



		.right_txt {
			font-size: 28rpx;
			flex: 1;

			.money {
				display: flex;
				justify-content: space-between;
				align-items: center;

				.computed {
					padding-top: 9rpx;

					& text {
						vertical-align: top;
						padding: 0 15rpx;
					}

					image {
						width: 42rpx;
						height: 42rpx;
					}
				}
			}
		}

		.order-num {
			height: 140rpx;
			padding: 24rpx 28rpx;
			background: #003980;
			border-top-left-radius: 24rpx;
			border-top-right-radius: 24rpx;
			display: flex;
			align-items: center;

			.left {
				width: 64rpx;
				height: 64rpx;
			}

			.right {
				margin-left: 24rpx;

				& :nth-child(1) {
					font-size: 32rpx;
					font-family: PingFangSC-Medium, PingFang SC;
					color: #FFFFFF;
					line-height: 42rpx;
					margin-bottom: 10rpx;
				}

				& :nth-child(2) {
					font-size: 30rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #CFA972;
					line-height: 40rpx;
				}
			}
		}


		.contacts-info {
			padding: 0 24rpx;
			background: #FFFFFF;
			// border-radius: 24rpx; 
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: 400;

			.title {
				height: 88rpx;
				font-size: 32rpx;
				font-weight: bold;
				color: #000F1C;
				line-height: 88rpx;
				border-bottom: 1px dashed #eee;
			}

			.contact {
				min-height: 90rpx;
				max-height: auto;
				display: flex;
				justify-content: space-between;
				align-items: center;
				border-bottom: 1px solid #eee;
				font-size: 30rpx;

				&:last-child {
					border: none;
				}

				.w145 {
					width: 145rpx;
				}

				.resflex {
					flex: 1;
					text-align: right;
				}
			}
		}

		.person-box {
			margin: 30rpx 0 170rpx 0;
		}

		.fixed-btn {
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
					background: #003980;
					font-weight: 200;
				}
			}
		}
	}
</style>
