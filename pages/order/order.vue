<template>
	<view class="order-container">
		<u-sticky bgColor="#fff">
			<u-tabs :list="tabsList" @click="handleTabs()" :current="tabsIndex" lineColor="#003980" lineWidth="40"
				lineHeight="2" :activeStyle="{color: '#003980',fontWeight: '600'}"
				:itemStyle="{ width: '20%', height: '40px', fontWeight: '400' }"></u-tabs>
		</u-sticky>
		<view class="container">
			<view class="status" v-if="tabsIndex != '0'">
				<view class="status-box" v-if="queryParams.orderType == '0'">
					<view class="item" :class="{'active-item': curStatusIndex == index}" @click="handleStatus(i, index)"
						v-for="(i, index) in doorStatusList" :key="index">{{ i.name }}</view>
				</view>
				<view class="status-box" v-if="queryParams.orderType == '1'">
					<view class="item" :class="{'active-item': curStatusIndex == index}" @click="handleStatus(i, index)"
						v-for="(i, index) in roomStatusList" :key="index">{{ i.name }}</view>
				</view>
				<view class="status-box" v-if="queryParams.orderType == '2'">
					<view class="item" :class="{'active-item': curStatusIndex == index}" @click="handleStatus(i, index)"
						v-for="(i, index) in foodStatusList" :key="index">{{ i.name }}</view>
				</view>
				<view class="status-box" v-if="queryParams.orderType == '3'">
					<view class="item" :class="{'active-item': curStatusIndex == index}" @click="handleStatus(i, index)"
						v-for="(i, index) in shopStatusList" :key="index">{{ i.name }}</view>
				</view>

				<!-- <view class="status-box" v-if="queryParams.orderType == '4'">
					<view class="item" :class="{'active-item': curStatusIndex == index}" @click="handleStatus(i, index)"
						v-for="(i, index) in drinkStatusList" :key="index">{{ i.name }}</view>
				</view> -->

				<view class="mask"></view>
			</view>
			<view class="order-list" :class="{'no-status-box': tabsIndex == 0,addClass:isadd}">
				<scroll-view v-if="orderList.length" scroll-y="true" @scrolltolower="handleMore"
					:enable-back-to-top="true" style="height: 100%;">
					<view class="list-item" v-for="(i, index) in orderList" :key="index" @click="handleDetail(i)">
						<view class="title-box">
							<view class="left">
								<image :src="turnImg(i.orderType)" mode=""></image>
								<text>{{ trunTypeName(i.orderType) }}</text>
							</view>
							<view class="right" :style="{color: turnStyle(i.orderStatus)}">
								{{ turnStatusName(i) }}
							</view>
						</view>
						<view class="content">
							<view>{{ i.orderType == '0' || i.orderType == '1' ? '有效期限：' : '下单日期：' }} {{ turnTime(i) }}
							</view>
							<view v-if="i.orderStatus == '92' || i.orderStatus == '93'">支付金额：￥{{ i.oldPayAmount }}
							</view>
							<view v-else>支付金额：￥{{ i.payAmount }}</view>
						</view>
					</view>
				</scroll-view>
				<view v-else>
					<u-empty mode="data" icon="http://cdn.uviewui.com/uview/empty/data.png" text="暂无数据"></u-empty>
				</view>
			</view>
		</view>

		<loading ref="loading"></loading>
		<author-info ref="userInfo"></author-info>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				isadd: false,
				// 类型列表
				tabsList: [{
					id: "",
					name: '全部',
				}, {
					id: "0",
					name: '门票',
				}, {
					id: "1",
					name: '订房',
				}, {
					id: "2",
					name: '菜单',
				}, {
					id: "3",
					name: '渔货',
				}, {
					id: "4",
					name: '饮品',
				}],
				tabsIndex: 0,
				// 门票状态列表
				doorStatusList: [{
						id: "",
						name: "全部",
					},
					{
						id: "3,6,90,91,92,93",
						name: "已完成",
					},
					{
						id: "0,1,2,5,7",
						name: "未完成",
					},
				],
				// 房票状态列表
				roomStatusList: [{
						id: "",
						name: "全部",
					},
					{
						id: "3,6,90,91,92,93",
						name: "已完成",
					},
					{
						id: "0,1,2,5,7",
						name: "未完成",
					},
				],

				// 菜单状态列表
				foodStatusList: [{
						id: "",
						name: "全部",
					},
					{
						id: "3,90,91,95,94",
						name: "已完成",
					},
					{
						id: "0,1,2,5",
						name: "未完成",
					},
				],
				// 购物状态列表
				shopStatusList: [{
						id: "",
						name: "全部",
					},
					{
						id: "3,90,91,92",
						name: "已完成",
					},
					{
						id: "0,2,4,1",
						name: "未完成",
					},
				],

				// //  饮品状态列表
				// drinkStatusList: [{
				// 		id: "",
				// 		name: "全部",
				// 	},
				// 	{
				// 		id: "3,90,91,92",
				// 		name: "已完成",
				// 	},
				// 	{
				// 		id: "0,2,4,1",
				// 		name: "未完成",
				// 	},
				// ],

				curStatusIndex: 0,
				queryParams: {
					orderType: '',
					orderStatusList: [],
					steamshipId: uni.getStorageSync("steamshipId"),
					pageNumber: 1,
					pageSize: 10,
				},
				totalPage: "",
				// 订单列表
				orderList: [],
			}
		},

		onShow() {
			if (!uni.getStorageSync('userInfo')) {
				this.$refs.userInfo.init();
				return;
			}
			if (!uni.getStorageSync('token')) {
				this.$refs.userInfo.init();
				return;
			}
			if (uni.getStorageSync("tabsIndex")) {
				this.tabsIndex = uni.getStorageSync("tabsIndex");
			}
			this.$refs.loading.show();
			this.queryParams = {
				orderType: uni.getStorageSync("orderType") != "" ? uni.getStorageSync("orderType") : "",
				orderStatusList: uni.getStorageSync("orderStatusList") ? uni.getStorageSync("orderStatusList") : [],
				steamshipId: uni.getStorageSync("steamshipId"),
				pageNumber: 1,
				pageSize: 10,
			};
			this.curStatusIndex = uni.getStorageSync("curStatusIndex") ? uni.getStorageSync("curStatusIndex") : 0;
			this.orderList = [];
			this.getOrderList();
			(5 == this.tabsIndex) ? this.isadd = true: this.isadd = false;
		},


		methods: {
			// 获取订单列表
			getOrderList() {
				this.$http({
						header: {
							'Content-Type': 'application/json'
						},
						url: "/fishery/wechat/order/page-order-list",
						method: "post",
						data: this.queryParams,
					}).then((res) => {
						this.totalPage = res.data.totalPage;
						this.orderList = this.orderList.concat(res.data.data);
						setTimeout(() => {
							this.$refs.loading.hide();
						}, 300);
					})
					.catch((err) => {
						this.$refs.loading.hide();
					})
			},

			// 跳转详情页
			handleDetail(data) {
				switch (data.orderType) {
					//门票
					case "0":
						if (data.orderStatus == '0') {
							uni.navigateTo({
								url: `/pages_door/doorTicketOrder/doorWaitPay?orderId=${data.orderId}`
							});
						} else {
							uni.navigateTo({
								url: `/pages_door/doorTicketOrder/detail?orderId=${data.orderId}`
							});
						}
						break;
						//订房
					case "1":
						if (data.orderStatus == '0') {
							uni.navigateTo({
								url: `/pages_room/roomTicketOrder/roomWaitPay?orderId=${data.orderId}`
							});
						} else {
							uni.navigateTo({
								url: `/pages_room/roomTicketOrder/detail?orderId=${data.orderId}`
							});
						}
						break;
						//菜单
					case "2":
						uni.navigateTo({
							url: `/pages_food/foodOrder/detail?orderId=${data.orderId}`
						});
						// if (data.orderStatus == '0') {
						// 	uni.navigateTo({
						// 		url: `/pages_food/foodOrder/foodWaitPay?orderId=${data.orderId}`
						// 	});
						// } else {
						// 	uni.navigateTo({
						// 		url: `/pages_food/foodOrder/detail?orderId=${data.orderId}`
						// 	});
						// }
						break;
						//购物
					case "3":
						if (data.orderStatus == "0") {
							uni.navigateTo({
								url: `/pages_shop/shopOrder/shopWaitPay?orderId=${data.orderId}`
							})
						} else {
							uni.navigateTo({
								url: `/pages_shop/shopOrder/detail?orderId=${data.orderId}`
							})
						}

						//饮品
						case "4":
							uni.navigateTo({
								url: `/pages_drink/order/detail?orderId=${data.orderId}`
							})
							// if (data.orderStatus == "0") {
							// 	uni.navigateTo({
							// 		url: `/pages_shop/shopOrder/shopWaitPay?orderId=${data.orderId}`
							// 	})
							// } else {
							// 	uni.navigateTo({
							// 		url: `/pages_shop/shopOrder/detail?orderId=${data.orderId}`
							// 	})
							// }
				}
			},

			// 转换名称
			trunTypeName(type) {
				switch (type) {
					case '0':
						return '门票';
					case '1':
						return '房票';
					case '2':
						return '菜单';
					case '3':
						return '渔货';
					case '4':
						return '饮品';
				}
			},

			// 转换状态名称
			turnStatusName(type) {
				let orderType = Number(type.orderType); //订单类型
				let item = type.orderStatus;
				switch (item) {
					case '0':
						return '待支付';
					case '1':
						if (2 === orderType) {
							return '待出餐';
						}
						if (3 === orderType) {
							return ("0" == type.distributionType) ? '待提货' : '待发货'
						}
						if (4 === orderType) {
							return '已支付';
						} else {
							return '待使用';
						}
						case '2':
							return '支付中';
						case '3':
							return '已完成';
						case '4':
							return '退款审核中';
						case '5':
							if (2 === orderType) {
								return '已出餐';
							} else {
								return '使用中';
							}
							case '6':
								return '已过期';
							case '7':
								return '锁定中';
							case '90':
								return '取消支付';
							case '91':
								return '超时未支付';
							case '92':
								return '已退款';
							case '93':
								return '已改签';
							case '94':
								if (2 === orderType) {
									return '已完成';
								}
								return '异常';
							case '95':
								return '已取消';
							default:
								return `未知~${type}`

				}
			},

			// 转换字体颜色
			turnStyle(type) {
				switch (type) {
					case '3':
					case '5':
					case '92':
					case '93':
					case '94':
						return '#333333';
					case '4':
						return '#E14A4A';
					case '6':
					case '7':
					case '90':
					case '91':
						return '#999999';
					default:
						return '#003980';
				}
			},

			// 转换有限期
			turnTime(data) {
				switch (data.orderType) {
					case '0':
						return `${data.playDate} ${data.startTime}`;
					case "1":
						return `${data.startDate} ~ ${data.endDate}`;
					case "2":
						return `${data.orderDate.slice(0, 16)}`;
					case "3":
						return `${data.orderDate.slice(0, 16)}`;
					case "4":
						return `${data.orderDate.slice(0, 16)}`;
				}
			},
			
			// 转换图片
			turnImg(type) {
				switch (type) {
					case '0':
						return require('@/static/images/new/home/kind.png');
					case '1':
						return require('@/static/images/new/home/kind1.png');
					case '2':
						return require('@/static/images/new/home/kind3.png');
					case '3':
						return require('@/static/images/new/home/kind2.png');
					case '4':
						return require('@/static/images/new/home/drink.png');
				}
			},

			// 页面下划加载更多
			handleMore() {
				this.queryParams.pageNumber++;
				if (this.queryParams.pageNumber <= this.totalPage) {
					this.getOrderList();
				}
			},

			// 切换类型
			handleTabs(data) {
				this.orderList = [];
				this.queryParams.pageNumber = 1;
				this.queryParams.orderStatusList = [];
				this.queryParams.orderType = data.id;
				this.tabsIndex = data.index;
				(5 === data.index) ? this.isadd = true: this.isadd = false;
				this.curStatusIndex = 0;

				uni.setStorageSync('tabsIndex', data.index);
				uni.setStorageSync('orderType', data.id);
				uni.setStorageSync('orderStatusList', []);
				uni.setStorageSync('curStatusIndex', 0);
				this.$refs.loading.show();
				this.getOrderList();
			},

			// 切换状态
			handleStatus(i, index) {
				this.orderList = [];
				this.queryParams.pageNumber = 1;
				this.queryParams.orderStatusList = i.id ? i.id.split(",") : [];
				uni.setStorageSync('orderStatusList', this.queryParams.orderStatusList);
				this.curStatusIndex = index;
				uni.setStorageSync('curStatusIndex', index);
				this.$refs.loading.show();
				this.getOrderList();
			}
		},

	}
</script>

<style lang="scss" scoped>
	.order-container {
		padding: 0;

		.container {
			height: calc(100% - 80rpx);
			padding-bottom: 24rpx;

			.status {
				height: 136rpx;
				background: #FFFFFF;
				padding: 24rpx 34rpx;
				.status-box {
					height: 100%;
					background: #F3F4F6;
					display: flex;
					align-items: center;
					border-radius: 44rpx;
					padding: 12rpx 14rpx;

					.item {
						width: 218rpx;
						height: 64rpx;
						color: #333333;
						font-size: 30rpx;
						line-height: 64rpx;
						text-align: center;
						margin-right: 22rpx;
						white-space: nowrap;
						padding: 0rpx 24rpx;

						&:last-child {
							margin: 0;
						}
					}

					.active-item {
						color: #003980;
						font-weight: 400;
						background: #FFFFFF;
						border-radius: 32rpx;
					}

					&::after {
						content: "";
						width: 14rpx;
						height: 100%;
						flex-shrink: 0;
					}
				}
			}

			.order-list.addClass {
				height: calc(100% - 0rpx);
			}

			.order-list {
				height: calc(100% - 136rpx);
				margin-top: 24rpx;
				padding: 0 24rpx 0;

				.list-item {
					height: 214rpx;
					background: #FFFFFF;
					border-radius: 24rpx;
					padding: 0 26rpx;
					box-sizing: border-box;
					margin-bottom: 24rpx;

					.title-box {
						height: 78rpx;
						display: flex;
						justify-content: space-between;
						align-items: center;
						border-bottom: 1px solid #ECF4FD;

						.left {
							display: flex;
							align-items: center;

							image {
								width: 46rpx;
								height: 46rpx;
								margin-right: 12rpx;
							}

							text {
								font-size: 32rpx;
								font-weight: bold;
								color: #25272C;
							}
						}

						.right {
							font-size: 30rpx;
							font-weight: 400;
						}
					}

					.content {
						height: 134rpx;
						display: flex;
						flex-direction: column;
						justify-content: center;
						font-size: 28rpx;
						font-weight: 400;
						color: #666666;
						line-height: 42rpx;
					}
				}
			}

			.no-status-box {
				height: 100%;
			}
		}

		::v-deep .u-tabs {
			border-bottom: 1rpx solid #f5f5f5;
			// box-shadow: 0px 2px 8px 0px #E8E8E8;
		}

		::v-deep.u-tabs__wrapper__nav__item__text {
			font-size: 32rpx;
		}
	}
</style>
