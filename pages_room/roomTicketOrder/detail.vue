<template>
	<view class="room-ticket-order-detail">
		<view class="order-box">
			<view class="one">
				<view class="left">
					<image src="@/static/images/new/home/kind1.png" mode=""></image>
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
			<view class="two" v-if="orderData.orderStatus == '92' || orderData.orderStatus == '93'">订房信息：共{{ orderData.oldQuantity }}间{{ orderData.days }}晚</view>
			<view class="two" v-else>订房信息：共{{ orderData.quantity }}间{{ orderData.days }}晚</view>
		</view>
		<view style="box-shadow: 0px 2px 15px 0px rgba(0,0,0,0.04);">
			<view class="member-box">
				<view class="title">出行信息</view>
				<view class="tabs-box" v-if="orderData.batchList.length > 1">
					<scroll-view scroll-x="true" style="height: 100%; white-space: nowrap;">
						<view class="tabs" :class="{'line': tabIndex == idx}" v-for="(item, idx) in tabsList" :key="idx" @click="handleTabs(idx)">{{ item.name }}</view>
					</scroll-view>
				</view>
				<view v-for="(i, index) in orderData.batchList" :key="index">
					<view v-if="tabIndex == index">
						<view class="wharf-box">
							<view class="date">
								<view class="time">
									<text>游玩日期</text>
									<text>{{ i.startDate }} ~ {{ i.endDate.slice(5, 10) }}</text>
								</view>
								<view class="edit" @click="editLeaveTime(i)" v-if="i.batchStatus == '1' && (orderData.orderStatus == '1' || orderData.orderStatus == '5')">
									<image src="@/static/images/new/edit-icon-f.png" mode=""></image>
									<text>离船时间调整</text>
								</view>
							</view>
							<view class="info">
								入住信息<text class="num">{{ i.adultNum }}成人{{ i.childNum }}儿童</text>
							</view>
							<view class="wharf">
								<view class="left">
									<view class="left-name">
										<text class="name">{{ i.startWharfName }}</text>
									</view>
									<view class="time">
										<text>登船</text>
										<text>{{ i.startTime }}</text>
									</view>
								</view>
								<image src="@/static/images/ship-icon.png" mode=""></image>
								<view class="left">
									<view class="left-name">
										<text class="name">{{ i.leaveWharfName }}</text>
									</view>
									<view class="time">
										<text>离船</text>
										<text>{{ i.leaveTime }}</text>
									</view>
								</view>
							</view>
						</view>
						<view class="menber-title-box">
							<view class="title">人员信息</view>
							<view class="edit" @click="editMember(i)" v-if="i.batchStatus == '1' && orderData.orderStatus == '1'">
								<image src="@/static/images/new/edit-icon-6.png" mode=""></image>
								<text>人员调整</text>
							</view>
						</view>
						<view class="list" :class="{ 'show-all': showAll }">
							<view class="item" v-for="(j, indx) in i.personList" :key="indx">
								<view class="left">
									<view>{{ j.name }}</view>
									<view>{{ j.phone }}</view>
								</view>
								<view class="right" v-if="showBarcode && j.personStatus == '1'" @click="handleShowImg(j.barcode)">
									<image :src="j.barcode" mode=""></image>
								</view>
							</view>
						</view>
						<view class="show-all-btn" v-if="i.personList.length > 2">
							<template v-if="!showAll">
								<text @click="handleShowAll">展开全部</text>
								<u-icon @click="handleShowAll" name="arrow-down" color="#003980" size="16"></u-icon>
							</template>
							<template v-else>
								<text @click="handleHiddenAll">收起</text>
								<u-icon @click="handleHiddenAll" name="arrow-up" color="#003980" size="16"></u-icon>
							</template>
						</view>
					</view>				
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
			<button class="btn" @click="handleReturnTicket" v-if="turnReturnTicket(orderData)">取消订单</button>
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
						<text class="num" v-if="orderData.orderStatus == '92' || orderData.orderStatus == '93'">￥{{ orderData.oldPayAmount }}</text>
						<text class="num" v-else>￥{{ turnMoney(orderData) }}</text>
					</view>
					<view class="ticket-list">
						<view v-for="(i, index) in orderData.roomList" :key="index">
							<view class="item" v-if="i.quantity">
								<text>{{ i.roomTicketName }}</text>
								<text>￥{{ i.price }} x {{ i.quantity }}间 x {{ orderData.days }}晚</text>
							</view>
							<view class="item" v-else-if="orderData.orderStatus == '92' || orderData.orderStatus == '93'">
								<text>{{ i.roomTicketName }}</text>
								<text>￥{{ i.price }} x {{ i.oldQuantity }}间 x {{ orderData.days }}晚</text>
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
				tabIndex: 0,
				tabsList: [],
				// 订单id
				orderId: "",
			}
		},
		
		onLoad(option) {
			this.orderId = option.orderId;
			this.$refs.loading.show();
			// this.getOrderDetail(option.orderId);
		},
		
		onShow() {
			this.getOrderDetail(this.orderId)
		},
		
		methods: {
			// 获取订单详情
			getOrderDetail(orderId) {
				this.$http({
					url: `/fishery/wechat/roomOrder/get-room-order-by-id/${orderId}`,
					method: "get",
				}).then((res) => {
					let listArr = [];
					[res.data.roomInfo].map((item) => {
						listArr.push(Object.assign({}, item, {maxQuantity: item.quantity, changeQty: 0}))
					});
					res.data.roomList = listArr;
					this.orderData = res.data;
					
					// 动态生成房间信息
					this.tabsList = [];
					let arrLength = this.orderData.batchList.length;
					for(let i = 0; i < arrLength; i++) {
						this.tabsList.push(
							{
								name: `房间${i+1}`,
							}
						)
					}
					
					// 向房间列表拼凑起止时间
					this.orderData.batchList.map((item) => {
						let key = "startDate";
						let value = this.orderData.startDate;
						let key1 = "endDate";
						let value1 = this.orderData.endDate;
						item[key] = value;
						item[key1] = value1;
					})
					
					// 过滤出未进行退改签人员
					// let batchList = this.orderData.batchList;
					// batchList.map((item) => {
					// 	item.personList = item.personList.filter(i => i.personStatus == '1')
					// });
					// this.orderData.batchList = batchList;
						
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
			
			// 切换房间
			handleTabs(index) {
				this.tabIndex = index;
			},
			
			// 退房
			handleReturnTicket() {
				uni.navigateTo({
					url: `/pages_room/roomTicketOrder/returnRoom?orderData=${encodeURIComponent(JSON.stringify(this.orderData))}`
				});
			},
			
			// 改签
			handleChangeTicket() {
				uni.navigateTo({
					url: `/pages_room/roomTicketOrder/changeRoom?orderData=${encodeURIComponent(JSON.stringify(this.orderData))}`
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
							case "6":
							case "7":
							case "90":
							case "91":
							case "92":
							case "93":
								return false;
							case "1":
								if (!data.changeId) {
									return true;
								} else {
									return false;
								}
						}
					}
				}
			},
			
			// 是否显示退房按钮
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
			
			// 转换金额详情
			turnMoney(data) {
				if (data.addPayAmount) {
					return `${data.payAmount}(原订单￥${(
						Number(data.payAmount) - Number(data.addPayAmount)
					).toFixed(2)},补差价￥${data.addPayAmount})`;
				} else {
					return `${data.payAmount}`;
				}
			},
			
			// 入住人员调整
			editMember(data) {
				uni.navigateTo({
					url: `/pages_room/roomTicketOrder/changeCheckInPerson?orderData=${encodeURIComponent(JSON.stringify(data))}`
				});
			},
			
			// 离船时间调整
			editLeaveTime(data) {
				let curData = {...data, steamshipId: this.orderData.steamshipId};
				uni.navigateTo({
					url: `/pages_room/roomTicketOrder/changeLeaveTime?orderData=${encodeURIComponent(JSON.stringify(curData))}`
				});
			},
		
			// 查看条形码
			handleShowImg(data) {
				uni.previewImage({
					urls: [data],
				});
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
		},
	}
</script>

<style lang="scss" scoped>
.room-ticket-order-detail {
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
	.member-box {
		padding: 0 24rpx;
		margin: 24rpx 0;
		.title {
			height: 88rpx;
			line-height: 88rpx;
			font-size: 32rpx;
			font-weight: bold;
			color: #000F1C;
			border-bottom: 1rpx solid #EEEEEE;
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
		.wharf-box {
			height: 240rpx;
			background: #003980;
			border-radius: 24rpx;
			padding: 24rpx;
			margin: 24rpx 0;
			font-family: PingFangSC-Medium, PingFang SC;
			border-radius: 10rpx 10rpx 0 0;
			.date {
				display: flex;
				justify-content: space-between;
				align-items: center;
				font-size: 24rpx;
				font-weight: 600;
				color: #FFFFFF;
				margin-bottom: 8rpx;
				text {
					font-size: 30rpx;
					font-weight: 400;
					color: #FFFFFF;
					margin-left: 12rpx;
				}
				.time {
					& text:nth-child(1) {
						width: 100rpx;
						font-size: 24rpx;
						font-weight: 600;
						margin-left: 0;
					}
					& text:nth-child(2) {
						font-size: 28rpx;
						font-weight: 400;
						margin-left: 12rpx;
					}
				}
				.edit {
					display: flex;
					align-items: center;
					image {
						width: 28rpx;
						height: 28rpx;
					}
					text {
						font-size: 22rpx;
						font-weight: 400;
						color: #FFFFFF;
					}
				}
			}
			.info {
				display: flex;
				align-items: center;
				font-size: 24rpx;
				font-weight: 600;
				color: #FFFFFF;
				margin-bottom: 8rpx;
				text {
					font-size: 30rpx;
					font-weight: 400;
					margin-left: 12rpx;
				}
				.num {
					font-size: 22rpx;
					font-weight: 400;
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
		.menber-title-box {
			height: 88rpx;
			display: flex;
			align-items: center;
			border-bottom: 1rpx solid #EEEEEE;
			.title {
				font-size: 32rpx;
				font-weight: bold;
				color: #000F1C;
			}
			.edit {
				margin-left: 24rpx;
				image {
					width: 22rpx;
					height: 22rpx;
					margin-right: 10rpx;
				}
				text {
					font-size: 22rpx;
					font-weight: 400;
					color: #000000;
				}
			}
		}
		.list {
			max-height: 282rpx;
			overflow: hidden;
			.item {
				display: flex;
				justify-content: space-between;
				height: 140rpx;
				padding: 26rpx 0;
				border-bottom: 1rpx solid #EEEEEE;
				&:last-child {
					border-bottom: none;
				}
				.left {
					display: flex;
					flex-direction: column;
					justify-content: center;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					& text:nth-child(1) {
						font-size: 30rpx;
						color: #000F1C;
						line-height: 30rpx;
						margin-right: 12rpx;
						margin-bottom: 14rpx;
					}
					& text:nth-child(2) {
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
				.num {
					font-size: 28rpx;
				}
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
