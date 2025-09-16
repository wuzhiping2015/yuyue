<template>
	<view class="change-ticket">
		<view class="person-box">
			<u-form label-width="120">
				<u-form-item label="改签日期" v-if="isCheckToDay">
					<u-input v-model="playDate" readonly="true" inputAlign="right" :readonly="true" slot="right" border="none"></u-input>
				</u-form-item>
				<u-form-item label="改签日期" v-else @click="showDate = true">
					<u-input v-model="playDate" readonly="true" inputAlign="right" placeholder="请选择改签日期" placeholder-class="plac-text" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
			</u-form>
		</view>
		<view class="ticket-list">
			<view class="title-box">
				<view class="title">改签数量</view>
				<view class="notice" @click="handleRule">
					<text>改签规则</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
			</view>
			<view v-for="(i, index) in orderData.ticketList" :key="index">
				<view class="ticket-item" v-if="i.maxQuantity">
					<view class="left">
						<view class="title">{{ i.ticketName }}</view>
						<view class="money">￥{{ i.price }}</view>
					</view>
					<view class="right">
						<image src="@/static/images/cut-disabled-icon.png" v-if="i.changeQty == 0"></image>
						<image src="@/static/images/cut-checked-icon.png" v-else @click="handleCut(index)"></image>
						<view class="num">{{ i.changeQty }}</view>
						<image src="@/static/images/add-disabled-icon.png" v-if="i.changeQty == i.maxQuantity"></image>
						<image src="@/static/images/add-checked-icon.png" v-else @click="handleAdd(index)"></image>
					</view>
				</view>
			</view>
		</view>
		<button class="btn" @click="handleConfirm">确认并下一步</button>
		
		<u-popup :show="showResult" :round="12" mode="center" :safeAreaInsetBottom="false" :closeOnClickOverlay="false">
			<view class="notice-popup">
				<view class="title">
					信息反馈
					<image src="@/static/images/close.png" @click="showResult = false;"></image>
				</view>
				<view class="content">
					您所选的改签日期，剩余{{ surplusQuantity }}张票，不能满足改签要求，请重新选择改签数量。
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
		
		<!-- 改签日期弹窗 -->
		<u-calendar :show="showDate" color="#003980" :monthNum="12" @confirm="confirmDate" @close="showDate = false" round="12"></u-calendar>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				steamshipId: uni.getStorageSync("steamshipId"),
				// 订单详情数据
				orderData: {},
				// 是否仅可以改签当天
				isCheckToDay: false,
				playDate: "",
				showDate: false,
				// 改签票数
				quantity: 0,
				// 剩余可改签票数
				surplusQuantity: 0,
				showResult: false,
				// 订单改签数据
				ticketOrderChange: {},
				// 新下单的订票数据
				ticketOrder: {},
				showNotice: false,
				remindContent: [],
			}
		},
		
		onLoad(option) {
			this.orderData = JSON.parse(decodeURIComponent(option.orderData))
			// 判断是否是已过期订单且仅可改签当天
			if (
				this.orderData.orderStatus == "6" &&
				this.orderData.freeChange == "0" &&
				this.isToday(this.orderData.playDate)
			) {
				this.$nextTick(() => {
					this.playDate = this.orderData.playDate;
					this.isCheckToDay = true;
				});
			} else {
				this.isCheckToDay = false;
			}
		},
		
		methods: {
			// 判断是否是当天时间
			isToday(time) {
				if (new Date(time).toDateString() === new Date().toDateString()) {
					return true;
				} else {
					return false;
				}
			},
					
			// 确认并下一步
			handleConfirm() {
				if (!this.playDate) {
					return this.$showToast("请选择改签日期")
				}
				if (this.quantity == 0) {
					return this.$showToast("请选择改签数量")
				}
				this.$http({
					url: "/fishery/wechat/ticketOrder/check-ticket-qty",
					method: "post",
					data: {
						steamshipId: this.steamshipId,
						playDate: this.playDate,
						quantity: this.quantity,
					},
				}).then((res) => {
					this.surplusQuantity = res.data;
					if (this.quantity > this.surplusQuantity) {
						this.showResult = true;
					} else {
						let curOrderData = {};
						let changeTicketList = this.orderData.ticketList.filter(item => item.changeQty != 0)
						this.ticketOrderChange = {
							playDate: this.playDate,
							orderId: this.orderData.orderId,
							ticketList: changeTicketList,
						}
						this.ticketOrder = {
							playDate: this.playDate,
						}
						curOrderData = {
							ticketOrderChange: this.ticketOrderChange, 
							ticketOrder: this.ticketOrder, 
							quantity: this.quantity,
							personList: this.orderData.personList,
						};
						uni.navigateTo({
							url: `/pages_door/doorTicketOrder/changeTicketSelect?orderData=${encodeURIComponent(JSON.stringify(curOrderData))}`
						});
					}
				})
			},
			
			// 结果弹窗确定
			// handleResultConfirm() {
			// 	this.showResult = false;
			// },
			
			// 改签日期确定
			confirmDate(e) {
				this.playDate = e.toString();
				this.showDate = false;
			},
			
			// 购票数量 减
			handleCut(index) {
				this.orderData.ticketList[index].changeQty--;
				this.returnMember();
			},
			
			// 购票数量 加
			handleAdd(index) {
				this.orderData.ticketList[index].changeQty++;
				this.returnMember();
			},
			
			// 计算改签票数
			returnMember() {
				this.quantity = 0;
				this.orderData.ticketList.map((item) => {
					this.quantity += item.changeQty;
				})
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
		}
	}
</script>

<style lang="scss" scoped>
.change-ticket {
	padding: 30rpx;
	.person-box {
		height: 100rpx;
		align-items: center;
		background: #ffffff;
		border-radius: 10rpx;
		padding: 0 24rpx;
		margin-bottom: 24rpx;
		::v-deep .u-form-item__body__left__content__label {
			font-size: 32rpx;
			font-weight: 400;
			color: #333333 !important;
		}
	}
	.ticket-list {
		background: #ffffff;
		border-radius: 10rpx;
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
		.ticket-item {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 24rpx 24rpx 24rpx 36rpx;
			background: #F6FBFF;
			border-radius: 10rpx;
			margin-bottom: 24rpx;
			.left {
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #000000;
				.title {
					font-size: 32rpx;
					line-height: 45rpx;
					margin-bottom: 24rpx;
					font-weight: 400;
				}
				.money {
					font-size: 26rpx;
					font-weight: bold;
					color: #000F1C;
					line-height: 37rpx;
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
				width: 570rpx;
				height: 92rpx;
				background: #003980;
				border-radius: 46rpx;
				font-size: 36rpx;
				font-family: PingFangSC-Medium, PingFang SC;
				font-weight: 400;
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
