<template>
	<view class="change-room-select">
		<!-- <u-alert type = "warning" :show-icon="true" :description = "`请选择${orderData.quantity}个改签房间！`"></u-alert> -->
		<view class="ticket-list">
			<view class="title-box">
				<view class="title">改签房间选择</view>
				<view class="notice" @click="handleRule">
					<text>改签规则</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
			</view>
			<view class="room-list">
				<view class="item" v-for="(i, index) in newRoomList" :key="index">
					<view class="left" @click="handleRoomDetail(i)">
						<image :src="turnImg(i.imgPath)" mode="scaleToFill"></image>
					</view>
					<view class="right">
						<view class="top" @click="handleRoomDetail(i)">
							<text class="name">{{ i.roomTicketName }}</text>
							<u-icon name="arrow-right" color="#999999" size="16"></u-icon>
						</view>
						<view class="bottom">
							<view class="desc">{{ turnDesc(i) }}</view>
							<view class="btn-box">
								<view class="price"><text>￥</text>{{ i.price }}</view>
								<view class="btn"  @click="handleConfirm(i)">确定</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 改签规则 -->
		<u-popup :show="showNotice" :round="12" mode="bottom" :safeAreaInsetBottom="true" :closeOnClickOverlay="false">
			<view class="booking-notice-popup">
				<view class="title">
					改签规则
					<image src="@/static/images/close.png" @click="showNotice = false;"></image>
				</view>
				<view class="content">
					<view v-if="remindContent.length">
						<view class="uni-container" v-for="(item, index) in remindContent" :key="index" style="margin-bottom: 14rpx;;">
							<view class="ticket-name">{{ item.ticketName }}</view>
							<uni-table border stripe>
								<uni-tr>
									<uni-th align="center">离出行日期</uni-th>
									<uni-th align="center">执行</uni-th>
								</uni-tr>
								<uni-tr v-for="(i, idx) in item.ruleConfigs" :key="idx">
									<uni-td align="center">{{ i.ruleCondition }}{{ i.quantity }}天</uni-td>
									<uni-td align="center">{{ i.execContent == '0' ? '无限制' : '只能改签当天' }}</uni-td>
								</uni-tr>
							</uni-table>
						</view>
					</view>
					<view v-else>暂未设置改签规则</view>
				</view>
				<button v-if="remindContent.length" class="primary" @click="showNotice = false;">确认，已了解</button>
			</view>
		</u-popup>
		
		<!-- 房间详情 -->
		<room-detail ref="roomDetail"></room-detail>
		<loading ref="loading"></loading>
	</view>
</template>

<script>
	import roomDetail from "../roomTicketIndex/roomDetail.vue"
	export default {
		components: {
			roomDetail,
		},
		
		data() {
			return {
				steamshipId: uni.getStorageSync("steamshipId"),
				// 上一页面传来的数据
				orderData: {},
				// 现有房间种类列表
				newRoomList: [],
				// 总票价
				totalMoney: 0,
				showNotice: false,
				remindContent: [],
			}
		},
		
		onLoad(option) {
			this.$refs.loading.show();
			this.orderData = JSON.parse(decodeURIComponent(option.orderData))
			this.getRoomListByDate();
		},
		
		methods: {
			// 获取房间列表
			getRoomListByDate() {
				this.newRoomList = [];
				this.$http({
					url: "/fishery/wechat/roomTicket/select-room-ticket-list",
					method: "get",
					data: {
						steamshipId: this.steamshipId,
						startDate: this.orderData.roomOrder.startDate,
						endDate: this.orderData.roomOrder.endDate,
					},
				}).then((res) => {
					if (res.code == 200) {
						res.data.map((item) => {
							this.newRoomList.push(Object.assign({}, item, {quantity: 1}))
						})
						setTimeout(() => {
							this.$refs.loading.hide();
						})
					} else {
						this.$refs.loading.hide();
					}
				})
			},
			
			// 确认并下一步
			handleConfirm(data) {
				this.orderData = {...this.orderData, roomInfo: data};
				uni.navigateTo({
					url: `/pages_room/roomTicketOrder/orderFill?orderData=${encodeURIComponent(JSON.stringify(this.orderData))}`
				});
			},
			
			// 房间详情
			handleRoomDetail(data) {
				this.$refs.roomDetail.init(data);
			},
			
			// 转换图片
			turnImg(data) {
				return data.split(",")[0];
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
			
			// 改签规则
			handleRule() {
				this.$http({
					url: `/fishery/wechat/order/get-order-rule-by-id/${this.orderData.roomOrderChange.orderId}/1`,
					method: "get",
				}).then((res) => {
					this.remindContent = res.data;
					this.showNotice = true;
				})
			},
		},
	}
</script>

<style lang="scss" scoped>
.change-room-select {
	padding: 30rpx;
	.ticket-list {
		background: #ffffff;
		border-radius: 10rpx;
		padding: 0 20rpx 1rpx;
		margin-bottom: 24rpx;
		.title-box {
			height: 88rpx;
			display: flex;
			align-items: center;
			justify-content: space-between;
			font-family: PingFangSC-Medium, PingFang SC;
			.title {
				font-size: 32rpx;
				font-weight: bold;
				color: #000F1C;
			}
			.notice {
				display: flex;
				align-items: center;
				font-size: 28rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #000000;
				image {
					width: 28rpx;
					height: 28rpx;
					margin-left: 10rpx;
				}
			}
		}
		.room-list {
			.item {
				display: flex;
				min-height: 210rpx;
				padding: 24rpx 0;
				border-bottom: 1rpx solid #EEEEEE;
				&:last-child {
					border-bottom: none;
				}
				.left {
					width: 220rpx;
					height: 160rpx;
					margin-right: 24rpx;
					image {
						width: 100%;
						height: 100%;
						border-radius: 16rpx;
					}
				}
				.right {
					width: calc(100% - 244rpx);
					display: flex;
					flex-direction: column;
					justify-content: space-around;
					.top {
						display: flex;
						.name {
							font-size: 30rpx;
							font-weight: bold;
							color: #333333;
						}
					}
					.bottom {
						margin-top: 8rpx;
						.desc {
							font-size: 22rpx;
							font-family: PingFangSC-Regular, PingFang SC;
							font-weight: 400;
							color: #666666;
							line-height: 30rpx;
							overflow: hidden;
							text-overflow: ellipsis;
							display: -webkit-box;
							-webkit-line-clamp: 3;
							-webkit-box-orient: vertical;
						}
						.btn-box {
							display: flex;
							justify-content: flex-end;
							margin-top: 8rpx;
							.price {
								font-size: 34rpx;
								font-weight: bold;
								color: #CFA972;
								font-family: DINAlternate-Bold, DINAlternate;
								margin-right: 12rpx;
								text {
									font-size: 24rpx;
								}
							}
							.btn {
								width: 94rpx;
								height: 48rpx;
								font-size: 26rpx;
								font-family: PingFangSC-Regular, PingFang SC;
								font-weight: 400;
								color: #FFFFFF;
								line-height: 48rpx;
								text-align: center;
								background: #003980;
								border-radius: 100rpx;
								margin: 0;
							}
						}
					}
				}
			}
		}
	}
	.btn {
		width: 690rpx;
		height: 92rpx;
		font-size: 36rpx;
		font-family: PingFangSC-Medium, PingFang SC;
		font-weight: 600;
		color: #FFFFFF;
		line-height: 92rpx;
		background: #003980;
		border-radius: 46rpx;
		margin-top: 60rpx;
		margin-bottom: 60rpx;
	}
	::v-deep.u-alert--warning--light {
		border-radius: 10rpx;
		margin-bottom: 20rpx;
		.u-alert__text--warning--light {
			font-size: 24rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #666666;
		}
	}
	::v-deep .booking-notice-popup {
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
			border-bottom: 1rpx solid #EEEEEE;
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
			max-height: 1000rpx;
			overflow: auto;
			padding: 34rpx;
			margin-bottom: 34rpx;
			.ticket-name {
				font-size: 30rpx;
				margin-bottom: 6rpx;
			}
		}
	}
}
</style>
