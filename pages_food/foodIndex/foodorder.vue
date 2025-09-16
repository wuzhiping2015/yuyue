<template>
	<view class="room-person-fill">
		<!-- 	<view class="person-box">
			<view class="boxflex">
				请在<view style="color:#456686">{{endPayDate.slice(10,16)}}</view>分前完成支付！
			</view>
		</view> -->
		<view class="person-box">
			<!-- <view @click="wechatscan">扫一扫</view>
			 -->
			<u--form label-width="120">
				<u-form-item label="桌号" borderBottom>
					<u--input v-model="tableNo" inputAlign="right" placeholder="桌号" maxlength="8"
						placeholder-class="plac-text" readonly slot="right" border="none" style="background: #fff;">
					</u--input>
				</u-form-item>
				<u-form-item label="就餐人数">
					<view class="computed flex">
						<!-- <image src="@/static/images/cut-disabled-icon.png" v-if="0===item.quantity">
						</image> -->
						<image src="@/static/images/cut-checked-icon.png" @click="perQty==1?perQty=1:perQty-=1">
						</image>
						<view class="resquan">{{perQty}} </view>
						<image src="@/static/images/add-checked-icon.png" @click="perQty+=1">
						</image>
					</view>
					<!-- 	<u-slider v-model="perQty" min="1" max="20" showValue activeColor="#456686" inactiveColor="#c0c4cc"
						block-width="40" block-color="#456686"></u-slider> -->

				</u-form-item>
				<!-- <u-form-item label="备注">
					<u--textarea v-model="remark" placeholder="填写备注" maxlength="50" placeholder-class="plac-text"
						autoHeight border="none"></u--textarea>
				</u-form-item> -->

			</u--form>
		</view>
		<view class="person-box">
			<!-- 点餐列表 -->
			<view class="list" v-for='(item,i) in foodList' :key="i">

				<view class="imagebox">
					<image :src="item.imgPath"></image>
				</view>
				<view class="right_txt">
					<text class="title">
						{{item.foodName}}
					</text>
					<view class="money">
						<view class="mon_txt"><text>￥</text>{{item.price}}<text class="c999">/{{item.foodUnit}}</text>
						</view>
						<view class="computed">
							<image src="@/static/images/cut-disabled-icon.png">
							</image>
							<text>{{item.quantity}}</text>
							<image src="@/static/images/add-disabled-icon.png">
							</image>
						</view>
					</view>
				</view>

				<!-- 	<view class="imagebox">
					<view class="title"> {{item.foodName}}</view>
					<view class="title1">数量</view>
				</view>
				<view class="right_txt">
					<view class="title tr">￥{{item.price}} <text class="c999">/{{item.foodUnit}}</text></view>
					<view class="money">
						<view class="computed">
								<image src="@/static/images/cut-disabled-icon.png" v-if="0===item.quantity">
							</image>
							<image src="@/static/images/cut-disabled-icon.png" v-else @click.stop="countfun('-',item)">
							</image>
							<image src="@/static/images/cut-disabled-icon.png">
							</image>
							<text> {{item.quantity}}</text>
							<image src="@/static/images/add-disabled-icon.png" @click.stop="countfun('+',item)">
							</image>
							<image src="@/static/images/add-disabled-icon.png">
							</image>
						</view>
					</view>
				</view> -->
			</view>
			<!-- 点餐列表  end-->
			<!-- <view class="left c33">
				小计：<text class="total">￥ {{total}} 元</text>
			</view> -->
		</view>

		<view class="person-box" style="padding: 30rpx 24rpx 31rpx;">
			<view class="boxflex">
				<view class="pay_type">支付方式</view>
				<view class="payListbox">
					<view v-for="(v,i) in playType" :key="i" @click="payeClick(v,i)">
						<image :src="v.src">
						</image>
						<image :src="v.src1">
						</image>
					</view>
				</view>
				<!-- <u-icon v-for="(v,i) in playType" :key="i" @click="payeClick(v,i)" :name="v.name" :size="v.size"
					:label="v.label" :labelColor="playClass(v)" :color="playClass(v)"></u-icon> -->
			</view>
		</view>

		<view class="fixed-btn">
			<view class="left">
				合计：<text class="total"> {{total}}元 </text>
			</view>
			<view class="right">
				<button class="btn" v-if="playTypeActive == '在线支付'" @click="handleConfirm"
					:class="{'btn-light':total > 0}">去支付</button>

				<button class="btn" v-else @click="handleConfirm" :class="{'btn-light':total > 0}">确定
				</button>
			</view>
		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {
				tableNo: "", //  餐桌，
				perQty: 1, //人数
				endPayDate: '', //时间
				remark: "", //备注

				//数据源
				steamshipId: uni.getStorageSync("steamshipId"),
				shopdata: uni.getStorageSync("shopdata"),
				foodList: [],
				payTypesrc: require('@/static/images/pay4.png'),
				playType: [{
						name: 'weixin-fill',
						color: '#999',
						size: '28',
						label: '在线支付',
						labelColor: '#999',
						src: require('@/static/images/pay2.png'),
						src1: require('@/static/images/pay4.png'),
					},
					{
						name: 'rmb-circle-fill',
						color: '#999',
						size: '24',
						label: '线下支付',
						labelColor: '#999',
						src: require('@/static/images/pay1.png'),
						src1: require('@/static/images/pay4.png'),
					}
				],
				onLinePay: '1',
				playTypeActive: '在线支付',
				playSty: '#456686',
				time: null,
			}
		},
		onShow() {
			// this.foodList = JSON.parse(JSON.stringify(this.shopdata));
			// this.foodOrderreserve(1);
			// this.time = setInterval(() => {
			// 	console.log(3333);
			// }, 1000)
		},
		onLoad(query) {
			this.playType[0].src1 = require('@/static/images/pay3.png')
			// if (options.openid) {
			//    wx.setStorageSync('openid', options.openid) // 将openid缓存
			//  } 
			// console.log(query, '我是页面初始化进入');
			this.tableNo = query.scene;
			// if (!this.tableNo) {
			// 	this.wechatscan();
			// } else {
			this.foodOrderreserve(1);
			// }
		},
		onUnload(query) {
			// uni.navigateTo({
			// 	url: '/pages/index/index'
			// });
			// this.tableNo = query.scene;
			// this.foodOrderreserve(2);
			this.reserveCancel();
		},
		onHide() {
			this.reserveCancel();
		},
		methods: {

			reserveCancel() {
				var url = `/fishery/wechat/foodOrder/reserve-cancel`;
				this.$http({
					url: url,
					method: 'post',
					data: {
						steamshipId: uni.getStorageSync("steamshipId"),
						tableNo: uni.getStorageSync("scene")
					}
				}).then(res => {})
			},
			//点餐 预定 && 取消预定
			foodOrderreserve(n) {
				//取消预定 fishery/wechat/foodOrder/reserve-cancel
				//fishery/wechat/foodOrder/reserve 预定
				// console.log(n, "ffffffffffffddddd");

				var url = `/fishery/wechat/foodOrder/`;
				(2 == n) ? url += `reserve-cancel`: url += `reserve`;
				// this.$showToast("下单成功11111111", url);

				this.$http({
					url: url,
					method: 'post',
					data: {
						steamshipId: uni.getStorageSync("steamshipId"),
						tableNo: this.tableNo
					}
				}).then(res => {
					if (1 == n) {
						let {
							foodList,
							perQty,
							endPayDate
						} = res.data
						// this.foodList = res.data.foodList;
						// this.perQty=res.data.perQty;
						// this.lockDate=res.data.lockDate;
						this.foodList = foodList;
						this.perQty = perQty || 1;
						this.endPayDate = endPayDate;
						// console.log(res.data, "=点餐预定");
					} else {
						// console.log(res.data, "=点餐取消");
					}
				})
			},

			//扫码
			wechatscan() {
				let that = this;
				uni.scanCode({
					success: function(res) {

						that.tableNo = res.result;
						that.$showToast(res.scanType);
						setTimeout(() => {
							that.$showToast(res.result);
						}, 2000)
						// console.log('条码类型：' + res.scanType);
						// console.log('条码内容：' + res.result);
					}
				});
			},

			//数量 加减
			// countfun(type, data) {
			// 	('+' === type) ? parseInt(data.quantity += 1): parseInt(data.quantity -= 1);
			// 	this.foodList.forEach((e) => {
			// 		if (e.foodId == data.foodId) {
			// 			e.quantity = data.quantity;
			// 		}
			// 	})
			// },
			payeClick(item, inx) {
				this.playType.forEach(item => {
					item.src1 = require('@/static/images/pay4.png')
				});
				this.playType[inx].src1 = require('@/static/images/pay3.png')
				this.onLinePay = item.label == "在线支付" ? '1' : '0';
				this.playTypeActive = item.label;
				// console.log(this.onLinePay);
				// console.log(this.playTypeActive);
				// this.playTypeActive
			},

			//确定订餐并生成订单
			handleConfirm() {
				let foodList = "";
				foodList = this.foodList.map(item => {
					return {
						foodId: item.foodId,
						quantity: item.quantity,
					}
				})
				let curData = {
					steamshipId: this.steamshipId, //轮船ID
					tableNo: this.tableNo, //  桌号
					remark: this.remark, //备注
					perQty: this.perQty || 1, //人数
					onLinePay: this.onLinePay, //是否线上支付
					foodList
				};
				if (this.total > 0) {
					this.$http({
						url: "/fishery/wechat/foodOrder/add-food-order",
						method: "post",
						data: curData,
					}).then((res) => {
						if (res.code == 200 && res.data) {
							this.handlePay(res.data);
							// uni.navigateTo({
							// 	url: "/pages_food/foodIndex/orderInfo?orderInfo=" + encodeURIComponent(
							// 		JSON.stringify(res.data))
							// })
						}
					})
				}
			},
			tabActionType() {
				uni.setStorageSync('tabsIndex', 3);
				uni.setStorageSync('orderType', "2");
				uni.setStorageSync('orderStatusList', []);
			},

			// 支付
			handlePay(item) {
				let that = this;
				if ('1' === this.onLinePay) {
					if (!item) {
						that.$showToast("下单成功");
						that.tabActionType();
						setTimeout(() => {
							uni.switchTab({
								url: '/pages/order/order'
							})
						}, 600)
					} else {
						uni.requestPayment({
							provider: 'wxpay',
							timeStamp: item.timeStamp,
							nonceStr: item.nonceStr,
							package: item.packageValue,
							signType: item.signType,
							paySign: item.paySign,
							success: function(res) {
								that.tabActionType();
								that.$showToast("支付成功");
								setTimeout(() => {
									uni.switchTab({
										url: '/pages/order/order'
									})
								}, 600)
							},
							fail: function(err) {
								//取消支付
								that.$http({
									url: '/fishery/wechat/order/cancel',
									method: 'post',
									data: {
										orderId: item.orderId
									}
								}).then(res => {
									that.$showToast("已取消支付");
									that.tabActionType();
									setTimeout(() => {
										uni.switchTab({
											url: '/pages/order/order'
										})
									}, 600)
								});
							}
						})
					}

				} else {
					//线下支付
					that.$showToast("下单成功");
					that.tabActionType();
					setTimeout(() => {
						uni.switchTab({
							url: '/pages/order/order'
						})
					}, 1500)
				}
			},
		},


		computed: {
			//合计
			total() {
				let total = 0;
				this.foodList.forEach((e => {
					total += Number(e.price) * Number(e.quantity)
				}))
				return total == 0 ? 0 : total.toFixed(2);
			},
			playClass() {
				return function(item) {
					return this.playTypeActive == item.label ? this.playSty : item.color
				}
			}
		},
		watch: {
			onLinePay: {
				handler(n, l) {
					this.onLinePay = n;
					this.playTypeActive = n == '0' ? '线下支付' : '在线支付';
				},
				deep: true,
				immediate: true
			}
		}
		// watch: {
		// 	onLinePay: {
		// 		handler(new, old) {
		// 			console.log("========");
		// 		},
		// 		immediate: true,
		// 		deep: true
		// 	}
		// }
	}
</script>

<style lang="scss" scoped>
	.boxflex {
		.payListbox {
			margin-top: 49rpx;

			& view {
				display: flex;
				justify-content: space-between;
				margin-bottom: 50rpx;

				image:first-child {
					width: 174rpx;
					height: 43rpx;
				}

				image:last-child {
					width: 32rpx;
					height: 33rpx;
				}

			}
		}

		.u-icon {
			flex: 1;
		}
	}

	.computed {
		padding-top: 9rpx;
		text-align: right;

		& text,
		.resquan {
			vertical-align: super;
			padding: 0 25rpx;
		}


		image {
			width: 42rpx;
			height: 42rpx;
		}
	}

	.computed.flex {
		display: flex;
		align-items: unset;
		justify-content: flex-end;

		.resquan {
			background: #F3F4F6;
			border-radius: 32px;
			margin: 0 10rpx;
			padding: 2px 61rpx;
		}
	}

	::v-deep .u-form-item__body.data-v-5e7216f1 {
		position: relative;
	}

	::v-deep textarea {
		text-align: right;
	}

	// ::v-deep .left {
	// 	font-size: 31rpx;
	// 	color: #c5bfbf;
	// }

	// ::v-deep .active.left,
	::v-deep .u-textarea__field.data-v-81cd9d32 {
		color: #303133;
		font-size: 31rpx;
	}

	.room-person-fill {
		padding-bottom: 145rpx;
	}

	.expressway {

		border-radius: 24px;
		color: #999;
		font-size: 24rpx;
		float: right;
		display: flex;
		justify-content: flex-end;

		& text {
			border-radius: 24rpx;
			padding: 8rpx 21rpx;
		}

		.active {
			background-color: #456686;
			color: #fff;
			text-align: center;
			border-radius: 24rpx;
		}
	}

	.left.c33 {
		color: #333;
		font-size: 28rpx;

		.total {
			font-weight: 600;
		}
	}

	.left {
		align-items: center;
		text-align: right;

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

	.person-box {
		padding-top: 30rpx;
	}
	.list {
		display: flex;
		font-size: 28rpx;
		// border-bottom: 1px solid #EFEFEF;
		margin-bottom: 40rpx;

		.imagebox {
			width: 136rpx;
			height: 136rpx;
			margin-right: 16rpx;

			& image {
				width: 100%;
				height: 136rpx;
				margin-top: 7rpx;
				border-radius: 10rpx;
			}
		}

		.tr {
			text-align: right;
		}

		.title {
			text-overflow: ellipsis;
			display: -webkit-box;
			-webkit-line-clamp: 2;
			-webkit-box-orient: vertical;
			display: -moz-box;
			-moz-line-clamp: 2;
			-moz-box-orient: vertical;
			overflow-wrap: break-word;
			word-break: break-all;
			white-space: normal;
			overflow: hidden;
			height: 89rpx;
			font-size: 28rpx;
		}

		.title1 {
			color: #999;
			font-size: 20rpx;
		}
	}

	.right_txt {
		font-size: 28rpx;
		flex: 1;

		.money {
			display: flex;
			justify-content: space-between;
			align-items: center;

			.computed {
				padding-top: 9rpx;

				& text {
					vertical-align: top;
					padding: 0 15rpx;
				}

				image {
					width: 42rpx;
					height: 42rpx;
				}
			}
		}
	}

	// .right_txt {
	// 	font-size: 28rpx;

	// 	.money {
	// 		display: flex;
	// 		justify-content: space-between;

	// 	}
	// }
</style>
