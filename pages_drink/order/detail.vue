<template>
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
			<view v-show="orderInfo.pickUpNo">取餐号：{{ orderInfo.pickUpNo }}
			</view>
			<view v-show="orderInfo.remark" style="padding-top: 10rpx;">
				<text style="color: red;">退款说明</text>
				：{{orderInfo.remark}}
			</view>
		</view>
		<view class="person-box">
			<view class="list flex" v-for='(item,i) in drinkcar.orderDetailList' :key="i">
				<view class="imagebox">
					<image :src="item.pictureUrl"></image>
				</view>
				<view class="right_txt">
					<view class="title2">
						{{item.drinkObjectName}}
						<view class="monye">￥{{item.unitPrice}}
							<text class="c999">×{{item.amount}} </text>
						</view>
					</view>
					<view class="computed">
						{{item.drinkObjectDetail}}
						<view class="title c999"> ￥{{item.sumPrice}}</view>
					</view>
				</view>
			</view>
			<view class="left c33">
				合计：<text class="total">￥ {{total}} 元</text>
			</view>
		</view>

		<!-- 	<view class="fixed-btn">
			<view class="left">
				订单总额：<text class="total"> {{total}}元 </text>
			</view>
			<view class="right">
				<button class="btn" @click="handleConfirm" :class="{'btn-light':total > 0}">去支付
				</button>
			</view>
		</view> -->

		<loading ref="loading"></loading>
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
				drinkcar: ''
			}
		},
		onLoad(option) {

			this.$refs.loading.show();
			this.orderId = option.orderId;
			this.getOrderDetail(option.orderId);
		},
		methods: {

			getOrderDetail(orderId) {

				this.$http({
					url: `/fishery/order/get-drink-order-info`,
					method: "get",
					data: {
						orderId
					},
				}).then(res => {
					console.log(res, "=====11");
					this.orderInfo = res.data;
					this.drinkcar = res.data;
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
						return "已支付";
					case '2':
						return '支付中';
						return '锁定中';
					case '90':
						return '取消支付';
					case '91':
						return '超时未支付';
					case '92':
						return '已退款';

					default:
						return "未知~"
				}
			},
		},
		computed: {
			//合计
			total() {
				let total = 0;
				if (this.drinkcar.orderDetailList) {
					this.drinkcar.orderDetailList.forEach((e => {
						total += Number(e.unitPrice) * Number(e.amount)
					}));
					this.drinkcar.amount = total;
					return total == 0 ? 0 : total.toFixed(2);
				}
			},
		},
	}
</script>

<style lang="scss" scoped>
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

	.person-box {
		padding-top: 30rpx;
		margin: 10rpx 28rpx;
	}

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

	::v-deep .u-form-item__body.data-v-5e7216f1 {
		position: relative;
	}

	::v-deep textarea {
		text-align: right;
	}

	// ::v-deep .active.left,
	::v-deep .u-textarea__field.data-v-81cd9d32 {
		color: #303133;
		font-size: 31rpx;
	}

	.room-person-fill {
		padding-bottom: 145rpx;
	}

	.expressway {
		background: #F5F5F5;
		border-radius: 24px;
		color: #999;
		width: 102rpx;
		// width: 185rpx;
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

	.c33 {
		color: #999 !important;
		padding-top: 20rpx;
		text-align: right;
		border-top: 1px solid #EFEFEF;

		.total {
			color: #000;
		}
	}

	.left {
		align-items: center;
		text-align: right;

		image {
			width: 32rpx;
			height: 32rpx;
			margin-right: 10rpx;
		}

		.plac {
			font-size: 30rpx;
			font-weight: 400;
			color: #999999;
		}
	}

	.list {
		display: flex;
		font-size: 28rpx;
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

		.c999 {
			font-size: 25rpx;
		}

		.computed {
			font-size: 24rpx;
			font-weight: 400;
			color: #666666;
			line-height: 33rpx;
			padding: 3rpx 0;
		}

	}
</style>
