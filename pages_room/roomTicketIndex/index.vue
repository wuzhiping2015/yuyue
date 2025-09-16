<template>
	<view class="room-ticket-index">
		<view class="bg">
			<image src="@/static/images/new/ticket-room-bg.png" />
		</view>
		<view class="data-title-box">
			<view class="title-box">
				<view class="title">宏东号订房</view>
				<view class="notice" @click="handleNotice">
					<text>预定须知</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
			</view>
			<view class="time-box">
				<view class="time" @click="showDate = true">
					<view class="top">{{ startDate }}</view>
					<view class="bottom">入住</view>
				</view>
				<view class="line">
					<image src="@/static/images/new/time-line.png" />
				</view>
				<view class="time" @click="showDate = true">
					<view class="top">{{ endDate }}</view>
					<view class="bottom">退房</view>
				</view>
				<view class="day">{{ dateRange.length-1 }}晚</view>
			</view>
		</view>
		<view class="room-box">
			<view class="room-list">
				<view v-if="!roomList.length" class="empty">暂无数据~</view>
				<view v-else class="item" v-for="(i, index) in roomList" :key="index">
					<view class="left" @click="handleRoomDetail(i)">
						<image :src="turnImg(i.imgPath)" mode="scaleToFill"></image>
					</view>
					<view class="right">
						<view class="top" @click="handleRoomDetail(i)">
							<text class="name">{{ i.roomTicketName }}</text>
							<image src="@/static/images/new/right-icon.png" />
						</view>
						<view class="bottom">
							<view class="desc">{{ turnDesc(i) }}</view>
							<view class="btn-box">
								<view class="price"><text>￥</text>{{ i.price }}</view>
								<view class="btn"  @click="handleReserve(i)">预定</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 房间详情 -->
		<room-detail ref="roomDetail"></room-detail>
		<!-- 入住、退房时间弹窗 -->
		<u-calendar :show="showDate" mode="range" startText="入住" endText="退房" color="#00387f" :monthNum="12" @confirm="confirmDate" @close="showDate = false" round="12"></u-calendar>
		<!-- 预定须知 -->
		<u-popup :show="showNotice" :round="12" mode="bottom" :closeOnClickOverlay="false">
			<view class="room-booking-notice-popup">
				<view class="title">
					预定须知
					<image src="@/static/images/close.png" @click="showNotice = false"></image>
				</view>
				<view class="content">
					<view v-if="remindContent">
						<!-- <view class="til">须知：</view> -->
						<view class="box">
							<rich-text :nodes="remindContent"></rich-text>
						</view>
					</view>
					<view v-else>暂未设置预定须知</view>
				</view>
				<button v-if="remindContent" class="primary" @click="showNotice = false">确认，已了解</button>
			</view>
		</u-popup>
	</view>
</template>

<script>
	import roomDetail from "./roomDetail.vue"
	export default {
		components: {
			roomDetail,
		},
		
		data() {
			return {
				steamshipId: uni.getStorageSync("steamshipId"),
				dateRange: [],
				showDate: false,
				// 入住时间
				startDate: "",
				// 退房时间
				endDate: "",
				showNotice: false,
				// 房间列表
				roomList: [],
				// 合计
				// totalMoney: 0,
				// 预定须知内容
				remindContent: "",
			}
		},
		
		onLoad() {
			this.getDayTime();
		},
		
		methods: {
			// 计算当天及明天日期
			getDayTime() {
				let today = new Date();
				today.setTime(today.getTime());
				let todayTime = today.getFullYear()+"-" + (today.getMonth()+1) + "-" + today.getDate();
				let tomorrow = new Date();
				tomorrow.setTime(tomorrow.getTime()+24*60*60*1000);
				let tomorrowTime = tomorrow.getFullYear()+"-" + (tomorrow.getMonth()+1) + "-" + tomorrow.getDate();
				this.dateRange = [todayTime, tomorrowTime];
				this.startDate = todayTime;
				this.endDate = tomorrowTime;
				this.getRoomList(this.startDate, this.endDate);
			},
			
			// 入住、退房时间确定
			confirmDate(e) {
				this.dateRange = e;
				this.startDate = e[0];
				this.endDate = e[e.length-1];
				// this.totalMoney = 0;
				this.roomList = [];
				this.getRoomList(this.startDate, this.endDate)
				this.showDate = false;
			},
			
			// 获取房间列表
			async getRoomList(startDate, endDate) {
				try {
					const { getRoomList } = await import("@/static/js/roomMockData.js");
					const res = await getRoomList({
						steamshipId: this.steamshipId,
						startDate: startDate,
						endDate: endDate,
					});
					if (res.code === 200 && res.data) {
						this.roomList = [];
						res.data.map((item) => {
							this.roomList.push(Object.assign({}, item, {quantity: 1}))
						});
					}
				} catch (error) {
					console.error("获取房间列表失败:", error);
					this.$showToast("获取房间列表失败");
				}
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
			
			// 房间详情
			handleRoomDetail(data) {
				this.$refs.roomDetail.init(data);
			},
			
			// 预定
			handleReserve(data) {
				let roomData = {
					dateRange: this.dateRange,
					startDate: this.startDate,
					endDate: this.endDate,
					roomInfo: data,
				}
				uni.navigateTo({
					url: '/pages_room/roomTicketIndex/orderFill?roomData=' + encodeURIComponent(JSON.stringify(roomData))
				})
			},
			
			// 预定须知
			async handleNotice() {
				try {
					const { getRoomBookingNotice } = await import("@/static/js/roomMockData.js");
					const res = await getRoomBookingNotice(this.steamshipId, 1);
					if (res.code === 200 && res.data) {
						this.remindContent = res.data.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
					}
					this.showNotice = true;
				} catch (error) {
					console.error("获取预定须知失败:", error);
					this.$showToast("获取预定须知失败");
					this.showNotice = true;
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
.room-ticket-index {
	.bg {
		width: 100%;
		height: 423rpx;
		image {
			width: 100%;
			height: 100%;
		}
	}
	.data-title-box {
		width: 690rpx;
		height: 260rpx;
		background: #FFFFFF;
		box-shadow: 0 2rpx 15rpx 0 rgba(0,0,0,0.04);
		border-radius: 10rpx;
		margin: -70rpx 30rpx 50rpx 30rpx;
		position: relative;
		padding: 0 32rpx;
		.title-box {
			height: 96rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			border-bottom: 1px solid #EEEEEE;
			.title {
				font-size: 30rpx;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: bold;
				color: #000F1C;
			}
			.notice {
				display: flex;
				align-items: center;
				font-size: 28rpx;
				font-weight: 400;
				color: #010101;
				image {
					width: 28rpx;
					height: 28rpx;
					margin-left: 10rpx;
				}
			}
		}
		.time-box {
			height: calc(100% - 96rpx);
			display: flex;
			justify-content: space-around;
			align-items: center;
			.time {
				display: flex;
				flex-direction: column;
				align-items: center;
				.top {
					font-size: 30rpx;
					font-family: PingFangSC-Medium, PingFang SC;
					font-weight: bold;
					color: #000F1C;
					line-height: 42rpx;
				}
				.bottom {
					font-size: 24rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #666666;
					line-height: 30rpx;
					margin-top: 8rpx;
				}
			}
			.line {
				width: 34rpx;
				display: flex;
				align-items: center;
				image {
					width: 100%;
					height: 4rpx;
				}
			}
			.day {
				min-width: 68rpx;
				background: #F3F4F6;
				border-radius: 17rpx;
				font-size: 24rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #666666;
				text-align: center;
				padding: 4rpx 14rpx;
			}
		}
	}
	
	.room-box {
		height: calc(100vh - 680rpx);
		overflow: auto;
		background: #FFFFFF;
		padding: 0 30rpx;
		// margin-bottom: 30rpx;
		.room-list {
			.empty {
				margin: 24rpx 0;
				color: #999999;
				font-size: 26rpx;
			}
			.item {
				display: flex;
				min-height: 210rpx;
				padding: 24rpx 0;
				border-bottom: 1px solid #EEEEEE;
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
						align-items: center;
						image {
							width: 10rpx;
							height: 18rpx;
							margin-left: 12rpx;
						}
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
								background: #00387f;
								border-radius: 100rpx;
							}
						}
					}
				}
			}
		}
	}
	.fixed-notice {
		position: fixed;
		bottom: 134rpx;
		left: 0;
		width: 750rpx;
		height: 118rpx;
		padding: 28rpx  34rpx;
		background: #FFFFFF;
		.title-box {
			display: flex;
			justify-content: space-between;
			align-items: center;
			.title {
				display: flex;
				align-items: center;
				font-size: 24rpx;
				font-weight: 400;
				color: #333333;
				image {
					width: 28rpx;
					height: 28rpx;
					margin-right: 12rpx;
				}
			}
			image {
				width: 26rpx;
				height: 26rpx;
			}
		}
		.text {
			height: 48rpx;
			line-height: 48rpx;
			padding-left: 40rpx;
			font-size: 22rpx;
			font-weight: 400;
			color: #999999;
		}
	}
	.hidden-notice {
		display: none;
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
				font-size: 36rpx;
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
			.btn {
				color: #FFFFFF;
				height: 74rpx;
				line-height: 74rpx;
				border-radius: 38rpx;
				background: #456686;
				opacity: 0.3;
			}
			.btn-light {
				opacity: 1;
			}
		}
	}
	::v-deep .room-booking-notice-popup {
		min-height: 500rpx;
		.title {
			height: 90rpx;
			line-height: 90rpx;
			text-align: center;
			position: relative;
			font-size: 36rpx;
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
			max-height: 1000rpx;
			overflow: auto;
			padding: 34rpx;
			margin-bottom: 34rpx;
			.til {
				font-size: 28rpx;
				font-weight: bold;
				color: #333333;
			}
			.box {
				font-size: 24rpx;
				font-weight: 400;
				color: #333333;
				line-height: 30rpx;
				margin-top: 15rpx;
				padding: 36rpx 24rpx;
				background: #F5F5F5;
				border-radius: 24rpx;
			}
		}
	}
}
</style>
