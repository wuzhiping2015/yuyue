<template>
	<view class="room-person-fill">

		<view class="person-box">
			<view class="list flex" v-for='(item,i) in drinkcar.orderDetailList' :key="i">
				<view class="imagebox">
					<image :src="item.pictureUrl"></image>
				</view>
				<view class="right_txt">
					<view class="title2">
						{{item.drinkObjectName}}
						<view class="monye">￥{{item.unitPrice.toFixed(2)}}
							<text class="c999">×{{item.amount}} </text>
						</view>
					</view>
					<view class="computed">
						{{item.drinkObjectDetail}}
						<view class="title c999"> ￥{{item.sumPrice.toFixed(2)}}</view>
					</view>
				</view>
			</view>
			<view class="left c33">
				合计：<text class="total">￥ {{total}} 元</text>
			</view>
		</view>

		<view class="fixed-btn">
			<view class="left">
				订单总额：<text class="total"> {{total}}元 </text>
			</view>
			<view class="right">
				<button class="btn" @click="handleConfirm" :class="{'btn-light':total > 0}">去支付
				</button>
			</view>
		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {
				value: true,
				curIndex: 0,
				steamshipId: uni.getStorageSync("steamshipId"),
				drinkdatalist: uni.getStorageSync("drinkdatalist"),
				drinkcar: [],
			}
		},
		onLoad(option) {
			// this.roomData = JSON.parse(decodeURIComponent(option.roomData))
		},
		onReady() {
			// 微信小程序需要用此写法
			// this.$refs.datetimePicker.setFormatter(this.formatter)
		},

		onShow() {
			// let drinkdatalist = this.drinkdatalist
			let newObj = {
				amount: '~',
				orderDetailList: []
			}
			this.drinkdatalist.forEach(item => {
				let bb = []
				if (item.propertyList) {
					console.log(item.propertyList, "==========00");
					item.propertyList.forEach(item2 => {
						item2.drinkObjectDetail.forEach(item3 => {
							// console.log(item3, "==========11");
							bb.push(item3.optionName)
						})
					})
				}
				newObj.orderDetailList.push({
					drinkObjectName: item.drinkName,
					drinkObjectDetail: bb.join('/'),
					// isScrap: item.propertyList ? true : false,
					isScrap: item.isScrap,
					drinkObjectId: item.drinkId,
					unitPrice: item.unitPrice,
					amount: item.count,
					pictureUrl: item.pictureUrl,
					sumPrice: Number(item.unitPrice) * Number(item.count),
				});
			})
			// console.log(newObj)
			this.drinkcar = newObj;
		},
		onUnload() {

		},
		computed: {
			//合计
			total() {
				let total = 0;
				if (this.drinkcar.orderDetailList) {
					this.drinkcar.orderDetailList.forEach((e => {
						total += Number(e.unitPrice) * Number(e.amount)
					}));
					this.drinkcar.amount = total;
					return total == 0 ? 0 : total.toFixed(2);
				}
			},
		},

		methods: {
			// 确定并生成订单
			handleConfirm() {
				if (this.total > 0) {
					// this.drinkcar.orderDetailList.map(item => delete item.pictureUrl);
					this.drinkcar.steamshipId = this.steamshipId;
					this.$http({
						url: "/fishery/order/add-drink-order",
						method: "post",
						data: this.drinkcar,
					}).then((res2) => {
						if (res2.code == 200 && res2.data) {
							// console.log(res, "======000");
							// console.log(this.drinkcar, "======111");
							// 微信支付 
							let orderId = res2.data;

							this.$http({
								url: "/fishery/wechat/order/prepay",
								method: "post",
								data: {
									orderId: res2.data
								},
							}).then((res) => {
								if (res.code == 200 && res.data) {
									let that = this;
									uni.requestPayment({
										provider: 'wxpay',
										timeStamp: res.data.timeStamp,
										nonceStr: res.data.nonceStr,
										package: res.data.packageValue,
										signType: res.data.signType,
										paySign: res.data.paySign,
										success: function(res) {

											uni.setStorageSync('tabsIndex', 5);
											uni.setStorageSync('orderType', 4);
											// uni.StorageSync('orderStatusList', []);
											uni.removeStorageSync('drinkdatalist');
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
													orderId: orderId
												}
											}).then(res => {
												uni.setStorageSync('tabsIndex', 5);
												uni.setStorageSync('orderType', 4);
												uni.removeStorageSync('drinkdatalist');
												that.$showToast("已取消支付");
												setTimeout(() => {
													uni.switchTab({
														url: '/pages/order/order'
													})
												}, 600)
											});
										}
									})
								} else {
									this.$showToast(res.code);
								}
							})

							// url: "/pages_drink/drink/orderInfo?orderInfo=" + encodeURIComponent(this.drinkcar,(res.data))
							// uni.navigateTo({
							// 	url: "/pages_drink/drink/orderInfo?orderId=" + res.data
							// })

							// uni.navigateTo({url:'/pages/setSeal/index?seal='+encodeURIComponent(JSON.stringify(seal))+"&cStorageModel"+encodeURIComponent(JSON.stringify(cStorageModel))})

						}
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	::v-deep .u-form-item__body.data-v-5e7216f1 {
		position: relative;
	}

	::v-deep textarea {
		text-align: right;
	}

	::v-deep .u-textarea__field.data-v-81cd9d32 {
		color: #303133;
		font-size: 31rpx;
	}

	.room-person-fill {
		padding-bottom: 145rpx;
	}

	.person-box {
		padding-top: 25rpx;
	}

	.expressway {
		background: #F5F5F5;
		border-radius: 24px;
		color: #999;
		width: 102rpx;
		// width: 185rpx;
		font-size: 24rpx;
		display: flex;
		align-items: center;
		justify-content: space-evenly;

		& text {
			border-radius: 60rpx;
			padding: 8rpx 21rpx;
		}

		.active {
			background-color: #456686;
			color: #fff;
			border-radius: 60rpx;
		}
	}

	.c33 {
		color: #999 !important;
		padding-top: 20rpx;
		text-align: right;
		border-top: 1px solid #EFEFEF;

		.total {
			color: #000;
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

	.list {
		display: flex;
		font-size: 28rpx;
		margin-bottom:40rpx;
		.flex {
			display: flex;
		}

		.imagebox {
			width: 138rpx;
			height: 138rpx;
			margin-right: 16rpx;

			& image {
				width: 100%;
				height: 138rpx;
				border-radius: 10rpx;
			}
		}

		.title2 {
			text-overflow: ellipsis;
			display: -webkit-box;
			-webkit-line-clamp: 1;
			-webkit-box-orient: vertical;
			display: -moz-box;
			-moz-line-clamp: 1;
			-moz-box-orient: vertical;
			overflow-wrap: break-word;
			word-break: break-all;
			white-space: normal;
			overflow: hidden;
			font-size: 32rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #000;
			line-height: 45rpx;
			position: relative;
			padding-right: 106rpx;

			.monye {
				position: absolute;
				/* left: 0px; */
				right: 0px;
				top: 0rpx;
			}
		}

		.title1 {
			color: #999;
			font-size: 20rpx;
		}

	}

	.right_txt {
		font-size: 28rpx;
		flex: 1;

		.c999 {
			font-size: 25rpx;
		}

		.computed {
			font-size: 24rpx;
			font-weight: 400;
			color: #666666;
			line-height: 33rpx;
			padding: 3rpx 0;
		}

	}
</style>
