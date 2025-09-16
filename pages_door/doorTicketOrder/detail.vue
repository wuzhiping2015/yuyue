<template>
	<view class="door-ticket-detail-order">
		<view class="order-box">
			<view class="one">
				<view class="left">
					<image src="@/static/images/new/home/kind.png" mode=""></image>
					<text>{{ turnStatus(orderData.orderStatus) }}</text>
				</view>
				<view class="right"  @click="handlePrice">
					<text v-if="orderData.orderStatus == '92' || orderData.orderStatus == '93'">￥{{ orderData.oldPayAmount }}</text>
					<text v-else>￥{{ orderData.payAmount }}</text>
					<image src="@/static/images/new/notic-icon-down.png"></image>
				</view>
			</view>
			<view class="two">订单号：{{ orderData.orderNo }}</view>
			<view class="two">购票日期：{{ orderData.orderDate ? orderData.orderDate.slice(0, 10) : '' }}</view>
		</view>
		<view style="box-shadow: 0px 2px 15px 0px rgba(0,0,0,0.04);">
			<view class="wharf-box">
				<view class="date">
					<view class="left">
						<text class="name">游玩日期</text>
						<text class="time">{{ orderData.playDate ? orderData.playDate.slice(0, 10) : '' }}</text>
					</view>
					<view class="right" @click="editLeaveTime()" v-if="orderData.orderStatus == '1' || orderData.orderStatus == '5'">
						<image src="@/static/images/new/edit-icon-f.png" mode=""></image>
						<text>离船时间调整</text>
					</view>
				</view>
				<view class="wharf">
					<view class="left">
						<view class="left-name">
							<text class="name">{{ orderData.startWharfName }}</text>
						</view>
						<view class="time">
							<text>登船</text>
							<text>{{ orderData.startTime }}</text>
						</view>
					</view>
					<image src="@/static/images/ship-icon.png" mode=""></image>
					<view class="left">
						<view class="left-name">
							<text class="name">{{ orderData.leaveWharfName }}</text>
						</view>
						<view class="time">
							<text>离船</text>
							<text>{{ orderData.leaveTime }}</text>
						</view>
					</view>
				</view>
			</view>
			<view class="member-box" v-if="orderData.personList.length">
				<view class="title">人员信息</view>
				<view class="list" :class="{ 'show-all': showAll }">
					<view class="item" v-for="(i, index) in orderData.personList" :key="index">
						<view class="left">
							<view>{{ i.name }}</view>
							<view>{{ i.phone }}</view>
						</view>
						<view class="right" v-if="showBarcode" @click="handleShowImg(i.barcode)">
							<image :src="i.barcode" mode=""></image>
						</view>
					</view>
				</view>
				<view class="show-all-btn" v-if="orderData.personList.length > 2">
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
					<text>{{ orderData.contacts }}</text>
					<text>{{ orderData.phone }}</text>
				</view>
				<!-- <view class="contact">
					<text>备注</text>
					<text>{{ orderData.remark ? orderData.remark : '无' }}</text>
				</view> -->
			</view>
		</view>
		<view class="btn-box">
			<button class="btn" @click="handleReturnTicket" v-if="turnReturnTicket(orderData)">退票</button>
			<button class="btn" @click="handleChangeTicket" v-if="turnChangeTicket(orderData)">改签</button>
		</view>
		
		<!-- 价格详情弹窗 -->
		<u-popup :show="showPrice" :round="12" mode="bottom" @close="showPrice = false">
			<view class="notice-popup">
				<view class="title">
					价格详情
					<image src="@/static/images/close.png" @click="showPrice = false"></image>
				</view>
				<view class="content">
					<view class="total">
						<text>订单总额</text>
						<text v-if="orderData.orderStatus == '92' || orderData.orderStatus == '93'">￥{{ orderData.oldPayAmount }}</text>
						<text v-else>￥{{ orderData.payAmount }}</text>
					</view>
					<view class="ticket-list">
						<view v-for="(i, index) in orderData.ticketList" :key="index">
							<view class="item" v-if="i.quantity">
								<text>{{ i.ticketName }}</text>
								<text>￥{{ i.price }} x {{ i.quantity }}</text>
							</view>
							<view class="item" v-else-if="orderData.orderStatus == '92' || orderData.orderStatus == '93'">
								<text>{{ i.ticketName }}</text>
								<text>￥{{ i.price }} x {{ i.oldQuantity }}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</u-popup>
		<loading ref="loading"></loading>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showAll: false,
				showPrice: false,
				showBarcode: true,
				orderData: {},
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
					let listArr = [];
					res.data.ticketList.map((item) => {
						listArr.push(Object.assign({}, item, {maxQuantity: item.quantity, changeQty: 0}))
					});
					res.data.ticketList = listArr;
					this.orderData = res.data;
					// 过滤出未进行退改签人员
					this.orderData.personList = this.orderData.personList.filter(item => item.personStatus == '1')
					// 控制条形码显示
					switch (this.orderData.orderStatus) {
						case '0':
						case '2':
						case '6':
						case '7':
						case '90':
						case '91':
							this.showBarcode = false;
							break;
					}
					setTimeout(() => {
						this.$refs.loading.hide();
					}, 300);
				})
			},
			
			// 离船时间调整
			editLeaveTime() {
				uni.navigateTo({
					url: `/pages_door/doorTicketOrder/changeLeaveTime?orderData=${encodeURIComponent(JSON.stringify(this.orderData))}`
				});
			},
			
			// 退票
			handleReturnTicket() {
				uni.navigateTo({
					url: `/pages_door/doorTicketOrder/returnTicket?orderData=${encodeURIComponent(JSON.stringify(this.orderData))}`
				});
			},
			
			// 改签
			handleChangeTicket() {
				uni.navigateTo({
					url: `/pages_door/doorTicketOrder/changeTicket?orderData=${encodeURIComponent(JSON.stringify(this.orderData))}`
				});
			},
			
			// 离船时间调整
			handleChangeTime() {
				console.log("点击了离船时间调整")
			},
			
			// 查看条形码
			handleShowImg(data) {
				uni.previewImage({
					urls: [data],
				});
			},
			
			// 转换状态
			turnStatus(type) {
				switch(type) {
					case '0':
						return "待支付";
					case '1':
						return "待使用";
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
			
			// 是否显示改签按钮
			turnChangeTicket(data) {
				if (data.changeStatus != '0') {
					return false;
				} else {
					if (
						data.freeChange == "1" &&
						(data.orderStatus == "1" || data.orderStatus == "6")
					) {
						return true;
					} else {
						switch (data.orderStatus) {
							case "0":
							case "2":
							case "3":
							case "5":
							case "7":
							case "90":
							case "91":
							case "92":
							case "93":
								return false;
							case "1":
								// changeId为空：表示未进行改签过的原订单
								if (!data.changeId) {
									return true;
								} else {
									return false;
								}
							case "6":
								// changeId为空：表示未进行改签过的原订单
								if (!data.changeId) {
									// 已过期订单只能改签当天
									if (this.isToday(data.playDate)) {
										return true;
									}
								} else {
									return false;
								}
						}
					}
				}
			},
			
			// 是否显示退票按钮
			turnReturnTicket(data) {
				if (data.changeStatus != '0') {
					return false;
				} else {
					if (
						data.freeChange == "1" &&
						(data.orderStatus == "1" || data.orderStatus == "6")
					) {
						return true;
					} else {
						switch (data.orderStatus) {
							case "0":
							case "2":
							case "3":
							case "5":
							case "6":
							case "7":
							case "90":
							case "91":
							case "92":
							case "93":
								return false;
							case "1":
								return true;
						}
					}
				}
			},
			
			// 是否显示离船时间调整按钮
			turnChangeTime(data) {
				switch (data.orderStatus) {
					case "0":
					case "2":
					case "3":
					case "6":
					case "7":
					case "90":
					case "91":
					case "92":
					case "93":
						return false;
					case "1":
					case "5":
						return true;
				}
			},
			
			// 判断是否是当前时间
			isToday(time) {
				if (new Date(time).toDateString() === new Date().toDateString()) {
					return true;
				} else {
					return false;
				}
			},
			
			// 打开价格详情
			handlePrice() {
				this.showPrice = true;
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
.door-ticket-detail-order {
	border-top: 1rpx solid #eeeeee;
	background: #ffffff;
	padding: 24rpx 30rpx;
	.order-box {
		height: 190rpx;
		display: flex;
		flex-direction: column;
		.one {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: 400;
			line-height: 50rpx;
			margin-bottom: 20rpx;
			.left {
				display: flex;
				align-items: center;
				font-size: 30rpx;
				font-weight: bold;
				color: #000F1C;
				image {
					width: 36rpx;
					height: 36rpx;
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
			margin-bottom: 16rpx;
		}
	}
	.wharf-box {
		height: 230rpx;
		background: #003980;
		border-radius: 24rpx;
		padding: 24rpx;
		margin-bottom: 24rpx;
		font-family: PingFangSC-Medium, PingFang SC;
		border-radius: 10rpx 10rpx 0 0;
		.date {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 24rpx;
			.left {
				color: #FFFFFF;
				.name {
					font-size: 24rpx;
					font-weight: 600;
				}
				.time {
					font-size: 28rpx;
					font-weight: 400;
					margin-left: 12rpx;
				}
			}
			.right {
				display: flex;
				align-items: center;
				image {
					width: 28rpx;
					height: 28rpx;
					margin-right: 8rpx;
				}
				text {
					font-size: 22rpx;
					font-weight: 400;
					color: #FFFFFF;
				}
			}
		}
		.wharf {
			display: flex;
			justify-content: space-between;
			image {
				width: 58rpx;
				height: 50rpx;
			}
			.left {
				width: calc(50% - 50rpx);
				display: flex;
				flex-direction: column;
				align-items: center;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: 400;
				.left-name {
					width: 100%;
					overflow: hidden;
					.name {
						white-space: nowrap;
						animation: 5s loop linear infinite normal;
						display: inline-block;
						font-size: 32rpx;
						font-weight: bold;
						color: #FFFFFF;
						line-height: 44rpx;
					}
					@keyframes loop {
					  0% {
					    transform: translateX(75rpx);
					  }
					  100% {
					    transform: translateX(-100%);
					  }
					}
				}
				.name {
					font-size: 32rpx;
					font-weight: bold;
					color: #FFFFFF;
					line-height: 44rpx;
				}
				.time {
					display: flex;
					align-items: center;
					margin-top: 16rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					& text:nth-child(1) {
						font-size: 22rpx;
						color: #FFFFFF;
						line-height: 28rpx;
						background: #0E468D;
						padding: 8rpx 16rpx;
						border-radius: 10rpx;
						margin-right: 12rpx;
					}
					& text:nth-child(2) {
						font-size: 30rpx;
						color: #FFFFFF;
						line-height: 40rpx;
					}
				}
			}
		}
	}
	.member-box {
		background: #FFFFFF;
		padding: 0 24rpx;
		border-radius: 24rpx;
		margin-bottom: 24rpx;
		.title {
			height: 88rpx;
			line-height: 88rpx;
			font-size: 32rpx;
			font-weight: bold;
			color: #000F1C;
			border-bottom: 1px solid #EEEEEE;
		}
		.list {
			max-height: 282rpx;
			overflow: hidden;
			.item {
				display: flex;
				justify-content: space-between;
				height: 140rpx;
				padding: 26rpx 0;
				border-bottom: 1px solid #EEEEEE;
				&:last-child {
					border-bottom: none;
				}
				.left {
					display: flex;
					flex-direction: column;
					justify-content: center;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					& view:nth-child(1) {
						font-size: 30rpx;
						color: #000F1C;
						line-height: 30rpx;
						margin-right: 12rpx;
						margin-bottom: 14rpx;
					}
					& view:nth-child(2) {
						font-size: 24rpx;
						color: #999999;
						line-height: 30rpx;
					}
				}
				.right {
					width: 236rpx;
					height: 90rpx;
					border-radius: 4rpx;
					border: 1px solid #D4DEE7;
					image {
						width: 100%;
						height: 100%;
					}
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
		border-radius: 24rpx;
		margin-bottom: 24rpx;
		.title {
			height: 88rpx;
			font-size: 32rpx;
			font-family: PingFangSC-Medium, PingFang SC;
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
			font-weight: 400;
			font-family: PingFangSC-Regular, PingFang SC;
			& text:nth-child(1) {
				font-size: 30rpx;
				color: #666666;
			}
			& text:nth-child(2) {
				width: 400rpx;
				text-align: end;
				font-size: 30rpx;
				color: #999999;
			}
			&:last-child {
				border: none;
			}
		}
	}
	.btn-box {
		display: flex;
		margin-top: 90rpx;
		margin-bottom: 40rpx;
		.btn {
			width: 330rpx;
			height: 92rpx;
			font-size: 32rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			line-height: 92rpx;
			color: #003980;
			background: #FFFFFF;
			border: 1rpx solid #003980;
			border-radius: 46rpx;
		}
	}
	::v-deep .notice-popup {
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
			border-bottom: 1rpx solid #E5E5E5;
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
			padding: 24rpx 34rpx;
			.total {
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 34rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #333333;
				line-height: 60rpx;
			}
			.ticket-list {
				margin-top: 20rpx;
				.item{
					display: flex;
					justify-content: space-between;
					align-items: center;
					font-size: 32rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #666666;
					line-height: 50rpx;
				}
			}
		}
	}
}
</style>
