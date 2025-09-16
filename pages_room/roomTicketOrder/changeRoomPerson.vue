<template>
	<view class="change-room-person">
		<view class="person-box select-person-box">
			<view class="person-list">
				<view class="person-item" v-for="(item, idx) in orderData.batchList" :key="idx">
					<view class="title">
						<text v-if="orderData.isBatch">{{ item.batchName }}</text>
						<text v-else>出行人员信息</text>
						<text class="btn" @click="handleTo(item, idx)">选择出行人</text>
					</view>
					<view class="member-list" v-if="item.personList && item.personList.length">
						<view class="item" v-for="(i, index) in item.personList" :key="index">
							<view class="name">{{ i.name }}</view>
							<view class="id">{{ turnIdType(i.idType) }}：{{ i.idNum }}</view>
						</view>
					</view>
					<view class="no-select" v-else>
						暂未选择出行人
					</view>
				</view>
			</view>
		</view>
		<view class="notice" @click="handleRule">
			<text>改签规则</text>
			<image src="@/static/images/new/notice-icon.png"></image>
		</view>
		<view class="person-box">
			<u-form label-width="120">
				<u-form-item label="联络人" borderBottom class="edit-item">
					<view class="self-box">
						<text>本人</text>
						<u-checkbox-group @change="changeSelf">
							<u-checkbox v-model="self" name="self" activeColor="#003980"></u-checkbox>
						</u-checkbox-group>
					</view>
					<u-input v-model="contacts" inputAlign="right" placeholder="填写联络人" maxlength="10" placeholder-class="plac-text" slot="right" border="none"></u-input>
				</u-form-item>
				<u-form-item label="联络手机">
					<u-input v-model="phone" inputAlign="right" placeholder="填写11位联络手机号" maxlength="11" placeholder-class="plac-text" slot="right" border="none"></u-input>
				</u-form-item>
				<!-- <u-form-item label="备注">
					<u-textarea v-model="remark" placeholder="填写备注" maxlength="50" placeholder-class="plac-text" autoHeight border="none"></u-textarea>
				</u-form-item> -->
			</u-form>
		</view>
		<view class="btn" style="margin-top: 100rpx;">
			<button class="primary" @click="handleConfirm">确定并提交</button>
		</view>
		
		<u-popup :show="showResult" :round="12" mode="center" :safeAreaInsetBottom="false" :closeOnClickOverlay="false">
			<view class="notice-popup">
				<view class="title">
					<image src="@/static/images/close.png" @click="handleResultCancel"></image>
				</view>
				<view class="content">
					<view class="top">
						<image src="@/static/images/new/change-icon.png" />
						<view class="num-text">退款金额</view>
						<view class="num">{{ Math.abs(resultData.refundAmount) }}元</view>
					</view>
					<view class="item">
						<text>订单号：</text>
						<text>{{ resultData.newOrderNo }}</text>
					</view>
					<view class="item">
						<text>原订单金额：</text>
						<text>{{ resultData.payAmount }} 元</text>
					</view>
					<view class="item" v-if="resultData.refundAmount < 0">
						<text>改签订单金额：</text>
						<text>{{ resultData.newPayAmount }} 元</text>
					</view>
					<!-- <view class="item">
						<text>退款金额：</text>
						<text>{{ Math.abs(resultData.refundAmount) }} 元</text>
					</view> -->
					<u-alert v-if="resultData.refundAmount >= 0" type = "warning" :show-icon="true" description="退款金额我们将在3个工作日内, 从原支付路径返还!"></u-alert>
					<u-alert v-else type = "warning" :show-icon="true" description="改签费用本次全额支付, 原订单购票款, 我们将在3个工作日内, 从原支付路径返还!"></u-alert>
					<button class="btn" @click="handleResultConfirm(resultData.refundAmount)">确定</button>
					<button class="btn-cancel" @click="handleResultCancel">取消</button>
				</view>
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
		
		<u-toast ref="uToast" />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 上一页面传来的数据
				orderData: {},
				// 选择的人员列表
				selectList: [],
				// 联络人
				contacts: "",
				// 联络手机
				phone: "",
				remark: "",
				showResult: false,
				// 改签结果数据
				resultData: {
					newOrderId: "",
					newOrderNo: "",
					payAmount: "",
					newPayAmount: "",
					// 差价，<0为补差价，否则为退差价
					refundAmount: "",
				},
				showNotice: false,
				remindContent: [],
			}
		},
		
		onLoad(option) {
			this.orderData = JSON.parse(decodeURIComponent(option.orderData));
		},
		
		onShow() {
			// 获取选择的出行人列表
			uni.$on('personList', res=> {
				this.$set(this.orderData.batchList[this.curIndex], "personList", res);
			})
		},
		
		onUnload() {
			uni.$off('personList');
		},
		
		methods: {			
			// 选择出行人
			handleTo(data, index) {
				this.curIndex = index;
				let totaMember = 0;
				totaMember = data.adultNum + data.childNum;
				uni.navigateTo({
					url: "/pages/personal/peers?totalQuantity=" + totaMember
				})
			},
			
			// 是否本人
			changeSelf(e) {
				let userInfo = uni.getStorageSync('userInfo');
				this.contacts = "";
				this.phone = "";
				if (e.length) {
					this.contacts = userInfo.nickName;
					this.phone = userInfo.phonenumber;
				}
			},
			
			// 检验是否选择出行人
			checkMember() {
				let isCheck = true;
				this.orderData.batchList.some((item) => {
					if (item.personList && item.personList.length) {
						isCheck = true;
					} else {
						isCheck = false
					}
				})
				return isCheck;
			},
			
			// 确定并提交
			handleConfirm() {
				if (!this.checkMember()) {
					return this.$showToast("请选择出行人");
				}
				if (!this.contacts) {
					return this.$showToast(`请填写联系人`)
				}
				if (!/^1[3|4|5|6|7|8|9][0-9]\d{8}$/.test(this.phone)) {
					return this.$showToast("请正确填写11位联络人手机号");
				}
				this.$set(this.orderData.roomOrderChange, "batchList", this.orderData.selectRoomList);
				this.$set(this.orderData.roomOrder, "steamshipId", this.orderData.steamshipId);
				this.$set(this.orderData.roomOrder, "steamshipName", this.orderData.steamshipName);
				this.$set(this.orderData.roomOrder, "contacts", this.contacts);
				this.$set(this.orderData.roomOrder, "phone", this.phone);
				this.$set(this.orderData.roomOrder, "remark", this.remark);
				this.$set(this.orderData.roomOrder, "batchList", this.orderData.batchList);
				// 处理改签房间数据
				let roomOrderChange = JSON.parse(JSON.stringify(this.orderData.roomOrderChange));
				roomOrderChange.batchList = roomOrderChange.batchList.map((item) => {
					let obj = {orderBatchId: item.orderBatchId};
					return obj;
				});
				// 处理重新下单数据
				let roomOrder = JSON.parse(JSON.stringify(this.orderData.roomOrder));
				roomOrder.batchList.map((item) => {
					item.personList = item.personList.filter(i => i.checked);
					item.personList = item.personList.map((i) => {
						let obj2 = {
							name: i.name,
							idType: i.idType,
							idNum: i.idNum,
							phone: i.phone,
						};
						return obj2;
					})
				});
				roomOrder.roomInfo = {
					quantity: this.orderData.roomInfo.quantity,
					roomTicketId: this.orderData.roomInfo.roomTicketId,
				}
				this.$http({
					url: "/fishery/wechat/roomOrder/order-change",
					method: "post",
					data: {
						roomOrderChange: roomOrderChange,
						roomOrder: roomOrder,
					},
					hideErrorMessage: true,
				}).then(
					(res) => {
						if (res.code == 200) {
							this.resultData = {
								newOrderId: res.data.newOrderId,
								newOrderNo: res.data.newOrderNo,
								payAmount: res.data.payAmount,
								newPayAmount: res.data.newPayAmount,
								refundAmount: res.data.refundAmount,
							},
							this.showResult = true;
						}
					},
					(err) => {
						this.$refs.uToast.show({
							message: err.data.msg,
							duration: 3000,
						})
					}
				)
			},
			
			// 结果确定
			handleResultConfirm(data) {
				if (data >= 0) {
					this.$http({
						url: "/fishery/wechat/order/order-change-confirm",
						method: "post",
						data: {
							orderId: this.resultData.newOrderId,
						},
					}).then(
						(res) => {
							if(res.code == 200) {
								this.$showToast("改签成功");
								setTimeout(() => {
									uni.switchTab({
										url: '/pages/order/order'
									})
								}, 600)
							}
						},
						(err) => {
							this.$showToast(err.msg);
							setTimeout(() => {
								uni.switchTab({
									url: '/pages/order/order'
								})
							}, 600)
						}
					)
				} else {
					this.$http({
						url: "/fishery/wechat/order/order-change-confirm",
						method: "post",
						data: {
							orderId: this.resultData.newOrderId
						},
					}).then((res) => {
						if (res.code == 200 && res.data) {
							uni.requestPayment({
								provider: 'wxpay',
								timeStamp: res.data.timeStamp,
								nonceStr: res.data.nonceStr,
								package: res.data.packageValue,
								signType: res.data.signType,
								paySign: res.data.paySign,
								success: (res)=> {
									this.$showToast("改签成功");
									setTimeout(() => {
										uni.switchTab({
											url: '/pages/order/order'
										})
									}, 600)
								},
								fail: (err)=> {
									this.$http({
										url: "/fishery/wechat/order/cancel",
										method: "post",
										data: {
											orderId: this.resultData.newOrderId
										},
									}).then((res) => {
										this.$showToast("取消支付");
										setTimeout(() => {
											uni.switchTab({
												url: '/pages/order/order'
											})
										}, 600)
									})
								}
							})
						}
					})
				}
			},
			
			// 结果取消
			handleResultCancel() {
				this.$http({
					url: "/fishery/wechat/order/order-change-cancel",
					method: "post",
					data: {
						orderId: this.resultData.newOrderId
					},
				}).then(
					(res) => {
						this.showResult = false;
						this.$showToast("取消改签");
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/order/order'
							})
						}, 600)
					},
					(err) => {
						this.showResult = false;
						this.$showToast(err.msg);
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/order/order'
							})
						}, 600)
					}
				)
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
.change-room-person {
	padding: 30rpx;
	.select-person-box {
		padding: 30rpx 24rpx 0;
		background: #FFFFFF;
		border-radius: 10rpx;
		margin-bottom: 24rpx;
		.person-item {
			padding: 24rpx 24rpx 0;
			background: #FFFFFF;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: 400;
			margin-bottom: 24rpx;
		}
		.title {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 32rpx;
			font-weight: bold;
			color: #000F1C;
			.btn {
				width: 194rpx;
				height: 54rpx;
				background: #F3F4F6;
				line-height: 54rpx;
				text-align: center;
				border-radius: 27rpx;
				font-size: 28rpx;
				font-weight: 400;
				color: #003980;
			}
		}
		.member-list {
			margin-top: 0;
			.item {
				height: 160rpx;
				display: flex;
				flex-direction: column;
				justify-content: center;
				border-bottom: 1rpx solid #eeeeee;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				.name {
					font-size: 28rpx;
					color: #000F1C;
					margin-right: 24rpx;
					font-weight: bold;
					margin-bottom: 20rpx;
				}
				.id {
					font-size: 24rpx;
					color: #999999;
				}
				&:last-child {
					margin-bottom: 0;
				}
			}
		}
		.no-select {
			padding-bottom: 24rpx;
			font-size: 28rpx;
			color: #999999;
			margin-top: 30rpx;
		}
	}
	.notice {
		display: flex;
		align-items: center;
		font-size: 28rpx;
		font-family: PingFangSC-Regular, PingFang SC;
		font-weight: 400;
		color: #000000;
		margin-bottom: 30rpx;
		padding-left: 24rpx;
		image {
			width: 28rpx;
			height: 28rpx;
			margin-left: 10rpx;
		}
	}
	.person-box {
		padding: 30rpx 24rpx 0;
		background: #FFFFFF;
		border-radius: 24rpx;
		margin-bottom: 40rpx;
		.no-select {
			padding-bottom: 24rpx;
			font-size: 30rpx;
			color: #999999;
			margin-top: 30rpx;
		}
		.self-box {
			position: absolute;
			display: flex;
			top: 34rpx;
			left: 116rpx;
			align-items: center;
			text {
				font-size: 24rpx;
				font-weight: 400;
				color: #003980;
				margin-right: 6rpx;
			}
		}
		::v-deep.u-form {
			position: relative;
		}
		::v-deep.input-placeholder {
			font-size: 32rpx !important;
		}
		::v-deep.u-textarea {
			text-align: right;
		}
	}
	::v-deep.u-alert--warning--light {
		border-radius: 24rpx;
		margin-bottom: 24rpx;
		.u-alert__text--warning--light {
			font-size: 24rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #666666;
		}
	}
	::v-deep .u-popup__content {
		.notice-popup {
			width: 682rpx;
			.title {
				height: 90rpx;
				line-height: 90rpx;
				text-align: center;
				position: relative;
				font-size: 36rpx;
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
				.top {
					height: 320rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					border-bottom: 1px solid #EEEEEE;
					margin-bottom: 54rpx;
					image {
						width: 112rpx;
						height: 112rpx;
						margin-bottom: 30rpx;
					}
					.num-text {
						font-size: 24rpx;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						color: #666666;
						line-height: 33rpx;
						margin-bottom: 30rpx;
					}
					.num {
						font-size: 54rpx;
						font-family: PingFangSC-Medium, PingFang SC;
						font-weight: 500;
						color: #CFA972;
						line-height: 54rpx;
					}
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
					margin-top: 40rpx;
					background: #FFFFFF !important;
					padding: 0 !important;
				}
				button {
					width: 570rpx;
					height: 92rpx;
					border-radius: 46rpx;
					font-size: 36rpx;
					font-family: PingFangSC-Medium, PingFang SC;
					font-weight: 400;
					line-height: 92rpx;
				}
				.btn {
					background: #003980;
					color: #FFFFFF;
					margin-top: 40rpx;
				}
				.btn-cancel {
					color: #666666;
					background: #FFFFFF;
					margin-top: 12rpx;
				}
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
			.ticket-name {
				font-size: 30rpx;
				margin-bottom: 6rpx;
			}
		}
	}
}
</style>
