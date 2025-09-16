<template>
	<view class="orderform">
		<view class="orderform-order-info">
			<view class="order-num" v-if="orderInfo.orderStatus==0">
				<image class="left" src="@/static/images/time-icon.png"></image>
				<view class="right">
					<view>订单号：{{ orderInfo.orderNo }}</view>
					<view>请在{{ orderInfo.endPayDate ? orderInfo.endPayDate.slice(11, 16) : '' }}分之前完成支付！</view>
				</view>
			</view>
			<view class="order-box" v-else>
				<view class="one">
					<view class="left">
						<image :src="turnImg(orderInfo.orderStatus)" mode=""></image>
						<text>{{ turnStatus(orderInfo.orderStatus) }}</text>
					</view>
					<view class="right">
					</view>
				</view>
				<view class="two">订单号：{{ orderInfo.orderNo }}</view>
				<view class="two">下单日期：{{ orderInfo.orderDate ? orderInfo.orderDate.slice(0, 16) : '' }}
				</view>
			</view>

			<view class="person-box ">
				<view class="list res">
					<view class="title">桌号</view>
					<view class="right_txt">
						<text class="active">{{ orderInfo.tableNo }}</text>
					</view>
				</view>
				<view class="list res">
					<view class="title">就餐人数</view>
					<view class="right_txt">
						<text class="active">{{ orderInfo.perQty }} 人</text>
					</view>
				</view>
			</view>


			<view class="person-box">
				<view class="list" v-for='(item,i) in orderInfo.foodList' :key="i">
					<!-- 	<view class="imagebox">
						<view class="title"> {{item.foodName}}</view>
						<view class="title1">数量</view>
					</view> -->

					<!-- <view class="right_txt">
						<view class="title tr">￥{{item.price}} <text class="c999">/{{item.foodUnit}}</text></view>
						<view class="money">
							<view class="computed tr">
								<text> {{item.quantity}}</text>
							</view>
						</view>
					</view> -->
					<view class="imagebox">
						<image :src="item.imgPath"></image>
					</view>
					<view class="right_txt">
						<text class="title">
							{{item.foodName}}
						</text>
						<view class="money">
							<view class="mon_txt"><text>￥</text>{{item.price}}<text
									class="c999">/{{item.foodUnit}}</text>
							</view>
							<view class="computed">
								<text>x{{item.quantity}}</text>
							</view>
						</view>
					</view>
				</view>
				<view class="left c33">
					合计：<text class="total">￥{{ orderInfo.actualAmount }}</text>
				</view>
			</view>

			<!-- <view class="contacts-info">
			<view class="contact">
				<text style="width:140rpx;">备注</text>
				<text>{{ (orderInfo.remark == null)?'':orderInfo.remark}}</text>
			</view>
		</view> -->
			<view class="fixed-btn" v-if="orderShow">
				<view class="left">
					订单总额：<text class="total">{{ orderInfo.actualAmount }} 元</text>
				</view>
				<view class="right">
					<button class="btn-light" @click="handlePay">微信支付</button>
				</view>
			</view>
			<loading ref="loading"></loading>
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
				orderShow: false,
				orderId: '',
			}
		},
		onLoad(option) {
			this.orderId = option.orderId;
			this.getOrderDetail(option.orderId);
		},
		methods: {
			//详情
			getOrderDetail(orderId) {
				this.$refs.loading.show();
				this.$http({
					url: `/fishery/wechat/foodOrder/get-food-order-by-id/${orderId}`,
					method: 'get'
				}).then(res => {
					this.orderInfo = res.data;
					if (this.orderInfo.orderStatus == 0) {
						uni.setNavigationBarTitle({
							title: '订单待支付'
						})
					}
					setTimeout(() => {
						this.$refs.loading.hide();
					}, 300);
				});
			},
			//微信支付
			handlePay() {
				this.$http({
					url: "/fishery/wechat/order/prepay",
					method: "post",
					data: {
						orderId: this.orderId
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
							getOrderStatus: function(item) {
								console.log("getOrderStatus", item)
							},
							complete: function(item) {
								console.log("complete", item)
							},
							//取消支付
							fail: function(err) {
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
							},

						})
					}
				})
			},
			// 转换状态
			turnStatus(type) {
				switch (type) {
					// case '0':
					// 	return "待支付";
					// case '1':
					// 	return "待出餐";
					// case '2':
					// 	return '支付中';
					// case '3':
					// 	return '已完成';
					// case '90':
					// 	return '取消支付';
					// case '91':
					// 	return '超时未支付';
					// default:
					// 	return "已出餐"
					case "0":
						return "待支付";
					case "1":
						return "待出餐";
					case "2":
						return "支付中";
					case "3":
						return "已完成";
					case "4":
						return "退款审核中";
					case "5":
						return "已出餐";
					case "6":
						return "已过期";
					case "7":
						return "锁定中";
					case "90":
						return "取消支付";
					case "91":
						return "超时未支付";
					case "92":
						return "已退款";
					case "93":
						return "已改签";
					case "94":
						return "已完成";
					case "95":
						return "已取消";
					default:
						return `未知~${type}`
				}
			},
			// 转换图片
			turnImg(type) {
				switch (type) {
					case '0':
					case '2':
					case '90':
					case '91':
					case '94':
					case '3':
					case '95':
						return "/static/images/order-food-0.png";

					case '1':
					case '5':
						return "/static/images/order-food-1.png";

				}
			},
		},
		watch: {
			'orderInfo.orderStatus': {
				handler(n, v) {
					if ('0' === n) {
						this.orderShow = true;
					}
				},
				deep: true,
			}
		}
	}
</script>

<style lang="scss" scoped>
	// @import url('@/static/css/OrderFishDrinkRes.scss');

	.orderform {
		.orderform-order-info {

			// padding: 34rpx;
			.person-box {
				.c33 {
					color: #999 !important;
					padding-top: 20rpx;
					text-align: right;
					border-top: 1px solid #EFEFEF;

					.total {
						color: #000;
					}
				}
			}

			.order-box {
				display: flex;
				flex-direction: column;
				margin-bottom: 20rpx;
				background: #fff;
				padding: 30rpx;

				.computed {
					text {
						color: #999 !important;
					}

					padding: 0rpx;

				}

				.one {
					display: flex;
					justify-content: space-between;
					align-items: center;
					font-family: PingFangSC-Medium, PingFang SC;
					font-weight: 400;
					height: 68rpx;
					line-height: 68rpx;
					margin-bottom: 10rpx;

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
					margin-bottom: 18rpx;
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

			.list.res {
				border-bottom: 1px solid #EFEFEF;
				height: 103rpx;
				line-height: 77rpx;

				.right_txt {
					text-align: right;

					.active {
						font-family: PingFangSC-Medium, PingFang SC;
						padding: 10rpx 19rpx;
						font-weight: 200;
						color: #000;
						border-radius: 24rpx;
						font-weight: 600;
					}
				}
			}

			.list {
				display: flex;
				font-size: 28rpx;
				padding: 17rpx 0;
				margin-bottom: 12rpx;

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
					font-size: 28rpx;
					color: #666;
				}

				.title1 {
					font-size: 20rpx;
				}
			}

			.right_txt {
				.title {
					color: #000;
				}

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
		}
	}
</style>
