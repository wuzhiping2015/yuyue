<template>
	<view class="room-change-ticket">
		<view class="room-name-box">
			<view class="room-name">
				<text>{{ orderData.roomInfo.roomTicketName }}</text>
			</view>
			<view class="desc">{{ orderData.roomInfo ? turnDesc(orderData.roomInfo) : "" }}</view>
		</view>
		<view class="date-box">
			<view class="left" @click="showDate = true">
				<image src="@/static/images/date-icon.png"></image>
				<view class="select" v-if="dateRange.length">{{ startDate }} ~ {{ endDate }}</view>
				<view class="plac" v-else>请点此选择入住、退房时间</view>
			</view>
			<view class="right" v-if="dateRange.length">共{{ dateRange.length-1 }}晚</view>
		</view>
		<view class="ticket-list">
			<view class="title-box">
				<view class="title">改签房间选择</view>
				<view class="notice" @click="handleRule">
					<text>改签规则</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
			</view>
			<view v-for="(item, index) in batchList" :key="index">
				<view class="list-item" v-if="item.batchStatus == '1'">
					<view class="left" @click="handleChoise(item, index)">
						<view class="select">
							<view class="normal" :class="{ check: item.checked }"></view>
						</view>
						<view class="info-box">
							<view class="room-box">
								<text class="name">{{ item.batchName }}</text>
								<text class="price">￥{{ orderData.roomInfo.price }}</text>
							</view>
							<view class="member" v-for="i in item.personList" :key="idx">
								<view class="name">{{ i.name }}</view>
								<view class="number">{{ turnIdType(i.idType) }}：{{ i.idNum }}</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<button class="btn" @click="handleConfirm">确认并下一步</button>
		
		<!-- 入住、退房弹窗 -->
		<u-calendar :show="showDate" mode="range" startText="入住" endText="退房" color="#003980" :monthNum="12" @confirm="confirmDate" @close="showDate = false" round="12"></u-calendar>
		<u-popup :show="showResult" :round="12" mode="center" :safeAreaInsetBottom="false" :closeOnClickOverlay="false">
			<view class="notice-popup">
				<view class="title">
					信息反馈
					<image src="@/static/images/close.png" @click="showResult = false;"></image>
				</view>
				<view class="content">
					您所选的改签日期，剩余{{ surplusQuantity }}间客房，不能满足改签要求，请重新选择改签数量。
				</view>
				<button class="btn" @click="showResult = false;">确定</button>
			</view>
		</u-popup>
		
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
	</view>
</template>

<script>
	export default {
		data() {
			return {
				steamshipId: uni.getStorageSync("steamshipId"),
				// 订单详情数据
				orderData: {},
				batchList: [],
				// 选中的房间列表
				selectList: [],
				showDate: false,
				dateRange: [],
				// 入住时间
				startDate: "",
				// 退房时间
				endDate: "",
				// 剩余可改签票数
				surplusQuantity: 0,
				showResult: false,
				// 订单改签数据
				roomOrderChange: {},
				// 新下单的订房数据
				roomOrder: {},
				showNotice: false,
				remindContent: [],
			}
		},
		
		onLoad(option) {
			this.orderData = JSON.parse(decodeURIComponent(option.orderData));
			this.batchList = this.orderData.batchList;
		},
		
		methods: {			
			// 选择改签房间
			handleChoise(item, index) {
				this.selectList = [];
				this.batchList[index].checked = !item.checked;
				this.batchList.map((item) => {
					if (item.checked) {
						this.selectList.push(item);
					}
				})
			},
			
			// 确认并下一步
			handleConfirm() {
				if (!this.dateRange.length) {
					return this.$showToast("请选择改签日期")
				}
				if (!this.selectList.length) {
					return this.$showToast("请选择改签房间")
				}
				
				// 逻辑改变，此接口先不用调了。
				// this.$http({
				// 	url: "/fishery/wechat/roomOrder/check-ticket-qty",
				// 	method: "post",
				// 	data: {
				// 		steamshipId: this.steamshipId,
				// 		startDate: this.startDate,
				// 		endDate: this.endDate,
				// 		roomId: this.orderData.roomInfo.roomId,
				// 		quantity: this.selectList.length,
				// 	},
				// }).then((res) => {
				// 	this.surplusQuantity = res.data;
				// 	if (this.selectList.length > this.surplusQuantity) {
				// 		this.showResult = true;
				// 	} else {
						let curOrderData = {};
						// let changeTicketList = this.orderData.roomList.filter(item => item.changeQty != 0)
						this.roomOrderChange = {
							startDate: this.startDate,
							endDate: this.endDate,
							orderId: this.orderData.orderId,
							// roomList: changeTicketList,
						}
						this.roomOrder = {
							startDate: this.startDate,
							endDate: this.endDate,
						}
						curOrderData = {
							roomOrderChange: this.roomOrderChange, 
							roomOrder: this.roomOrder, 
							quantity: this.selectList.length,
							personList: this.orderData.personList,
							dateRange: this.dateRange,
							selectRoomList: this.selectList,
						};
						uni.navigateTo({
							url: `/pages_room/roomTicketOrder/changeRoomSelect?orderData=${encodeURIComponent(JSON.stringify(curOrderData))}`
						});
				// 	}
				// })
			},
			
			// 入住、退房时间确定
			confirmDate(e) {
				this.dateRange = e;
				this.startDate = e[0];
				this.endDate = e[e.length-1];
				this.showDate = false;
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
					url: `/fishery/wechat/order/get-order-rule-by-id/${this.orderData.orderId}/1`,
					method: "get",
				}).then((res) => {
					this.remindContent = res.data;
					this.showNotice = true;
				})
			},
			
			// 转换证件类型
			turnIdType(data) {
				switch(data) {
					case "1":
						return "中国居民身份证";
					case "2":
						return "港澳居民来往内地通行证";
					case "3":
						return "台湾居民来往内地通行证";
					case "4":
						return "港澳台居民居住证";
					case "5":
						return "外国人永久居留身份证";
					case "9":
						return "护照";
				}
			}
		},
	}
</script>

<style lang="scss" scoped>
.room-change-ticket {
	padding: 30rpx;
	.room-name-box {
		background: #FFFFFF;
		border-radius: 10rpx;
		padding: 0 24rpx;
		margin-bottom: 24rpx;
		.room-name {
			height: 88rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-family: PingFangSC-Medium, PingFang SC;
			border-bottom: 1px dashed #D4DEE7;
			& text:nth-child(1) {
				font-size: 32rpx;
				font-weight: bold;
				color: #000F1C;
			}
			& text:nth-child(2) {
				font-size: 22rpx;
				font-weight: 400;
				color: #456686;
			}
		}
		.desc {
			margin-top: 12rpx;
			padding-bottom: 24rpx;
			font-size: 24rpx;
			color: #999999;
			line-height: 30rpx;
			overflow: hidden;
			text-overflow: ellipsis;
			display: -webkit-box;
			-webkit-line-clamp: 2;
			-webkit-box-orient: vertical;
		}
	}
	.date-box {
		display: flex;
		justify-content: space-between;
		align-items: center;
		background: #FFFFFF;
		border-radius: 10rpx;
		padding: 24rpx;
		margin-bottom: 24rpx;
		.left {
			width: 75%;
			display: flex;
			align-items: center;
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
		.right {
			font-size: 28rpx;
			font-weight: 400;
			color: #333333;
		}
	}
	.ticket-list {
		background: #ffffff;
		border-radius: 24rpx;
		padding: 0 20rpx 1rpx;
		margin-bottom: 100rpx;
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
		.list-item {
			min-height: 138rpx;
			background: #FFFFFF;
			border-radius: 10rpx;
			display: flex;
			justify-content: space-between;
			margin-bottom: 24rpx;
			padding: 24rpx 0;
			background: #F6FBFF;
			.left {
				width: 100%;
				display: flex;
				padding: 0 24rpx;
				.select {
					width: 48rpx;
					display: flex;padding-top: 8rpx;
					.normal {
						width: 30rpx;
						height: 30rpx;
						border-radius: 50%;
						background-color: #ffffff;
						border: 1rpx solid #c8c9cc;
					}
					.check {
						display: inline-block;
						width: 30rpx;
						height: 30rpx;
						border-radius: 50%;
						position: relative;
						background: #003980;
						border: 1rpx solid #003980;
						&::after {
							content: ' ';
							position: absolute;
							display: inline-block;
							width: 15rpx;
							height: 6rpx;
							border-width: 0 0 3rpx 4rpx;
							overflow: hidden;
							border-color: #FFFFFF;
							border-style: solid;
							transform: rotate(-45deg);
							left: 5rpx;
							top: 6rpx;
						}
					}
				}
				.info-box {
					width: 100%;
					display: flex;
					flex-direction: column;
					justify-content: space-between;
					.room-box {
						margin-bottom: 6rpx;
						font-family: PingFangSC-Medium, PingFang SC;
						.name {
							font-size: 34rpx;
							font-weight: 500;
							color: #000F1C;
							margin-right: 12rpx;
						}
						.price {
							font-size: 24rpx;
							font-weight: 500;
							color: #191919;
						}
					}
					.member {
						display: flex;
						align-items: center;
						// align-items: flex-end;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						margin: 4rpx 0;
						.name {
							min-width: 100rpx;
							margin-right: 10rpx;
							font-size: 30rpx;
							color: #666666;
						}
						.number {
							font-size: 24rpx;
							color: #c0c4cc;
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
		font-weight: 400;
		color: #FFFFFF;
		line-height: 92rpx;
		background: #003980;
		border-radius: 46rpx;
	}
	::v-deep .u-popup__content {
		.notice-popup {
			width: 682rpx;
			min-height: 400rpx;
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
				padding: 24rpx;
				margin-bottom: 40rpx;
			}
			.btn {
				width: 578rpx;
				height: 92rpx;
				background: #003980;
				border-radius: 46rpx;
				font-size: 36rpx;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: 600;
				color: #FFFFFF;
				line-height: 92rpx;
				margin-bottom: 36rpx;
				&::after {
					border: none;
				}
			}
		}
	}
	::v-deep .u-slide-up-enter-active {
		& > .u-popup__content {
			width: 100%;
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
			.ticket-name {
				font-size: 30rpx;
				margin-bottom: 6rpx;
			}
		}
	}
}
</style>
