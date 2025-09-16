<template>
	<view class="door-reserve">
		<view class="bg">
			<image src="@/static/images/new/reserve-bg.png" />
			<view class="text">{{ steamshipName }}（目的地）</view>
		</view>
		<view class="container">
			<view class="date-box">
				<view class="title">
					<image src="@/static/images/new/choice-date.png" />
				</view>
				<view class="date" @click="showDate = true">
					<text>出行日期</text>
					<u-input v-model="playDate" readonly="true" inputAlign="right" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#999999" size="16"></u-icon>
				</view>
			</view>
			<view class="title-box">
				<view class="title">
					<image src="@/static/images/new/door-type.png" />
				</view>
				<view class="notice" @click="handleNotice">
					<text>订票须知</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
			</view>
			<view class="ticket-list">
				<view class="ticket-item" v-for="(i, index) in ticketList" :key="index">
					<view class="left">
						<view class="left-title-box">
							<view class="title">{{ i.ticketName }}</view>
							<view class="notice" @click="handleChildNotice" v-if="i.quantity != 0 && i.ticketName.includes('儿童')">
								<text>订票须知</text>
								<image src="@/static/images/new/notice-icon.png"></image>
							</view>
						</view>
						<view class="money">￥{{ i.price }}</view>
					</view>
					<view class="right">
						<image src="@/static/images/cut-disabled-icon.png" v-if="i.quantity == 0"></image>
						<image src="@/static/images/cut-checked-icon.png" v-else @click="handleCut(i, index)"></image>
						<view class="num">{{ i.quantity }}</view>
						<image src="@/static/images/add-disabled-icon.png" v-if="i.limitQty && i.limitQty == i.quantity"></image>
						<image src="@/static/images/add-checked-icon.png" v-else @click="handleAdd(i, index)"></image>
					</view>
				</view>
			</view>
		</view>
		<view class="fixed-btn">
			<view class="left">
				合计：<text class="total">{{ totalMoney }} 元</text>
			</view>
			<view class="right">
				<button class="btn" v-if="totalMoney == 0">预定</button>
				<button class="btn btn-light" v-else @click="handleReserve">预定</button>
			</view>
		</view>
		
		<!-- 出行日期弹窗 -->
		<u-calendar :show="showDate" :defaultDate="defaultDate" color="#00397e" :monthNum="12" @confirm="confirmDate" @close="showDate = false" round="12"></u-calendar>
		<!-- 订票须知 -->
		<u-popup :show="showNotice" :round="12" mode="bottom" :safeAreaInsetBottom="true" :closeOnClickOverlay="false">
			<view class="booking-notice-popup">
				<view class="title">
					订票须知
					<image src="@/static/images/close.png" @click="closeNotice"></image>
				</view>
				<view class="content">
					<view v-if="remindContent">
						<view class="box">
							<rich-text :nodes="remindContent"></rich-text>
						</view>
					</view>
					<view v-else>暂未设置订票须知</view>
				</view>
				<button v-if="remindContent" class="primary" @click="closeNotice">确认，已了解</button>
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				steamshipId: uni.getStorageSync("steamshipId"),
				// 上一页面传来的数据
				doorData: {},
				// 目的地
				steamshipName: "",
				// 出行日期
				playDate: "",
				defaultDate: [],
				showDate: false,
				showNotice: false,
				ticketList: [],
				// 总票价
				totalMoney: 0,
				// 订票须知内容
				remindContent: "",
			}
		},
		
		onLoad(option) {
			this.doorData = JSON.parse(decodeURIComponent(option.doorData))
			this.steamshipName = this.doorData.steamshipName;
			this.playDate = this.doorData.playDate;
			this.defaultDate = this.doorData.playDate.split();
			this.getTicketList();
		},
		
		onShow() {
		},
		
		methods: {
			// 获取门票列表
			getTicketList() {
				this.ticketList = [];
				this.totalMoney = 0;
				this.$http({
					url: "/fishery/wechat/ticket/select-ticket-list",
					method: "get",
					data: {
						steamshipId: this.steamshipId,
						shipDate: this.playDate,
					},
				}).then((res) => {
					if (res.code == 200 && res.data) {
						res.data.map((item) => {
							this.ticketList.push(Object.assign({}, item, {quantity: 0}))
						})
					}
				})
			},
			
			// 购票数量 减
			handleCut(data, index) {
				this.ticketList[index].quantity--;
				// 避免计算失真
				this.totalMoney = Math.round((this.totalMoney - this.ticketList[index].price * 1)*1000)/1000;
			},
			
			// 购票数量 加
			handleAdd(data, index) {
				this.ticketList[index].quantity++;
				// 避免计算失真
				this.totalMoney = Math.round((this.totalMoney + this.ticketList[index].price * 1)*1000)/1000;
			},
			
			// 选择出行日期
			confirmDate(e) {
				this.playDate = e.toString();
				this.doorData.playDate = this.playDate;
				this.getTicketList();
				this.showDate = false;
			},
			
			// 点击订票须知
			handleNotice() {
				this.$http({
					url: "/fishery/wechat/ticketRemind/get-ticket-remind-by-type",
					method: "get",
					data: {
						steamshipId: this.steamshipId,
						remindType: 0,
					},
				}).then((res) => {
					if (res.code == 200 && res.data) {
						this.remindContent = res.data.content.replace(/\<img/gi, '<img style="max-width:100%;height:auto"');
					}
					this.showNotice = true;
				})
			},
			
			// 儿童订票须知
			handleChildNotice() {
				this.remindContent = `1、儿童不能单独登船。一名成人旅客可以免费携带一名身高不足1.2米的儿童。如果身高不足1.2米的儿童超过一名时，一名儿童免费，其他儿童须购买儿童票；<br>
					2、请确保儿童身高在1.2米以下。当登船验票时，发现身高高于1.2米时，需要进行补差价；<br>
					3、身高在1.2米到1.5米的儿童需购买儿童票。为确保儿童出行安全，儿童票建议跟成人票一起购买，且使用儿童户口本上的证件号购票；<br>
					4、身高超过1.5米的儿童需购买成人票；<br>
					5、请确保儿童身高在1.5米以下。当登船验票时，发现身高高于1.5米时，需要进行补差价。<br>
				`;
				this.showNotice = true;
			},
			
			// 关闭订票须知
			closeNotice() {
				this.showNotice = false;
			},
			
			// 预定
			handleReserve() {
				let totalQuantity = 0;
				this.ticketList.map((item) => {
					totalQuantity += item.quantity;
				})
				this.$http({
					url: "/fishery/wechat/ticketOrder/check-ticket-qty",
					method: "post",
					data: {
						steamshipId: this.steamshipId,
						playDate: this.playDate,
						quantity: totalQuantity,
					},
				}).then((res) => {
					if (res.code == 200) {
						let curDoorData = {};
						curDoorData = {...this.doorData, ticketList: this.ticketList, totalMoney: this.totalMoney, totalQuantity: totalQuantity}
						uni.navigateTo({
						  url: '/pages_door/doorTicketIndex/orderFill?doorData=' + encodeURIComponent(JSON.stringify(curDoorData))
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.door-reserve {
	padding: 30rpx 30rpx 0;
	.bg {
		width: 100%;
    height: 295rpx;
		font-size: 30rpx;
		font-family: PingFangSC-Medium, PingFang SC;
		font-weight: bold;
		color: #FFFFFF;
		position: relative;
		image {
			width: 100%;
			height: 100%;
		}
		.text {
			position: absolute;
			top: 42rpx;
			left: 28rpx;
		}
	}
	.container {
		padding: 0 28rpx 10rpx 28rpx;
		background: #FFFFFF;
		border-bottom-left-radius: 10rpx;
		border-bottom-right-radius: 10rpx;
		margin-bottom: 175rpx;
		.date-box {
			height: 158rpx;
			.title {
				width: 126rpx;
				height: 42rpx;
				image {
					width: 100%;
					height: 100%;
				}
			}
			.date {
				display: flex;
				height: 116rpx;
				align-items: center;
				border-bottom: 1rpx solid #EEEEEE;
				text {
					font-size: 28rpx;
					font-family: PingFangSC-Medium, PingFang SC;
					font-weight: 400;
					color: #666666;
					line-height: 28rpx;
				}
			}
		}
		.title-box {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-top: 52rpx;
			margin-bottom: 36rpx;
			.title {
				width: 66rpx;
				height: 42rpx;
				image {
					width: 100%;
					height: 100%;
				}
			}
			.notice {
				display: flex;
				align-items: center;
				font-size: 26rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #030303;
				image {
					width: 26rpx;
					height: 26rpx;
					margin-left: 10rpx;
				}
			}
		}
		.ticket-list {
			.ticket-item {
				display: flex;
				justify-content: space-between;
				align-items: flex-end;
				padding: 30rpx 24rpx 30rpx 30rpx;
				background: #F3F4F6;
				border-radius: 16rpx;
				margin-bottom: 30rpx;
				.left {
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #000000;
					.left-title-box {
						display: flex;
						justify-content: space-between;
						align-items: center;
						margin-bottom: 24rpx;
						font-size: 30rpx;
						font-family: PingFangSC-Medium, PingFang SC;
						.title {
							font-size: 32rpx;
							line-height: 45rpx;
							font-weight: bold;
							color: #000000;
						}
						.notice {
							display: flex;
							align-items: center;
							font-size: 26rpx;
							font-family: PingFangSC-Regular, PingFang SC;
							font-weight: 400;
							color: #030303;
							margin-left: 20rpx;
							image {
								width: 26rpx;
								height: 26rpx;
								margin-left: 10rpx;
							}
						}
					}
					.money {
						font-size: 34rpx;
						font-weight: 400;
						color: #CFA972;
						line-height: 50rpx;
					}
				}
				.right {
					display: flex;
					align-items: center;
					image {
						width: 44rpx;
						height: 44rpx;
					}
					.num {
						font-size: 26rpx;
						font-family: AlibabaPuHuiTiM;
						font-weight: bold;
						color: #000F1C;
						margin: 0 24rpx;
					}
				}
			}
		}
	}
	.fixed-btn {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 750rpx;
		height: 172rpx;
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
			width: 330rpx;
			font-size: 32rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: 400;
			.btn {
				color: #FFFFFF;
				height: 92rpx;
				line-height: 92rpx;
				border-radius: 46rpx;
				background: #00397e;
				opacity: 0.3;
			}
			.btn-light {
				opacity: 1;
			}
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
			.til {
				font-size: 28rpx;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: bold;
				color: #333333;
			}
			.box {
				font-size: 24rpx;
				font-family: PingFangSC-Regular, PingFang SC;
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
