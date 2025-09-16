<template>
	<view class="return-ticket">
		<view class="ticket-list">
			<view class="title-box">
				<view class="title">退票数量</view>
				<view class="notice" @click="handleRule">
					<text>退票规则</text>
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
		<u-alert v-if="totalQuantity > 0" type = "warning" :show-icon="true" :description ="`请选择${totalQuantity}位退票人员！`"></u-alert>
		<view class="ticket-list">
			<view class="title-box">
				<view class="title">退票人员选择</view>
			</view>
			<view class="list-item" v-for="(i, index) in personList" :key="index">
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
					退票规则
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
					<view v-else>暂未设置退票规则</view>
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
				orderData: {},
				ticketList: [],
				personList: [],
				// 退票数量
				totalQuantity: 0,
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
			this.orderData = JSON.parse(decodeURIComponent(option.orderData))
			this.ticketList = this.orderData.ticketList;
			this.personList = this.orderData.personList;
			this.returnMember();
		},
		
		methods: {
			// 提交
			handleConfirm() {
				this.ticketList = this.orderData.ticketList.filter(item => item.changeQty != 0);
				if (!this.totalQuantity) {
					return this.$showToast("请选择退票数量");
				}
				if (!this.selectList.length) {
					return this.$showToast("请选择退票人员");
				}
				if (this.totalQuantity != this.selectList.length) {
					return this.$showToast("退票数量必须等于退票人员数");
				}
				this.$http({
					url: "/fishery/wechat/ticketOrder/get-order-refund-amount",
					method: "post",
					data: {
						orderId: this.orderData.orderId,
						ticketList: this.ticketList,
						personList: this.selectList,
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
				this.$http({
					url: "/fishery/wechat/ticketOrder/order-refund",
					method: "post",
					data: {
						orderId: this.orderData.orderId,
						ticketList: this.ticketList,
						personList: this.selectList,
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
			
			// 计算退票人员数量
			returnMember() {
				this.totalQuantity = 0;
				this.orderData.ticketList.map((item) => {
					this.totalQuantity += item.changeQty;
				})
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
			
			// 选择人员
			handleChoise(item, index) {
				this.selectList = [];
				this.personList[index].checked = !item.checked;
				this.personList.map((item) => {
					if (item.checked) {
						this.selectList.push(item);
					}
				})
			},
			
			// 退款规则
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
		}
	}
</script>

<style lang="scss">
	@import "@/static/css/returnTicket.scss";
	.return-ticket {
		padding: 24rpx 34rpx;
	}
</style>
