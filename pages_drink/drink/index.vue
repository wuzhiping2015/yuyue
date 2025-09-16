<template>
	<view class="drinkIndex">
		<!-- 搜索 -->
		<view class="comment">
			<u-search placeholder="请输入关键词" @custom="searchClick" @search='searchClick' @clear="clearabled"
				v-model="keyword" action-text="搜索"></u-search>
		</view>

		<view class="fisherycomm">
			<!-- 搜索 end -->
			<!-- 点餐内容区 -->
			<view class="shopbox">
				<view class="box_left">
					<view class="ol">
						<view class="li" v-for="(v,i) in listBar" :key="i" :class="{'active':i==listBaractive}"
							@click="tablist(v,i)">
							<i></i>{{v.typeName}}
						</view>
					</view>
				</view>
				<view class="box_right">
					<view class="right_com">
						<view v-if="drinkList.length==0">
							<u-empty mode="data" icon="http://cdn.uviewui.com/uview/empty/data.png" text="暂无数据">
							</u-empty>
						</view>
						<view class="list" v-else v-for="(item ,i) in drinkList" :key="i"
							@click.stop="handledetail(item)">
							<view class="imagebox">
								<image :src="item.pictureUrl"></image>
							</view>
							<view class="right_txt">
								<text class="title">
									{{item.drinkName}}
								</text>
								<view class="money">
									<view class="mon_txt"><text>￥</text>{{item.lowestPrice==null? 0 :item.lowestPrice}}
										<text>起</text>
										<!-- <text class="c999">/{{item.goodsUnit}}</text> -->
									</view>
									<view class="computed">
										<!-- <image src="@/static/images/cut-disabled-icon.png" v-if="0===item.count">
										</image> -->
										<!-- @click.stop="countfun('-',item)" -->
										<!-- <view v-show="Number(item.count)>0">
											<image src="@/static/images/cut-checked-icon.png">
											</image>
											<text>{{item.count}}</text>
											<image src="@/static/images/add-checked-icon.png">
											</image>
										</view> -->
										<!-- {{typeof item.count}} -->
										<!-- v-show="Number(item.count)==0" -->
										<view>
											<view class="txt">
												<view class="num" v-if="item.count>0">{{item.count}}
												</view>
												选规格
											</view>
										</view>
										<!-- <view class="txt">
											<view class="num" v-if="item.count>0">{{item.count}}
											</view>
											选规格
										</view> -->
									</view>
								</view>
							</view>
						</view>

					</view>
				</view>
			</view>
			<!-- 点餐内容区  end-->
			<!-- 合计 -->
			<view class="fixed-btn">
				<view class="left" v-if="total == 0">
					<image src="@/static/images/car.png" mode=""></image>
					合计：<text class="total"> {{total}} 元</text>
				</view>
				<view class="left" v-else @click="drinkCarfun">
					<image src="@/static/images/car1.png" mode=""></image>
					合计：<text class="total"> {{total}} 元</text>
				</view>
				<view class="right">
					<button class="btn" v-if="total == 0">去结算</button>
					<button class="btn" v-else @click="handleorder" :class="{'btn-light':total > 0}">去结算
					</button>
				</view>
			</view>
			<!-- 合计 end-->
		</view>
		<!-- 点餐详情 -->
		<detail ref="detail" />
		<drink-Car ref="drinkCar"></drink-Car>

	</view>
</template>

<script>
	import detail from "./detail.vue"
	import drinkCar from "./drinkCar.vue"
	export default {
		name: 'drinkIndex',
		components: {
			detail,
			drinkCar
		},
		data() {
			return {
				//购物车
				drinkCarisshow: false,

				//左侧菜单
				listBaractive: 0,
				listBar: [],
				//搜索参数
				parts: {
					drinkName: "",
					drinkTypeId: ""
				},

				//商品列表
				drinkList: [],
				drinkdatalist: [],
				storagegoods: [],
				keyword: '',
				pageNumber: 1,
				pageSize: 100,
				totalPage: "",
				steamshipId: uni.getStorageSync("steamshipId"),
			}
		},
		watch: {
			'parts.drinkName': {
				handler(n, v) {
					// console.log(n, "====ffff");
					if ('小料' == n) {
						this.drinkscraplist();
					} else {
						this.pagedrinkList();
					}
				},
				deep: true,
			},
			'total': {
				handler(n, v) {
					// console.log(n, "1111111");
					// console.log(v, "222222");
				},
				deep: true,
				immediate: true
			}

		},
		computed: {
			//合计
			total() {
				let total = 0;
				// uni.getStorageSync("drinkdatalist");
				//this.drinkList.forEach((e => {
				this.drinkdatalist.forEach((e => {
					// this.storagegoods.forEach((e => {
					total += Number(e.unitPrice) * Number(e.count)
				}))
				// console.log(total, "==========dddddddd");
				return total == 0 ? 0 : total.toFixed(2);
			}
		},
		onShow() {
			this.drinktypelist();
			setTimeout(() => {
				// console.log(this.parts.drinkName, "======fff");
				if ('小料' == this.parts.drinkName) {
					this.drinkscraplist();
				} else {
					this.pagedrinkList();
				}

			}, 1000);
			this.listBaractive = uni.getStorageSync("tabAction") || 0;
			this.parts.drinkTypeId = uni.getStorageSync("drinkTypeId") || '';
			// this.listBaractive = 0;
			//保留上次选择记录
			// uni.setStorageSync("drinkdatalist", []);
			// this.drinkdatalist =[] ||  uni.getStorageSync("drinkdatalist");
			// this.storagegoods = [];
		},
		onUnload() {
			uni.removeStorageSync('drinkdatalist');
			// console.log("========onUnload");
		},
		onLoad() {
			uni.removeStorageSync('drinkdatalist');
			uni.removeStorageSync("tabAction");
			uni.removeStorageSync("drinkTypeId");

			// console.log("========onLoad");
		},
		onHide() {
			// console.log("========onHide");
		},
		methods: {
			//搜索
			searchClick() {
				this.pagedrinkList();
			},
			clearabled() {
				this.keyword = '';
				this.pagedrinkList();
			},
			//我的购物车
			// drinkCarfun() {
			// 	this.drinkCaropen();
			// 	// this.$showToast("我的购物车");
			// },
			drinkCaropen() {
				this.drinkCarisshow = true
			},
			drinkCarclose() {
				this.drinkCarisshow = false
			},

			//切换分类
			tablist(item, index) {
				// console.log(item, index, "======fff");
				this.listBaractive = index;
				let {
					typeName,
					drinkTypeId
				} = {
					...item
				};
				this.parts.drinkName = typeName;
				this.parts.drinkTypeId = drinkTypeId;
				uni.setStorageSync("tabAction", index);
				uni.setStorageSync("drinkTypeId", drinkTypeId);


			},
			//分类
			drinktypelist() {
				this.$http({
					url: "/fishery/drink/type/page-drink-type-list",
					method: "get",
					data: {
						pageNumber: 1,
						pageSize: 20,
						steamshipId: this.steamshipId,
					},
				}).then((res) => {
					if (res.code == 200 && res.data.data) {
						this.listBar = [
							...res.data.data,
							{
								drinkTypeId: "",
								typeName: "小料"
							},
						];
					};
					//如果默认显示全部就注释下面的
					this.parts.drinkTypeId = uni.getStorageSync("drinkTypeId") || res.data.data[0].drinkTypeId;
					// console.log(this.parts.drinkTypeId, "========drinkTypeId2");
				});

			},

			//小料
			drinkscraplist() {
				this.$http({
					url: '/fishery/drink/scrap/page-drink-scrap-list',
					method: 'get',
					data: {
						pageNumber: 1,
						pageSize: 20,
						isActive: true,
						steamshipId: this.steamshipId,
					}
				}).then(item => {
					var arr1 = this.drinkdatalist; //store原数组
					// console.log(item, "====ffff");
					item.data.data.forEach((val) => val.count = 0);
					let newlist = item.data.data.map(data => {
						// data.count=0;
						return {
							drinkName: data.scrapName,
							drinkId: data.drinkScrapId, //小料ID
							lowestPrice: (data.price + data.packPrice).toFixed(2),
							pictureUrl: data.pictureUrl,
							count: data.count
						}
					});
					//轮询比对找价格
					newlist.filter(e => {
						// console.log(e, "======fff")
						// console.log(this.drinkdatalist, "=====111");
						arr1.find(i => {
							console.log(this.drinkdatalist, "=====222");
							if (e.drinkId === i.drinkId) {
								// console.log("=========111")
								return e.count = i.count;

							} else {
								// console.log("=========222")
								return e.count = 0;
							}
						});
						// let b = arr1.find(item => e.drinkId == item.drinkId);
						// console.log(b, "======1");
					});
					this.drinkList = newlist;
					this.$nextTick(() => {
						this.drinkcount();
					})
					// console.log(newlist, "=======小料5");
				})
			},

			//分页获取商品列表 *切换分类
			pagedrinkList() {
				let {
					// goodsName,
					drinkTypeId
				} = {
					...this.parts
				};
				// if (this.parts.goodsName == '全部') {
				// 	goodsName = '';
				// }
				this.$http({
					url: "/fishery/drink/page-drink-list",
					method: "get",
					data: {
						pageNumber: this.pageNumber, //页码
						pageSize: this.pageSize, //每页个数
						steamshipId: this.steamshipId, //轮船ID
						drinkName: this.keyword || '',
						drinkTypeId: drinkTypeId || '', //列ID
						isActive: true,
					},
				}).then((res) => {
					if (res.code == 200 && res.data) {
						// var arr1 = this.drinkdatalist; //store原数组
						var arr1 = uni.getStorageSync('drinkdatalist') || [];
						// console.log(arr1, "====")
						// var arr2 = res.data.data; //新数组
						let data2;
						// res.data.data.forEach((val) => val.count = 0);

						data2 = res.data.data.map(item => {
							return Object.assign({}, item, {
								count: 0
							});
						});


						// if (data2.propertyList) {
						// 	let bb = [];
						// 	// tagObjdata.drinkObjectDetail = [];
						// 	data.propertyList.forEach(item2 => {
						// 		item2.drinkObjectDetail.forEach(item3 => {
						// 			bb.push(item3.optionName);
						// 		})
						// 	});
						// 	this.$set(data2, 'drinkObjectDetail', bb.join('/'));
						// 	// data.drinkObjectDetail = bb.join('/');
						// } 

						data2.filter(e => {
							e.count = 0;
							arr1.find(i => {
								if (e.drinkId === i.drinkId) {
									// return Object.assign({}, e, {
									// 	count: i.count
									// });
									return e.count = i.count;
								} else {
									// console.log(222);
									// return Object.assign({}, e, {
									// 	count: 0
									// });
									// return e.count = 0;
								}
							})
						});
						this.drinkList = data2;
						this.$nextTick(() => {
							this.drinkcount();
						})
						// console.log(this.drinkList, "====ddd");

					} else {
						this.$showToast("分页获取商品列表~ERROR");
					}
				})
			},
			//数量 加减
			countfun(data2) {
				let data = (data2);
				// console.log(data, "详情回来的");
				//这里注意要区分小料****
				if (data.count > 0) {
					// console.log("=========222", data);
					// console.log(bool1, "=====111");
					// console.log(this.storagegoods, "=====222");
					// console.log(data, "=====222");
					// console.log("bool1=====", bool1);
					//从本地订单 罗列成订单生成的数据  用来做子订单数据对比用的
					//两个不同的数据原型绑定；同步赋值否则没法更新购物车 
					//carObj2：订单罗列成下单的数据
					let carObj2 = {
						amount: '~',
						orderDetailList: []
					}
					if (uni.getStorageSync("drinkdatalist")) {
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
						});
					}

					//上面的是购物车数据

					//这个时候是选择回来的数据 ，先拼成下单的数据格式。
					let tagObjdata = {
						drinkObjectId: data.drinkId,
						drinkName: data.drinkName,
						isActive: data.isActive,
						drinkObjectDetail: [],
						isScrap: data.isScrap,
						amount: data.count,
						pictureUrl: data.pictureUrl,
						unitPrice: data.unitPrice

					}
					if (data.propertyList) {
						let bb = [];
						tagObjdata.drinkObjectDetail = [];
						data.propertyList.forEach(item2 => {
							item2.drinkObjectDetail.forEach(item3 => {
								bb.push(item3.optionName);
							})
						});
						tagObjdata.drinkObjectDetail = bb.join('/');
					}

					// console.log(tagObjdata, "====当前选择");
					// console.log(carObj2, "====购物车数据");


					//这里处理 这个 drinkObjectDetail 数据为了下次子订单数量统计 
					if (data.propertyList) {
						let bb = [];
						// tagObjdata.drinkObjectDetail = [];
						data.propertyList.forEach(item2 => {
							item2.drinkObjectDetail.forEach(item3 => {
								bb.push(item3.optionName);
							})
						});
						this.$set(data, 'drinkObjectDetail', bb.join('/'));
						// data.drinkObjectDetail = bb.join('/');
					}

					var bool1 = this.storagegoods.some(item => item.drinkId == data.drinkId);
					let ispush = true;
					if (false === bool1) {
						// console.log(data, "====没有ID 新加一条");
						this.storagegoods.push(data);
					} else {
						// console.log(data, "====111当前选择");
						try {
							let addCar = '';
							carObj2.orderDetailList.forEach((item5, CarIndex) => {
								// console.log(item5.drinkObjectId === tagObjdata.drinkObjectId, '====ID一样么====',
								// 	item5.drinkObjectDetail === tagObjdata.drinkObjectDetail,
								// 	"==== 属性一样么======");
								// console.log(item5, "==========item5");
								// console.log(data, "==========data");

								if (item5.drinkObjectId === tagObjdata.drinkObjectId && item5
									.drinkObjectDetail === tagObjdata.drinkObjectDetail) {
									// ispush = false;
									// console.log(this.storagegoods, "========111我会进来么*****这里处理购物车子订单数量统计回显");
									this.storagegoods.forEach((e, i) => {
										// if (e.drinkId == data.drinkId) {
										if (e.drinkId == tagObjdata.drinkObjectId && e
											.drinkObjectDetail === tagObjdata.drinkObjectDetail) {
											// console.log(data.count + "==" + item5.amount);
											let count = Number(data.count) + Number(item5.amount);
											this.storagegoods[i]['count'] = count;
											// console.log(count);
											// e.count = count;
											// console.log(this.storagegoods[i]['count'], "====ffffff");
											// this.$set(e.count, 'count', count);
											// this.$set(
											//       this.queryParams,
											//       "orderStatus",
											//       this.orderStatus ? this.orderStatus.toString() : []
											//     );
											e.unitPrice = data.unitPrice;
											e.propertyList = data.propertyList;
										}
									})
									// console.log(this.storagegoods, "=======ID一样属性一样修改数量");
									throw Error(data);
								}
								//这里处理订单的累加累减
								else if (item5.drinkObjectId === data.drinkId && item5
									.drinkObjectDetail === data
									.drinkObjectDetail) {
									// ispush = false;
									// console.log(data, "========我是购物车数据回显******");
									// console.log(this.storagegoods, "我是购物车数据回显******");
									// this.storagegoods[i]['count'] = 999;

									for (var k = 0; k < this.storagegoods.length; k++) {
										//下料处理
										if (!this.storagegoods[k].isScrap) {
											if (this.storagegoods[k].drinkId == data.drinkId && this.storagegoods[
													k]
												.drinkObjectDetail === data.drinkObjectDetail) {
												this.storagegoods[k]['count'] = data.count;
												this.storagegoods[k].unitPrice = data.unitPrice;
												// this.storagegoods[k].propertyList = data.propertyList;
												this.storagegoods[k].drinkObjectDetail = data.drinkObjectDetail;
											}
										} else {
											if (this.storagegoods[k].drinkId == data.drinkId) {
												this.storagegoods[k]['count'] = data.count;
												this.storagegoods[k].unitPrice = data.unitPrice;
												// this.storagegoods[k].propertyList = data.propertyList;
												this.storagegoods[k].drinkObjectDetail = data.drinkObjectDetail;
											}
										}
									}
									// console.log(this.storagegoods, "我是购物车数据22222******");
									// this.storagegoods.forEach((e, i) => {
									// })
									// throw Error(data);
									throw Error(data);
								} else if (item5.isScrap) {
									ispush = false;
									//*处理小料 添加购物车的时候处理，有个问题，购物已经添加的时候数量累加怎么处理的，项目时间赶都没来的及回顾
									//那时怎么处理的
									//只能数量累加******************20220829
									console.log(this.storagegoods[CarIndex], "处理小料=====");
									if (item5.drinkObjectId === data.drinkId) {
										console.log(this.storagegoods[CarIndex], "=====");
										let count = Number(this.storagegoods[CarIndex].count + data.count);
										// console.log(count.toFixed(0), "=====数量");
										this.storagegoods[CarIndex].count = Number(count.toFixed(0));

									}
								} else {
									// if (data.isScrap) {
									// 	if (this.storagegoods[k].drinkId = data.drinkId) {
									// 		console.log(this.storagegoods[k], "=======ID一样 属性不一样通ID 累加一条一条");
									// 	}
									// } else {
									//*记录下，开发到后面都忘记的流程，怎么那时是什么条件在这里做了这个处理；有空后面在回顾下
									// ispush = true;
									ispush = true;
									addCar = data;
									// console.log(data, "=======ID一样 属性不一样通ID 累加一条一条");
									// }

								}
							});
							//这里是个重点项目*******
							if (ispush) {
								this.storagegoods.push(addCar);
							}
						} catch (err) {
							// console.log("会进来么++++++++++++++++++");
							// this.storagegoods.forEach((e) => {
							// 	if (e.drinkId == data.drinkId) {
							// 		e.count = data.count;
							// 		e.unitPrice = data.unitPrice;
							// 		e.propertyList = data.propertyList;
							// 	}
							// })
							// console.log(this.storagegoods, "======购物车没有当前商品新加一条商品");
						}
					}
				} else {
					// console.log("=========11------", this.storagegoods);
					// console.log("=========22------", data2);
					// this.storagegoods.forEach((e, i) => {
					// 	if (e.drinkId == data2.drinkObjectId && e
					// 		.drinkObjectDetail === data2.drinkObjectDetail) {
					// 		this.storagegoods.splice(i, 1);
					// 	}
					// })

					if (this.storagegoods.length > 1) {
						for (var j = 0; j < this.storagegoods.length; j++) {
							if (data2.count == 0) {
								if (this.storagegoods[j].drinkId == data2.drinkObjectId && this
									.storagegoods[j].drinkObjectDetail == data2.drinkObjectDetail) {
									this.storagegoods.splice(j, 1);
								}

							} else {
								// 处理小料
								if (this.storagegoods[j].isScrap) {
									if (this.storagegoods[j].drinkId == data2.drinkId) {
										this.storagegoods.splice(j, 1);
									}
								} else {
									if (this.storagegoods[j].drinkObjectId == data2.drinkObjectId && this
										.storagegoods[j].drinkObjectDetail == data2.drinkObjectDetail) {
										this.storagegoods.splice(j, 1);
									}
								}
							}
						}

					} else {
						// console.log(data2, "数量0==========");
					}
				}
				this.drinkdatalist = this.storagegoods;
				// console.log(this.storagegoods, "=====11");
				// console.log(this.drinkdatalist, "=====22");
				uni.setStorageSync("drinkdatalist", this.drinkdatalist);
				// console.log(`drinkList`, this.drinkList);
				// console.log(`drinkdatalist`, this.drinkdatalist);
				//这里也是重点，接口回来赋值只是数量回显同步，其余的价格都在本地内存
				this.drinkList.filter(e => {
					e.count = 0;
					// try {
					// } catch (err) {}
					let count = 0;
					this.drinkdatalist.forEach((t, k) => {

						// console.log(`这里回来么++++++++++++++++++`);
						if (e.drinkId === t.drinkId) {
							// return Object.assign({}, e, {
							// 	count: i.count
							// });
							count += Number(t.count);
							// console.log(t, k, count, "======我是相同ID统计数量长度");
							return e.count = count;
						} else {
							// console.log(t, k, "=====这里不处理计数量长度");
							// return Object.assign({}, e, {
							// 	count: 0
							// });
							// return e.count = i.count > 0 ? i.count : 0;
						}
					});
				});
			},
			mycarRemove() {
				// this.pagedrinkList();
				if ('小料' == this.parts.drinkName) {
					this.drinkscraplist();
				} else {
					this.pagedrinkList();
				}
				this.storagegoods = [];
				this.drinkdatalist = [];


			},

			//详情
			handledetail(item) {
				if ((`小料` === this.parts.drinkName)) {
					this.$refs.detail.init(item, 1);
				} else {
					this.$refs.detail.init(item);
				}
			},

			drinkCarfun() {
				this.$refs.drinkCar.init();
			},
			//去支付
			handleorder() {
				uni.navigateTo({
					url: '/pages_drink/drink/order'
				})
			},

			//计数
			drinkcount() {
				this.drinkList.filter(e => {
					e.count = 0;
					// try {
					// } catch (err) {}
					let count = 0;
					this.drinkdatalist.forEach((t, k) => {
						if (e.drinkId === t.drinkId) {
							// return Object.assign({}, e, {
							// 	count: i.count
							// });
							count += Number(t.count);
							// console.log(t, k, count, "======我是相同ID统计数量长度");
							return e.count = count;
						} else {
							// console.log(t, k, "=====这里不处理计数量长度");
							// return Object.assign({}, e, {
							// 	count: 0
							// });
							// return e.count = i.count > 0 ? i.count : 0;
						}
					});
				});

			}
		}

	}
</script>

<style lang="less" scoped>
	.drinkBox {
		width: 100%;
		margin: auto;

		.p20 {
			padding: 40rpx;
		}

		.remove {
			color: #333;
			font-size: 27rpx;
			height: 50rpx;
			line-height: 50rpx;
			padding-bottom: 10rpx;
			text-align: right;

			& image {
				width: 32rpx;
				height: 32rpx;
				vertical-align: -4rpx;
			}
		}
	}

	.comment {
		background: #fff;
		padding: 8rpx 16rpx 20rpx 16rpx;
	}

	.shopbox {
		display: flex;
		padding: 0 0rpx 15rpx 0;
		padding-bottom: 140rpx;
		position: fixed;
		width: 100%;
		top: 3rem;
		background: #F3F4F6;

		.box_left {
			width: 210rpx;
			// background: #fff;
			// border-top-right-radius: 19rpx;
			height: 100vh;
			overflow: scroll;

			.ol {
				font-size: 30rpx;
				height: 100%;
				overflow: scroll;
				padding-bottom: 250rpx;

				.li {
					height: 100rpx;
					line-height: 100rpx;
					text-align: left;
					color: #4d525d;
					overflow: hidden;
					text-overflow: ellipsis;
					white-space: nowrap;
					position: relative;
					text-indent: 20rpx;

					i {
						position: absolute;
						width: 6rpx;
						border-radius: 8rpx;
						height: 30rpx;
						background: #003980;
						left: 0rpx;
						top: 35rpx;
						display: none;
					}
				}

				.li.active {
					background: #fff;
					color: #003980;

					i {
						display: block;
					}
				}
			}
		}
	}

	.fixed-btn {
		.left {
			& image {
				width: 60rpx;
				height: 60rpx;
				vertical-align: -22rpx;
				margin-right: 20rpx;
			}
		}
	}

	.box_right {
		background: #fff;
		flex: 1;
		// margin: 0 0rpx 0 24rpx;
		padding: 18rpx 26rpx 300rpx 19rpx;
		height: 100vh;
		overflow: scroll;

		.list {
			display: flex;
			font-size: 28rpx;
			// border-bottom: 1px solid #EFEFEF;
			padding-bottom: 17rpx;
			margin-bottom: 12rpx;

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
		}

		.right_txt {
			flex: 1;
			font-size: 28rpx;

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
				height: 71rpx;
			}

			.money {
				display: flex;
				align-items: flex-end;
				justify-content: space-between;

				.mon_txt {
					color: #CFA972;
					font-size: 36rpx;
					position: relative;
					top: -5rpx;

					& text {
						font-size: 26rpx;
					}
				}

				.computed {
					padding-top: 15px;

					& .txt {
						vertical-align: top;
						padding: 8rpx 20px;
						background: #003980;
						border-radius: 36rpx;
						color: #fff;
						position: relative;
						vertical-align: middle;
						display: inline-block;

						.num {
							border-radius: 50%;
							
							color: #fff;
							position: absolute;
							top: 0;
							right: 10px;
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

					image {
						width: 42rpx;
						height: 42rpx;
					}
				}
			}
		}
	}
</style>
