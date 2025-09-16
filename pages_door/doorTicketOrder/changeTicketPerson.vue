<template>
	<view class="change-ticket-person">
		<u-alert type = "warning" :show-icon="true" :description ="`请选择${orderData.quantity}位改签人员！`"></u-alert>
		<view class="ticket-list">
			<view class="title-box">
				<view class="title">改签人员选择</view>
				<view class="notice" @click="handleRule">
					<text>改签规则</text>
					<image src="@/static/images/new/notice-icon.png"></image>
				</view>
			</view>
			<view  v-for="(i, index) in orderData.personList" :key="index">
				<view class="list-item" v-if="i.personStatus == '1'">
					<view class="left" @click="handleChoise(i, index)">
						<view class="select">
							<view class="normal" :class="{ check: i.checked }"></view>
						</view>
						<view class="info-box">
							<view>
								<text class="name">{{ i.name }}</text>
							</view>
							<view class="number">{{ turnIdType(i.idType) }}：{{ i.idNum }}</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="person-box">
			<u-form label-width="120">
				<u-form-item label="联络人" borderBottom class="edit-item">
					<view class="self-box">
						<text>本人</text>
						<u-checkbox-group @change="changeSelf">
							<u-checkbox v-model="self" name="self" activeColor="#00397e"></u-checkbox>
						</u-checkbox-group>
					</view>
					<u-input v-model="contacts" :readonly="showResult" inputAlign="right" placeholder="填写联络人" maxlength="10" placeholder-class="plac-text" slot="right" border="none"></u-input>
				</u-form-item>
				<u-form-item label="联络手机">
					<u-input v-model="phone" :readonly="showResult" inputAlign="right" placeholder="填写11位联络手机号" maxlength="11" placeholder-class="plac-text" slot="right" border="none"></u-input>
				</u-form-item>
				<!-- <u-form-item label="备注">
					<u-textarea v-model="remark" :readonly="showResult" placeholder="填写备注" maxlength="50" placeholder-class="plac-text" autoHeight border="none"></u-textarea>
				</u-form-item> -->
			</u-form>
		</view>
		<view class="btn">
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
				contacts: "",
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
			this.orderData = JSON.parse(decodeURIComponent(option.orderData))
		},
		
		methods: {
			// 选择人员
			handleChoise(item, index) {
				this.selectList = [];
				this.orderData.personList[index].checked = !item.checked;
				this.orderData.personList.map((item) => {
					if (item.checked) {
						this.selectList.push(item);
					}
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
			
			// 确定并提交
			handleConfirm() {
				if (!this.selectList.length) {
					return this.$showToast(`请选择${this.orderData.quantity}为改签人员`)
				}
				if (!this.contacts) {
					return this.$showToast(`请填写联系人`)
				}
				if (!this.phone) {
					return this.$showToast(`请填写联络手机`)
				}
				this.$set(this.orderData.ticketOrderChange, "personList", this.selectList);
				this.$set(this.orderData.ticketOrder, "personList", this.selectList);
				this.$set(this.orderData.ticketOrder, "contacts", this.contacts);
				this.$set(this.orderData.ticketOrder, "phone", this.phone);
				this.$set(this.orderData.ticketOrder, "remark", this.remark);
				// 处理改签票数据
				let ticketOrderChange = this.orderData.ticketOrderChange;
				ticketOrderChange.personList = ticketOrderChange.personList.map((item) => {
					let obj = {orderPerId: item.orderPerId};
					return obj;
				});
				ticketOrderChange.ticketList = ticketOrderChange.ticketList.map((item) =>{
					let obj1 = {
						changeQty: item.changeQty,
						ticketOrderDetailId: item.ticketOrderDetailId,
					}
					return obj1;
				})
				// 处理重新下单数据
				let ticketOrder = this.orderData.ticketOrder;
				ticketOrder.personList = ticketOrder.personList.map((item) => {
					let obj2 = {
						name: item.name,
						idType: item.idType,
						idNum: item.idNum,
						phone: item.phone,
					};
					return obj2;
				});
				ticketOrder.ticketList = ticketOrder.ticketList.map((item) => {
					let obj3 = {
						ticketId: item.ticketId,
						quantity: item.quantity,
					};
					return obj3;
				});
				this.$http({
					url: "/fishery/wechat/ticketOrder/order-change",
					method: "post",
					data: {
						ticketOrderChange: ticketOrderChange,
						ticketOrder: ticketOrder,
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
					url: `/fishery/wechat/order/get-order-rule-by-id/${this.orderData.ticketOrderChange.orderId}/1`,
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
		}
	}
</script>

<style lang="scss" scoped>
.change-ticket-person {
	padding: 30rpx;
	.ticket-list {
		background: #ffffff;
		border-radius: 10rpx;
		padding: 0 20rpx 1rpx;
		margin-bottom: 28rpx;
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
			border-radius: 24rpx;
			display: flex;
			justify-content: space-between;
			margin-bottom: 24rpx;
			padding: 24rpx 0;
			background: #F6FBFF;
			.left {
				display: flex;
				padding-left: 24rpx;
				.select {
					width: 48rpx;
					display: flex;
					align-items: center;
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
						background: #00397e;
						border: 1rpx solid #00397e;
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
					display: flex;
					flex-direction: column;
					justify-content: space-between;
					.name {
						font-size: 34rpx;
						font-family: PingFangSC-Medium, PingFang SC;
						font-weight: bold;
						color: #000F1C;
						margin-right: 8rpx;
					}
					.number {
						font-size: 32rpx;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						color: #191919;
					}
				}
			}
		}
	}
	.person-box {
		padding: 30rpx 24rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		margin-bottom: 100rpx;
		.no-select {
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
				color: #00397e;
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
				padding: 0 60rpx 24rpx;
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
