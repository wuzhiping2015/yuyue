<template>
	<view class="room-wait-pay">
		<view class="order-num">
			<image class="left" src="@/static/images/new/time-icon.png"></image>
			<view class="right">
				<view>订单号：{{ orderInfo.orderNo }}</view>
				<view>请在{{ orderInfo.endPayDate ? orderInfo.endPayDate.slice(11, 16) : '' }}分之前完成支付！</view>
			</view>
		</view>
		<view class="check-in">
			<view class="room-name">
				<text>{{ orderInfo.roomInfo.roomTicketName }}</text>
			</view>
			<view class="date-box">
				<view class="date">{{ orderInfo.startDate }} ~ {{ orderInfo.endDate }} 共{{ orderInfo.days }}晚</view>
				<view class="desc">{{ orderInfo.roomInfo ? turnDesc(orderInfo.roomInfo) : "" }}</view>
				<view class="price-box">
					<text>单价</text>
					<text>￥{{ orderInfo.roomInfo.price }}</text>
				</view>
				<view class="room-box">
					<text>房间数量</text>
					<text>{{ orderInfo.quantity }}间</text>
				</view>
			</view>
			<view class="total-money">
				<text>小计:</text>
				<text>￥{{ orderInfo.amount }}</text>
			</view>
		</view>
		<view class="ticket-info">
			<view class="title">船票</view>
			<view class="info-item">
				<view class="label label-text">目的地</view>
				<view class="value value-text">{{ steamshipName }}</view>
			</view>
			<view class="ticket-box">
				<view class="tabs-box" v-if="orderInfo.batchList.length > 1">
					<scroll-view scroll-x="true" style="height: 100%; white-space: nowrap;">
						<view class="tabs" :class="{'line': tabIndex == idx}" v-for="(item, idx) in tabsList" :key="idx" @click="handleTabs(idx)">{{ item.name }}</view>
					</scroll-view>
				</view>
				<view v-for="(i, index) in orderInfo.batchList" :key="index">
					<view v-if="tabIndex == index">
						<view class="pople-box">
							<view class="left">入住人数</view>
							<view class="right">成人{{ i.adultNum }}，儿童{{ i.childNum }}</view>
						</view>
						<view class="pople-box">
							<view class="left">出发码头</view>
							<view class="right">{{ i.startWharfName }}</view>
						</view>
						<view class="pople-box">
							<view class="left">出发时间</view>
							<view class="right">{{ orderInfo.startDate }} {{ i.startTime }}</view>
						</view>
						<view class="pople-box">
							<view class="left">离船码头</view>
							<view class="right">{{ i.leaveWharfName }}</view>
						</view>
						<view class="pople-box">
							<view class="left">离船时间</view>
							<view class="right">{{ orderInfo.endDate }} {{ i.leaveTime }}</view>
						</view>
					</view>
					<view v-for="(j, indx) in i.personList" :key="indx">
						<view class="member-box" v-if="tabIndex == index">
							<text>出行人：{{ j.name }}</text>
							<text>{{ j.idNum }}</text>
						</view>
					</view>
				</view>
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
				tabIndex: 0,
				tabsList: [],
				// 从缓存获取目的地名称
				steamshipName: uni.getStorageSync("steamshipName"),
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
					url: `/fishery/wechat/roomOrder/get-room-order-by-id/${orderId}`,
					method: "get",
				}).then((res) => {
					this.orderInfo = res.data;
					// 动态生成房间信息
					let arrLength = this.orderInfo.batchList.length;
					for(let i = 0; i < arrLength; i++) {
						this.tabsList.push(
							{
								name: `房间${i+1}`,
							}
						)
					}
					setTimeout(() => {
						this.$refs.loading.hide();
					}, 300);
				})
			},
			
			// 转换信息描述
			turnDesc(data) {
				let desc = [];
				let numDesc = "";
				desc =
					(data.buildInfos && data.baseInfos) ? [data.buildInfos,data.baseInfos] : 
						(data.buildInfos && !data.baseInfos) ? [data.buildInfos] : 
							(!data.buildInfos && data.baseInfos) ? [data.baseInfos] : [];
				numDesc = `可住${data.perNum}人(最多住${data.adultNum}大)`
				return `${desc.join("，")}${desc.length ? "," : ""}${numDesc}`;
			},
			
			// 切换房间
			handleTabs(index) {
				this.tabIndex = index;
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
		}
	}
</script>

<style lang="scss" scoped>
.room-wait-pay {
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
	.check-in {
		background: #FFFFFF;
		border-radius: 10rpx;
		padding: 0 24rpx;
		margin-bottom: 24rpx;
		.room-name {
			height: 88rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 30rpx;
			border-bottom: 1rpx solid #EEEEEE;
			& text:nth-child(1) {
				font-weight: bold;
				color: #000F1C;
			}
		}
		.date-box {
			min-height: 275rpx;
			padding: 24rpx 0;
			border-bottom: 1rpx solid #EEEEEE;
			font-weight: 400;
			font-family: PingFangSC-Regular, PingFang SC;
			.date {
				height: 40rpx;
				font-size: 28rpx;
				color: #191919;
				line-height: 40rpx;
			}
			.desc {
				margin-top: 12rpx;
				margin-bottom: 24rpx;
				font-size: 24rpx;
				color: #999999;
				line-height: 30rpx;
				overflow: hidden;
				text-overflow: ellipsis;
				display: -webkit-box;
				-webkit-line-clamp: 2;
				-webkit-box-orient: vertical;
			}
			.price-box {
				display: flex;
				justify-content: space-between;
				margin-bottom: 28rpx;
				& text:nth-child(1) {
					font-size: 28rpx;
					color: #666666;
				}
				& text:nth-child(2) {
					font-size: 28rpx;
					color: #333333;
				}
			}
			.room-box {
				display: flex;
				justify-content: space-between;
				font-size: 28rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				& text:nth-child(1) {
					color: #666666;
				}
				& text:nth-child(2) {
					color: #333333;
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
				font-size: 30rpx;
				color: #333333;
			}
			& text:nth-child(2) {
				font-weight: bold;
			}
		}
	}
	.ticket-info {
		background: #FFFFFF;
		border-radius: 10rpx;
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
			border-bottom: 1rpx solid #EEEEEE;
			margin-bottom: 24rpx;
			.label {
				font-size: 30rpx;
				font-weight: 400;
				color: #666666;
			}
			.label-text {
				width: 150rpx;
			}
			.value {
				font-size: 30rpx;
				font-weight: 400;
				color: #333333;
			}
			.value-text {
				width: calc(100% - 150-rpx);
				text-align: end;
			}
			&:first-child {
				margin-top: 18rpx;
			}
			&:last-child {
				border: none;
			}
		}
		.ticket-box {
			border-radius: 10rpx;
			background: #F5F5F5;
			padding: 1rpx 26rpx 0;
			margin-bottom: 10rpx;
			.pople-box {
				height: 88rpx;
				display: flex;
				justify-content: space-between;
				align-items: center;
				border-bottom: 1rpx solid #EEEEEE;
				// &:last-child {
				// 	border: none;
				// }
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
				background: #f6f6f6;
				margin-top: 24rpx;
				border-radius: 10rpx;
				padding: 0 14rpx;
				.tabs {
					display: inline-block;
					width: 130rpx;
					text-align: center;
					font-size: 30rpx;
					font-weight: 400;
					color: #003980;
					position: relative;
					line-height: 60rpx;
					&.line::after{
						position: absolute;
						left: 15rpx;
						bottom: 0rpx;
						content: '';
						width: 95rpx;
						height: 4rpx;
						background: #003980;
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
		// border-top: 2rpx solid #D4DEE7;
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
		border-radius: 10rpx;
		margin-bottom: 170rpx;
		font-family: PingFangSC-Medium, PingFang SC;
		font-weight: 400;
		.title {
			height: 88rpx;
			font-size: 32rpx;
			font-weight: bold;
			color: #000F1C;
			line-height: 88rpx;
			border-bottom: 1rpx solid #EEEEEE;
		}
		.contact {
			min-height: 90rpx;
			max-height: auto;
			display: flex;
			justify-content: space-between;
			align-items: center;
			border-bottom: 1rpx solid #EEEEEE;
			font-size: 30rpx;
			& text:nth-child(1) {
				color: #666666;
			}
			& text:nth-child(2) {
				width: 400rpx;
				text-align: end;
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
