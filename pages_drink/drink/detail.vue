<template>
	<view class="banner-wrap drinkdetailpoup">
		<u-popup :show="showRoomDetail" :round="12" mode="bottom" :closeOnClickOverlay="true"
			@close="showRoomDetail = false;">

			<view class="notice-popup">
				<view class="title">
					饮品详情
					<image src="@/static/images/close.png" @click="showRoomDetail = false"></image>
				</view>
				<view class="shopboxScroll">
					<view class="shopDetailcom">
						<view class="box_right2">
							<view class="right_com">
								<view class="item-box">
									<view style="height:900rpx;overflow: scroll;">
										<view class="list">
											<view class="imagebox" @click.stop="handledetail(item)">
												<image :src="item.pictureUrl"></image>
											</view>
											<view class="right_txt">
												<text class="title"> {{item.drinkName}}</text>
												<view class="box_txt">
													{{item.remark || ''}}
												</view>
												<view class="money">
													<view class="mon_txt">
														<!-- <text>￥</text>
														{{unitPrice.toFixed(2)}} -->
													</view>
													<!-- <view class="carbox" @click.stop="calculate('+',item)">
														<view class="num">{{item.count}}</view> 加入购物车
													</view> -->
													<view class="computed">
														<image src="@/static/images/cut-disabled-icon.png"
															v-if="0===item.count">
														</image>
														<image src="@/static/images/cut-checked-icon.png" v-else
															@click.stop="calculate('-',item)">
														</image>
														<text>{{item.count}}</text>
														<image src="@/static/images/add-checked-icon.png"
															@click.stop="calculate('+',item)">
														</image>
													</view>
												</view>
												<!-- ,calculate('+',item); -->
												<!-- <view class="drinkaddCar" @click.stop="addCar">选好了
												</view> -->
											</view>
										</view>
										<!-- <view v-html="item.detail" style="padding: 15rpx 0  100rpx 0;"></view>
										 -->
										<!-- <rich-text :nodes="item.detail" id="box" class="boxds main_box"
											style="padding: 15rpx 0  60rpx 0 ;">
										</rich-text> -->
										<view class="detai_boxList">
											<view class="listpage" v-for="(n,t) in item.propertyList" :key="t">
												<view class="tit">
													{{n.propertyName}}
													<font class="cheakall" v-if="n.propertyName=='加料'">(可以多选哦)</font>
												</view>
												<view class="list_box">
													<view class="list" v-for="(v,i) in n.optionList" :key="i"
														@click.stop="optaddClass(n,v,item)"
														:class="{active:ActiveClass(n.drinkObjectDetail,v)}">
														{{v.optionName}}
														<text v-if="Nameisshow(n,v)">
															| ￥{{v.price}}</text>
													</view>
												</view>
											</view>
										</view>
									</view>

									<view class="detailcar">
										<view class="fixed-btn">
											<view class="left">
												<!-- <image src="@/static/images/car1.png" mode=""></image> -->
												价格：
												<text class="total"><text style="font-size: 30rpx;">￥</text>
													{{unitPrice.toFixed(2)}}</text>
											</view>
											<view class="right">
												<!-- <button class="btn" v-if="item.count == 0">选好了</button> -->
												<button class="btn btn-light" @click.stop="addCar">加入购物车
												</button>
											</view>
										</view>
									</view>
								</view>
							</view>
						</view>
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
				showRoomDetail: false,
				// 当前索引
				currentNum: 0,
				item: {
					count: '',
					remark: null,
					lowestPrice: '',
					drinkName: '',
					pictureUrl: '',
					propertyList: null,
				},
				unitPrice: 0,
				addCarunitPrice: 0,
				isScrap: false,
				ConObje: {
					drinkPropertyId: "174521708100194314",
					isScrap: true,
					optionId: "1744500000",
					optionName: "常规",
					price: 0
				},
				ConTxt: '常规',
				feedTxt: '加料',
			};
		},
		methods: {
			init(item, type) {
				// console.log(item);
				item = {
					count: 0,
					drinkId: item.drinkId,
					lowestPrice: item.lowestPrice,
				}
				// item.count = 1;
				//小料
				if (type) {
					this.isScrap = true;
					this.$http({
						url: `/fishery/drink/scrap/get-drink-scrap-by-id/${item.drinkId}`,
						method: 'get',
					}).then(res => {
						this.item = Object.assign({}, res.data, {
							count: item.count,
							drinkName: res.data.scrapName,
							lowestPrice: (res.data.price + res.data.packPrice),
							drinkTypeId: res.data.drinkTypeId
						});
						// console.log((res.data.price + res.data.packPrice), "================9999");
						this.unitPrice = (res.data.price + res.data.packPrice);
					})
				} else {
					this.isScrap = false;
					this.$http({
						url: '/fishery/drink/get-drink-detail',
						method: 'get',
						data: {
							drinkId: item.drinkId
						}
					}).then(res => {
						let listDetail = '';
						if (uni.getStorageSync("drinkdatalist")) {
							listDetail = uni.getStorageSync("drinkdatalist").find(item2 => item2.drinkId == res
								.data.drinkId
							);
						}
						// console.log(uni.getStorageSync("drinkdatalist"));
						// console.log("item44========", item);
						// console.log("res.data=======", res.data);
						// console.log('listDetail===========', listDetail);

						// console.log(res.data.propertyList, "========UUUU");
						res.data.propertyList.map(item5 => {
							if ('加料' == item5.propertyName) {
								item5['optionList'].unshift({
									drinkPropertyId: "174521708100194314",
									isScrap: true,
									optionId: "1744500000",
									optionName: "常规",
									price: 0
								});
								// console.log(item5, "========加料");
							} else {
								// console.log(item5, "========0000加料");
							}
						});
						// console.log(res.data, "=======>>.lllll");

						//回显高亮选项
						// res.data.propertyList.forEach(drinkdata => {drinkdata['drinkObjectDetail'] = [drinkdata['optionList'][0]];
						res.data.propertyList.forEach(drinkdata => {
							drinkdata['drinkObjectDetail'] = [drinkdata['optionList'][0]];
						});

						// if (item.count > 0) {
						// 	// console.log("a", "================>")
						// 	// console.log("================>", res.data.propertyList)
						// 	res.data.propertyList.forEach((drinkdata, nn) => {
						// 		drinkdata['drinkObjectDetail'] = listDetail['propertyList'][nn][
						// 			'drinkObjectDetail'
						// 		];
						// 	});
						// } else {
						// 	// console.log("b", "================>")
						// 	res.data.propertyList.forEach(drinkdata => {
						// 		drinkdata['drinkObjectDetail'] = [drinkdata['optionList'][0]];
						// 	});
						// }


						// this.item = res.data; 
						// this.item.lowestPrice = item.lowestPrice;
						res.data.count = item.count;
						res.data.lowestPrice = item.lowestPrice;
						// console.log(res.data, "======222");
						// this.item = Object.assign({}, res.data, {
						// 	count: item.count,
						// 	lowestPrice: item.lowestPrice,
						// 	// drinkObjectDetail: [],
						// });

						this.item = res.data;
						// this.item.count = 1;
						// console.log("this.item=======", this.item);
					});
				}
				this.showRoomDetail = true;
			},
			//购物数量
			calculate(type, data) {
				if (data.count >= 0) {
					data.unitPrice = this.unitPrice;
					data.isScrap = this.isScrap;
					// console.log(data, "==========数量");
					// console.log(data, this.unitPrice, "======qq");
					if ('+' === type) {
						// console.log(this.unitPrice, "=====dff");
						data = Object.assign({}, data, {
							count: data.count += 1,
							// PS:**小料 && 属性ID同步价格
							drinkId: data.drinkScrapId || data.drinkId,
							unitPrice: data.unitPrice
						});
						// this.$parent.countfun(data);
					} else {
						data = Object.assign({}, data, {
							count: data.count -= 1,
							// PS:**小料 && 属性ID同步价格
							drinkId: data.drinkScrapId || data.drinkId,
							unitPrice: data.unitPrice
						});
						// this.$parent.countfun(data);
					}
				}
				// this.showRoomDetail = false,
				// console.log("=========加减", JSON.stringify(data));
				this.detailCar2 = (data);
				// this.$parent.countfun(data);
			},
			//加入购物车
			addCar() {
				if (0 == this.item.count) {
					this.calculate('+', this.item);
					this.$parent.countfun(this.detailCar2);
				} else {
					if (this.detailCar2) {
						this.$parent.countfun(this.detailCar2);
					} else {
						this.$showToast(`系统错误`, 4000);
					}
				}
				this.showRoomDetail = false;

				// console.log(this.detailCar2, "====fff");


			},

			ActiveClass(item, t) {
				for (var i = 0, len = item.length; i < len; i++) {
					if (item[i].optionId == t.optionId) {
						return true;
					}
				}
			},
			//选择的饮品属性
			optaddClass(n, l, item) {
				let d = n.drinkObjectDetail;
				let add = n.drinkObjectDetail.some(d => d.optionId === l.optionId);
				if (n.propertyName == this.feedTxt) {
					// console.log((n));
					// console.log((l));
					// console.log(item);
					if (!add) {
						n.drinkObjectDetail.push(l);
						let sliceIndex = n.drinkObjectDetail.findIndex(d => d.optionName === this.ConTxt);
						if (-1 !== sliceIndex) {
							if (this.ConTxt !== l.optionName) {
								n.drinkObjectDetail.splice(sliceIndex, 1)
							}
							if (this.ConTxt === l.optionName) {
								n.drinkObjectDetail = [];
								n.drinkObjectDetail.unshift(this.ConObje);
							}
						}

					} else {
						//保留一个选项
						if (n.drinkObjectDetail.length != 1) {
							n.drinkObjectDetail.splice(n.drinkObjectDetail.findIndex(d => d.optionId === l.optionId), 1)
						}
					}
				} else {
					if (!add) {
						if (n.drinkObjectDetail.length >= 1) {
							n.drinkObjectDetail.shift();
						}
						n.drinkObjectDetail.push(l);
					}
				}
				//回填属性选择的价格
				item['unitPrice'] = this.unitPrice;
				if (item['count'] > 0) {
					// console.log("=========item", JSON.stringify(item));
					// this.$parent.countfun(item);
					this.detailCar2 = item;
				} else {
					// console.log(22);
				}

				// try {
				// 	n.drinkObjectDetail.forEach(item => {
				// 		if (n.propertyName == '加料') {
				// 			if (item.optionId === l.optionId) {
				// 				console.log(1);
				// 				throw Error('1111');

				// 			} else {
				// 				console.log(2);
				// 				n.drinkObjectDetail.push(l);
				// 			}
				// 			console.log(d, "=======0000");
				// 		} else {
				// 			if (item.optionId !== l.optionId) {
				// 				if (n.drinkObjectDetail.length >= 1) {
				// 					n.drinkObjectDetail.shift();
				// 				}
				// 				n.drinkObjectDetail.push(l);
				// 			} else {
				// 				console.log(l, "======4aa");
				// 			}
				// 		}
				// 	})
				// } catch (e) {
				// 	console.log(e, "======catch");
				// }

			},
		},
		computed: {
			Nameisshow() {
				return (p, t) => {
					let k = false;
					if (p.propertyName == '加料' || p.propertyName == '规格') {
						k = true;
						if ('加料' === p.propertyName && '常规' === t.optionName) {
							k = false
						}
						// console.log(p, t, "=======kkkk")
					}
					return k;
					// return ['规格', '加料'].includes(p.propertyName);
				}
			},
		},
		watch: {
			//规格，加料 小计
			'item.propertyList': {
				handler: function(n, o) {
					// console.log(n, "2");
					if (n) {
						this.unitPrice = 0;
						let p = n.filter(d => d.propertyName == '规格' || d.propertyName == '加料');
						if (p.length > 0) {
							p.forEach((item, i) => {
								item.drinkObjectDetail.forEach((item2, ii) => {
									this.unitPrice += Number(item2.price);
								})
							})
						} else {
							this.unitPrice = this.item.lowestPrice;
						}

					}
				},
				immediate: true,
				deep: true
			},
			//小计
			'item.count': {
				handler: function(n, o) {
					// console.log(n, "=====11");
					// console.log(this.unitPrice, "=====22");
					if (0 < n) {
						this.addCarunitPrice = this.unitPrice * n;
						// this.unitPrice = this.unitPrice * n;
					}
					// console.log(n, '======p');
				},
				immediate: true,
				depp: true
			}
		}
	}
</script>

<style lang="scss" scoped>
	.drinkdetailpoup {
		.notice-popup {
			max-height: 1200rpx;
		}

		.detailcar {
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

			.fixed-btn {
				& .right {
					width: auto;
				}
			}
		}

	}

	.shopboxScroll {
		overflow: auto;
		min-height: 500rpx;
	}

	.banner-wrap {
		width: 100%;
		margin: auto;

		.banner-swiper {
			height: 175px;

			.banner-swiper-item {
				border-radius: 8px;
				width: 100%;
				height: 175px;
				overflow: hidden;
			}

			.banner-swiper-img {
				display: block;
				margin: auto;
				width: 98%;
				height: 100%;
				border-radius: 8px;
			}

			.active {
				height: 88.57%;
				margin-top: 20px;
				transition: all .1s ease-in 0s;
				transform: translateY(0);
			}
		}
	}

	.box_right2 {
		flex: 1;
		padding: 18rpx 0rpx;
		overflow: scroll;
		font-size: 30rpx;

		.detailcar {}

		.list {
			margin: 0rpx 20rpx 0 0rpx;
			display: flex;
			background: #fff;


			.imagebox {
				width: 298rpx;
				height: 298rpx;
				margin-right: 16rpx;

				& image {
					width: 100%;
					height: 298rpx;
					margin-top: 7rpx;
				}
			}

			.right_txt {
				flex: 1;
				padding-top: 24rpx;

				.title {
					font-size: 32rpx;
					width: 100%;
					display: block;
					text-align: right;
					border: none;
					color: #000;
					height: 75rpx;
					line-height: 75rpx;
				}

				.drinkaddCar {
					text-align: center;
					color: #456686;
					background: #F6FBFF;
					border: 1rpx solid #456686;
					height: 72rpx;
					line-height: 66rpx;
					background: #F6FBFF;
					border-radius: 60rpx;
					padding: 0px 30rpx;
					margin-bottom: 16rpx;
					margin-top: 39rpx;
				}

				.box_txt {
					font-size: 26rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #999999;
					text-indent: 10rpx;
					max-height: 168rpx;
					display: -webkit-box;
					-webkit-line-clamp: 5;
					-webkit-box-orient: vertical;
					text-align: justify;
					overflow: hidden;
				}

				.money {
					padding-top: 20rpx;
					display: flex;
					justify-content: space-between;

					.mon_txt {
						color: #456686;
						font-size: 46rpx;

						& text {
							font-size: 28rpx;
						}
					}

					.computed {
						padding-top: 12rpx;
						display: flex;
						color: #333333;

						.carbox {
							padding: 0 11rpx;
							background: #456686;
							border-radius: 10rpx;
							color: #fff;
							position: relative;
							vertical-align: middle;
							display: inline-block;
							font-size: 24rpx;
							height: 50rpx;
							line-height: 49rpx;

							.num {
								border-radius: 50%;
								background: red;
								position: absolute;
								top: 0;
								right: 10px;
								-webkit-transform: translateY(-81%) translateX(86%);
								transform: translateY(-81%) translateX(86%);
								background-color: #f56c6c;
								border-radius: 10px;
								color: #fff;
								display: inline-block;
								font-size: 12px;
								height: 18px;
								line-height: 18px;
								padding: 0 6px;
								text-align: center;
							}
						}

						& image:first-child {
							margin-left: 20rpx;
						}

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

		}

		.detai_boxList {
			padding: 31rpx 30px 110rpx 30rpx;
			font-family: PingFangSC-Medium, PingFang SC;

			.tit {
				font-size: 28rpx;
				font-weight: 600;
				color: #000000;
				height: 70rpx;
				line-height: 70rpx;
				margin-bottom: 10rpx;

				font {
					padding-left: 5rpx;
					color: #456686;
					font-size: 24rpx;
				}
			}

			.list_box {
				font-size: 28rpx;
				font-weight: 500;
				display: flex;
				flex-wrap: wrap;

				& text {
					padding-left: 8rpx;
				}

				& .list {
					color: #000;
					height: 72rpx;
					line-height: 66rpx;
					background: #F3F4F6;
					border-radius: 60rpx;
					padding: 0px 45rpx;
					margin-bottom: 25rpx;
					border: 1rpx solid #F6FBFF;
				}

				& .list.active {
					color: #003980;
					background: #F2F6FF;
					border: 1px solid #003980;
				}
			}
		}

	}
</style>
