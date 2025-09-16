<template>
	<view class="room-return-ticket">
		<view class="ticket-list">
			<view class="title-box">
				<view class="title">退房选择</view>
				<view class="notice" @click="handleRule">
					<text>退房规则</text>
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
		<!-- <view class="person-box">
			<u-form label-width="120">
				<u-form-item label="备注">
					<u-textarea v-model="remark" placeholder="填写备注" maxlength="50" placeholder-class="plac-text" autoHeight border="none"></u-textarea>
				</u-form-item>
			</u-form>
		</view> -->
		<button class="btn" @click="handleConfirm">确认并提交</button>
		
		<u-popup :show="showResult" :round="12" mode="center" :safeAreaInsetBottom="false" :closeOnClickOverlay="false">
			<view class="notice-popup">
				<view class="title">
					<image src="@/static/images/close.png" @click="handleResultCancel"></image>
				</view>
				<view class="content">
					<view class="top">
						<image src="@/static/images/new/return-icon.png" />
						<view class="num-text">退款金额</view>
						<view class="num">{{ refundAmount }}元</view>
					</view>
					<view class="item">
						<text>订单号：</text>
						<text>{{ orderNo }}</text>
					</view>
					<view class="item">
						<text>原订单金额：</text>
						<text>{{ payAmount }} 元</text>
					</view>
					<!-- <view class="item">
						<text>退款金额：</text>
						<text>{{ refundAmount }} 元</text>
					</view> -->
					<u-alert type = "warning" :show-icon="true" description ="扣除手续费后, 退款金额我们将在3个工作日内, 从原支付路径返还!"></u-alert>
					<button class="btn" @click="handleResultConfirm">确定</button>
					<button class="btn-cancel" @click="handleResultCancel">取消</button>
				</view>
			</view>
		</u-popup>
		
		<!-- 退款规则 -->
		<u-popup :show="showNotice" :round="12" mode="bottom" :safeAreaInsetBottom="true" :closeOnClickOverlay="false">
			<view class="booking-notice-popup">
				<view class="title">
					退房规则
					<image src="@/static/images/close.png" @click="showNotice = false;"></image>
				</view>
				<view class="content">
					<view v-if="remindContent.length">
						<view class="uni-container" v-for="(item, index) in remindContent" :key="index" style="margin-bottom: 14rpx;;">
							<view class="ticket-name">{{ item.ticketName }}</view>
							<uni-table border stripe>
								<uni-tr>
									<uni-th align="center">离出行日期</uni-th>
									<uni-th align="center">手续费</uni-th>
								</uni-tr>
								<uni-tr v-for="(i, idx) in item.ruleConfigs" :key="idx">
									<uni-td align="center">{{ i.ruleCondition }}{{ i.quantity }}天</uni-td>
									<uni-td align="center">{{ i.execContent ? i.execContent + '%' : i.execContent }}</uni-td>
								</uni-tr>
							</uni-table>
						</view>
					</view>
					<view v-else>暂未设置退房规则</view>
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
				// 上一页面传来的数据
				orderData: {},
				batchList: [],
				// 选中的人员列表
				selectList: [],
				remark: "",
				// 退款结果
				showResult: false,
				// 订单编号
				orderNo: "",
				// 原支付金额
				payAmount: "",
				// 退款金额
				refundAmount: "",
				showNotice: false,
				remindContent: [],
			}
		},
		
		onLoad(option) {
			this.orderData = JSON.parse(decodeURIComponent(option.orderData));
			this.batchList = this.orderData.batchList;
		},
		
		methods: {
			// 提交
			handleConfirm() {
				if (!this.selectList.length) {
					return this.$showToast("请选择房间");
				}
				let curRoomInfo = {
					roomOrderDetailId: this.orderData.roomInfo.roomOrderDetailId,
					changeQty: this.selectList.length,
				};
				let curBatchList = this.selectList.map((item) => {
					let obj1 = {
						orderBatchId: item.orderBatchId,
					}
					return obj1;
				})
				this.$http({
					url: "/fishery/wechat/roomOrder/get-order-refund-amount",
					method: "post",
					data: {
						orderId: this.orderData.orderId,
						roomInfo: curRoomInfo,
						batchList: curBatchList,
					}
				}).then((res) => {
					this.orderNo = res.data.orderNo;
					this.payAmount = res.data.payAmount;
					this.refundAmount = res.data.refundAmount;
					this.showResult = true;
				})
			},
			
			// 结果确定
			handleResultConfirm() {
				let curRoomInfo = {
					roomOrderDetailId: this.orderData.roomInfo.roomOrderDetailId,
					changeQty: this.selectList.length,
				};
				let curBatchList = this.selectList.map((item) => {
					let obj1 = {
						orderBatchId: item.orderBatchId,
					}
					return obj1;
				})
				this.$http({
					url: "/fishery/wechat/roomOrder/order-refund",
					method: "post",
					data: {
						orderId: this.orderData.orderId,
						roomInfo: curRoomInfo,
						batchList: curBatchList,
						remark: this.remark,
					}
				}).then(
					(res) => {
						this.showResult = false;
						this.$showToast("操作成功");
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/order/order'
							})
						}, 300)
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
			
			// 结果取消
			handleResultCancel() {
				this.showResult = false;
			},
			
			// 选择人员
			handleChoise(item, index) {
				this.selectList = [];
				this.batchList[index].checked = !item.checked;
				this.batchList.map((item) => {
					if (item.checked) {
						this.selectList.push(item);
					}
				})
			},
			
			// 退房规则
			handleRule() {
				this.$http({
					url: `/fishery/wechat/order/get-order-rule-by-id/${this.orderData.orderId}/0`,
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

<style lang="scss">
	@import "@/static/css/returnTicket.scss";
	.room-return-ticket {
		padding: 30rpx;
	}
</style>
