<template>
	<view class="banner-wrap drinkdetailpoup2">
		<u-popup :show="showdrinkCar" :round="12" mode="bottom" :closeOnClickOverlay="true"
			@close="showdrinkCar = false;">
			<view class="notice-popup">
				<view class="title">
					已选商品
					<image src="@/static/images/close.png" @click="showdrinkCar = false"></image>
				</view>
				<view class="person-box">
					<view class="remove" @click="carRmove">
						<image src="@/static/images/remove.png"> 清空</image>
					</view>
					<view class="clear"></view>
					<view style="height: 700rpx; overflow: scroll;">
						<view class="list flex" v-for='(item,i) in drinkcar2.orderDetailList' :key="i">
							<view class="imagebox">
								<image :src="item.pictureUrl"></image>
							</view>
							<view class="right_txt">
								<view class="flex">
									<view class="computed">
										<view class="drinTitle">
											{{item.drinkObjectName}}
										</view>
										<view class="detail">
											{{item.drinkObjectDetail}}
										</view>
										<view class="c999"> ￥{{Number(item.unitPrice*item.amount).toFixed(2)}}</view>
									</view>
									<view class="title2">
										<image src="@/static/images/cut-disabled-icon.png" v-if="0===item.amount">
										</image>
										<image src="@/static/images/cut-checked-icon.png" v-else
											@click.stop="calculate2('-',item)">
										</image>
										<text>{{item.amount}}</text>
										<image src="@/static/images/add-checked-icon.png"
											@click.stop="calculate2('+',item)">
										</image>

										<!-- {{item.drinkObjectName}}
								<view class="monye">￥{{item.unitPrice}}
									<text class="c999">×{{item.amount}} </text>
								</view> -->
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class=""></view>
				</view>
				<view class="fixed-btn">
					<view class="left" @click.stop="showdrinkCar=false">
						<image src="@/static/images/car1.png" mode=""></image>
						合计：<text class="total"> {{total}} 元</text>
					</view>
					<view class="right">
						<button class="btn" v-if="total == 0">去结算</button>
						<button class="btn" v-else @click="handleorder2" :class="{'btn-light':total > 0}">去结算
						</button>
					</view>
				</view>
			</view>
		</u-popup>
	</view>
</template>
<script>
	export default {
		data() {
			return {
				showdrinkCar: false,
				value: true,
				curIndex: 0,
				steamshipId: uni.getStorageSync("steamshipId"),
				// drinkdatalist: uni.getStorageSync("drinkdatalist"),
				drinkcar2: [],
			};
		},
		methods: {
			init() {
				// let drinkdatalist = this.drinkdatalist
				let carObj2 = {
					amount: '~',
					orderDetailList: []
				}
				uni.getStorageSync("drinkdatalist").forEach(item => {
					let bb2 = []
					if (item.propertyList) {
						item.propertyList.forEach(item2 => {
							item2.drinkObjectDetail.forEach(item3 => {
								// console.log(item3, "======222");
								bb2.push(item3.optionName)
							})
						})
					}
					carObj2.orderDetailList.push({
						drinkObjectName: item.drinkName,
						drinkObjectDetail: bb2.join('/'),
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
				this.drinkcar2 = carObj2;
				this.showdrinkCar = true;
			},

			//购物数量
			calculate2(type, data) {
				//    return false;		
				if (data.amount > 0) {
					// data.unitPrice = this.unitPrice;
					// data.isScrap = this.isScrap;
					// console.log(data, "======222");
					if ('+' === type) {
						// console.log(this.unitPrice, "=====dff");
						data = Object.assign({}, data, {
							count: data.amount += 1,
							// PS:**小料 && 属性ID同步价格
							drinkId: data.drinkObjectId,
							unitPrice: data.unitPrice
						});
						// this.$parent.countfun(data);
					} else {
						// this.$parent.countfun(data);	
						data = Object.assign({}, data, {
							count: data.amount -= 1,
							// PS:**小料 && 属性ID同步价格
							drinkId: data.drinkObjectId,
							unitPrice: data.unitPrice
						});
						if (0 === data.amount) {
							// console.log("111");
							// console.log(this.drinkcar2.orderDetailList)
							// console.log(this.drinkcar2.orderDetailList.length);
							if (this.drinkcar2.orderDetailList.length > 1) {
								for (var j = 0; j < this.drinkcar2.orderDetailList.length; j++) {
									// 处理小料
									if (this.drinkcar2.orderDetailList[j].isScrap) {
										if (this.drinkcar2.orderDetailList[j].drinkObjectId == data.drinkObjectId) {
											this.drinkcar2.orderDetailList.splice(j, 1);
										}
									} else {
										if (this.drinkcar2.orderDetailList[j].drinkObjectId == data.drinkObjectId && this
											.drinkcar2.orderDetailList[j].drinkObjectDetail == data.drinkObjectDetail) {
											this.drinkcar2.orderDetailList.splice(j, 1);
										}
									}
								}
								// this.drinkcar2.orderDetailList.forEach((e, i) => {
								// 	if (e.drinkObjectId == data.drinkObjectId) {
								// 		this.drinkcar2.orderDetailList.splice(i, 1);
								// 	}
								// })
							} else {
								// console.log("222");
								this.carRmove();
							}
						}

						// this.$parent.countfun(data);
					}
				} else {
					// console.log(12222);
				}
				// console.log("=========加减", (data));
				this.$parent.countfun(data);
			},
			//清空购物车
			carRmove() {
				uni.removeStorageSync("drinkdatalist");
				this.drinkcar2 = [];
				this.drinkcar2.length = 0;
				this.showdrinkCar = !true;
				this.$parent.mycarRemove();
			},

			handleorder2() {
				this.showdrinkCar = false;
				uni.navigateTo({
					url: '/pages_drink/drink/order'
				})
			},
		},
		computed: {
			//合计
			total() {
				let total = 0;
				if (this.drinkcar2.orderDetailList) {
					this.drinkcar2.orderDetailList.forEach((e => {
						total += Number(e.unitPrice) * Number(e.amount)
					}));
					this.drinkcar2.amount = total;
					return total == 0 ? 0 : total.toFixed(2);
				}
			},
		},
		watch: {
			//规格，加料 小计 
		}
	}
</script>

<style lang="scss" scoped>
	.drinkdetailpoup2 {
		.notice-popup {
			max-height: 1400rpx;
		}
	}

	.shopboxScroll {
		overflow: auto;
		min-height: 500rpx;
	}

	.banner-wrap {
		width: 100%;
		margin: auto;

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

			& image {
				width: 62rpx;
				height: 62rpx;
				margin-right: 10rpx;
				vertical-align: -22rpx;
			}

			.plac {
				font-size: 30rpx;
				font-weight: 400;
				color: #999999;
			}
		}

		.remove {
			color: #acacac;
			font-size: 27rpx;
			height: 71rpx;
			line-height: 53rpx;
			padding-bottom: 10rpx;
			text-align: right;

			& image {
				width: 32rpx;
				height: 32rpx;
				vertical-align: -6rpx;
			}
		}

		.person-box {
			padding: 30rpx 24rpx 117rpx;
		}

		.clear {
			width: 100%;
			height: 1prx;
			content: "";
			display: block;
			visibility: hidden;
			clear: both;
		}

		.list {
			display: flex;
			font-size: 28rpx;
			border-bottom: 1px solid #EFEFEF;
			padding-bottom: 17rpx;
			margin-bottom: 12rpx;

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
					margin-top: 7rpx;
					border-radius: 10rpx;
				}
			}

			.title2 {
				height: 44rpx;
				line-height: 44rpx;
				position: relative;


				& image {
					width: 44rpx;
					height: 44rpx;
				}

				& text {
					vertical-align: 10rpx;
					padding: 0 18rpx;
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
				text-align: left;
			}

			.computed {
				font-size: 24rpx;
				font-weight: 400;
				color: #666666;
				line-height: 33rpx;
				padding: 3rpx 0;
				flex: 1;

				& .drinTitle {
					font-size: 32rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #000;
				}

				& .detail {
					padding: 6rpx 0;
				}
			}
		}
	}
</style>
