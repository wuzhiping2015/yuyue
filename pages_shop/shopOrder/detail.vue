<template>
	<view class="orderform">
		<view class="fishcomment">
			<view class="order-box">
				<view class="one">
					<view class="left">
						<image :src="turnImg(orderInfo.orderStatus)" mode=""></image>
						<text>{{ turnStatus(orderInfo.orderStatus) }}</text>
					</view>
					<view class="right">
						<!-- <text>￥{{ orderInfo.payAmount }}</text> -->
					</view>
				</view>
				<view class="two">订单号：{{ orderInfo.orderNo }}</view>
				<view class="two">下单日期：{{ orderInfo.orderDate ? orderInfo.orderDate.slice(0, 10) : '' }}</view>

			</view>

			<view class="person-box">
				<!-- <view class="title2">订单信息</view> -->
				<view class="list" v-for='(item,i) in orderInfo.goodsList' :key="i">
					<!-- 	<view class="imagebox">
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
					</view> -->
					<view class="imagebox">
						<image :src="item.imgPath"></image>
					</view>
					<view class="right_txt">
						<text class="title">
							{{item.goodsName}}
						</text>
						<view class="money">
							<view class="mon_txt"><text>￥</text>{{item.price}}<text
									class="c999">/{{item.goodsUnit}}</text>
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
					<text>{{linkman}}姓名</text>
					<text>{{ orderInfo.contacts }}</text>
				</view>
				<view class="contact">
					<text>{{linkman}}手机</text>
					<text>{{ orderInfo.phone }}</text>
				</view>
				<view class="contact">
					<text class="w145">{{orderInfo.distributionType==0?'自提点':'收货地址'}}</text>
					<text v-if="orderInfo.distributionType==0" class="resflex">{{ orderInfo.selfPoint }}</text>
					<text v-if="orderInfo.distributionType==1"
						class="resflex">{{ orderInfo.areaName }}&nbsp;{{ orderInfo.address }}</text>
				</view>

				<view class="contact" v-if="orderInfo.distributionType==0">
					<text class="w145">提货时间</text>
					<text class="resflex">{{ orderInfo.pickUpTime }}</text>
				</view>

				<view class="contact" v-if="returnReasonisshow">
					<text class="w145">退款说明</text>
					<text style="flex: 1;padding:10rpx;text-align: right;">
						{{ orderInfo.orderRefund.approveReason}}
					</text>
				</view>
				<!-- 后台没有退款说明的时候 -->
				<!-- <view class="contact" v-if="returnReasonisshow2">
				<text class="w145">退款说明</text>
				<text style="flex: 1;padding:10rpx;text-align: right;">
					{{ orderInfo.orderRefund.approveReason}}
				</text>
			</view> -->
				<!-- 	<view class="contact">
				<text class="w145">备注</text>
				<text style="flex: 1;">{{ orderInfo.remark==null? '': orderInfo.remark}}
				</text>
			</view> -->
			</view>


			<button class="btn" @click="show=true" v-if="orderstatus">申请退款</button>
			<u-popup :show="show" :round="12" mode="center" :safeAreaInsetBottom="false" :closeOnClickOverlay="false">
				<view class="notice-popup">
					<view class="title">
						退款信息
						<image src="@/static/images/close.png" @click="show=false"></image>
					</view>
					<view class="content">
						<view class="item">
							<text>订单号：</text>
							<text>{{ orderInfo.orderNo }}</text>
						</view>
						<view class="item">
							<text>支付金额：</text>
							<text>￥{{ orderInfo.actualAmount }}</text>
						</view>
						<view class="item">
							<text>退款金额：</text>
							<text>￥{{ orderInfo.actualAmount }}</text>
						</view>
						<u-alert type="warning" :show-icon="true" description="审核通过后,退款金额我们将在3个工作日内, 从原支付路径返还!">
						</u-alert>
						<button class="btn" @click="handleResultConfirm">确定</button>
						<button class="btn-cancel" @click="show=false">取消</button>
					</view>
				</view>
			</u-popup>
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
				orderstatus: false,
				tabsList: [],
				show: false,
				orderId: '',
				returnReasonisshow: true,
				returnReasonisshow2: true
			}
		},
		onLoad(option) {
			this.$refs.loading.show();
			this.orderId = option.orderId;
			this.getOrderDetail(option.orderId);
		},
		methods: {
			//申请退款
			handleResultConfirm() {
				this.$http({
					url: '/fishery/wechat/goodsOrder/order-refund',
					method: 'post',
					data: {
						orderId: this.orderId
					}
				}).then(res => {
					if (500 != res.code) {
						this.show = false;
						this.$showToast('操作成功');
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/order/order'
							})
						}, 300)
					}
				});
			},
			getOrderDetail(orderId) {
				this.$http({
					url: `/fishery/goodsOrder/get-goods-order-by-id/${orderId}`,
					method: 'get'
				}).then(res => {
					this.orderInfo = res.data;
					// let orderRefundkeys = Object.keys(this.orderInfo);
					// console.log(orderRefundkeys.includes('orderRefund'), "=======includes");

					// approveStatus":"0待审核 1审核通过 2审核不通过",

					// this.returnReasonisshow = this.orderInfo['returnReason'] != null;

					// console.log(this.orderInfo.distributionType, "=====distributionType");
					if (this.orderInfo.orderStatus == '1') {

						this.orderstatus = true;
						//拒绝的时候处理
						if (this.orderInfo['orderRefund'] != null) {
							this.orderstatus = false;
							this.returnReasonisshow = true;
							// this.returnReasonisshow2 = false;
						}


						//后台没有退款说明的时候
						if (this.orderInfo['returnReason'] == null && this.orderInfo['orderRefund'] == null) {

							this.returnReasonisshow2 = this.returnReasonisshow = false;
						}
						//自动审核退款
						// console.log(this.orderInfo.orderRefund, "=====aaaa");
						// if (this.orderInfo['returnReason'] != null && this.orderInfo.orderRefund.approveStatus ==
						// 	'1') {
						// 	this.returnReasonisshow = false
						// }
					}
					// if (this.orderInfo.orderStatus == '1' || ) {
					// 	this.orderstatus = true;
					// }

					// this.orderstatus = this.orderInfo['returnReason'] != null || this.orderInfo['orderRefund'] !=
					// 	null;
					// console.log(this.orderInfo['orderRefund'], this.orderstatus "=======RRRRRRRR");


					this.$nextTick(() => {
						this.$refs.loading.hide();
					})
					// setTimeout(() => {
					// 	this.$refs.loading.hide();
					// }, 300);
				});
			},
			// 转换图片
			turnImg(type) {
				switch (type) {
					case '0':
					case '1':
					case '2':
					case '4':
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
						if (this.orderInfo.distributionType == 0) {
							// this.orderstatus = true;
							return "待提货";
						} else {
							// this.orderstatus = true;
							return "待发货";
						}
						case '2':
							return '支付中';
						case '3':
							return '已完成';
						case '4':
							this.returnReasonisshow = false;
							this.returnReasonisshow2 = false;
							return '退款审核中';
						case '5':
							return '使用中';
						case '6':
							return '已过期';
						case '7':
							return '锁定中';
						case '90':
							return '取消支付';
						case '91':
							return '超时未支付';
						case '92':
							this.returnReasonisshow = true
							return '已退款';

						case '93':
							return '已改签';
						default:
							return "未知~"
				}
			},
		},
		computed: {
			linkman() {
				let t = "";
				if ('0' == this.orderInfo.distributionType) {
					t = "提货人";
				} else {
					t = "收件人";
				}
				return t;
			}
		}
	}
</script>

<style lang="scss" scoped>
	::v-deep .u-popup__content {
		width: 682rpx;

		.notice-popup {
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
				padding: 24rpx 52rpx;

				button::after {
					border: none;
				}

				.item {
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					margin-bottom: 10rpx;

					& text:nth-child(1) {
						font-size: 30rpx;
						color: #B7B7B7;
					}

					& text:nth-child(2) {
						font-size: 30rpx;
						color: #333333;
					}
				}

				.u-alert {
					margin: 40rpx 0;
					background: #FFFFFF !important;
					padding: 0 !important;
				}

				.btn {
					width: 578rpx;
					height: 92rpx;
					background: #456686;
					border-radius: 46rpx;
					font-size: 36rpx;
					font-family: PingFangSC-Medium, PingFang SC;
					font-weight: 600;
					color: #FFFFFF;
					line-height: 92rpx;
					margin-bottom: 20rpx;
				}

				.btn-cancel {
					border-radius: 46rpx;
				}
			}
		}
	}

	.btn {
		width: 578rpx;
		height: 92rpx;
		font-size: 36rpx;
		font-family: PingFangSC-Medium, PingFang SC;
		font-weight: 600;
		color: #FFFFFF;
		line-height: 92rpx;
		background: #456686;
		border-radius: 46rpx;
		margin-bottom: 60rpx;
	}

	.order-box {
		display: flex;
		flex-direction: column;
		margin-bottom: 20rpx;
		background: #fff;
		padding: 30rpx;

		.computed {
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
		border-bottom: 1px dashed #eee;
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
			color: #fff !important;
			border-radius: 24rpx;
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

	.c33 {
		color: #999 !important;
		padding-top: 20rpx;
		text-align: right;
		border-top: 1px solid #EFEFEF;

		.total {
			color: #000;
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

	.contacts-info {
		margin: 10rpx 28rpx;
		padding: 0 24rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		margin-bottom: 70rpx;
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
			& text:first-child {
				color: #666;
			}

			min-height: 90rpx;
			max-height: auto;
			display: flex;
			justify-content: space-between;
			align-items: center;
			border-bottom: 1px solid #eee;
			font-size: 30rpx;

			.w145 {
				width: 145rpx;
			}

			.resflex {
				flex: 1;
				text-align: right;
			}
		}

		.contact:last-child {
			border: none;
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
