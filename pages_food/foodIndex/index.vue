<template>
	<view class="shopIndex">
		<!-- 搜索 -->
		<view class="comment">
			<view class="flex2">
				<u-search placeholder="请输入关键字" @custom="shiptype" @search='shiptype' @clear="clearabled"
					v-model="keyword" :showAction="false"></u-search>
				<view @click.stop="shaoyisao">
					<image src="@/static/images/scan.png" class="WeChat2">
					</image>
				</view>
			</view>
		</view>

		<view class="fisherycomm">
			<!-- 搜索 end -->
			<!-- 购物内容区 -->
			<view class="shopbox">
				<view class="box_left">
					<view class="ol">
						<view class="li" v-for="(v,i) in listBar" :key="i" :class="{'active':i==listBaractive}"
							@click="tablist(v,i)">
							<i></i>{{v.dictLabel}}
						</view>
					</view>
				</view>
				<view class="box_right">
					<view class="right_com">
						<view v-if="foodlen==0">
							<u-empty mode="data" :icon="iconUrl" text="暂无数据">
							</u-empty>
						</view>
						<view class="list" v-else v-for="(item ,i) in foodlist" :key="i">
							<view v-if="item.isshow">
								<view class="imagebox" @click.stop="handledetail(item)">
									<image :src="item.imgPath" mode="scaleToFill"></image>
								</view>
								<view class="right_txt">
									<text class="title"> {{item.foodName}} </text>
									<view class="money">
										<view class="mon_txt"><text>￥</text>{{item.price}}<text
												class="c999">/{{item.foodUnit}}</text></view>
										<view class="computed">
											<image src="@/static/images/cut-disabled-icon.png" v-if="0===item.quantity">
											</image>
											<image src="@/static/images/cut-checked-icon.png" v-else
												@click.stop.prevent="countfun('-',item)">
											</image>
											<text>{{item.quantity}}</text>

											<image src="@/static/images/add-checked-icon.png" v-if="scanCodeIS">
											</image>
											<image src="@/static/images/add-checked-icon.png" v-else
												@click.stop.prevent="countfun('+',item)">
											</image>
										</view>
									</view>
								</view>
							</view>
						</view>
						<!-- 测试生成的二维码 -->
					</view>
				</view>
				<!-- 购物内容区  end-->
				<view class="fixed-btn">
					<view class="left" v-if="total == 0">
						<image src="@/static/images/car.png" mode=""></image>
						合计：<text class="total"> {{total}} 元</text>
					</view>
					<view class="left" v-else>
						<image src="@/static/images/car1.png" mode=""></image>
						合计：<text class="total"> {{total}} 元</text>
					</view>
					<view class="right">
						<button class="btn" v-if="total == 0">点餐</button>
						<button class="btn" v-else @click="handleorder" :class="{'btn-light':total > 0}">点餐
						</button>
					</view>
				</view>
				<!-- 合计 end-->
			</view>
			<!-- 购物详情 -->
			<Fooddetail ref="fooddetail" />
		</view>
	</view>
</template>

<script>
	import {
		BASE_URL
	} from '@/common/env.js'
	import Fooddetail from "./fooddetail.vue"
	export default {
		name: 'shopIndex',
		components: {
			Fooddetail,
		},
		data() {
			return {
				socketTask: null,
				socketRequestData: {
					msgType: "2",
					data: {
						steamshipId: uni.getStorageSync("steamshipId"), //轮船ID
						tableNo: uni.getStorageSync("scene"), //桌号
						reserveType: "0" //点餐类型 0查询购物车 1加入购物车 2移除购物车
					}
				},
				carData: {},
				imgisshow: false,
				//左侧菜单
				listBaractive: 0,
				listBar: [],
				iconUrl: 'http://cdn.uviewui.com/uview/empty/data.png',
				//搜索参数
				parts: {
					foodName: "",
					shipDictId: ""
				},
				//商品列表
				foodlist: [],
				shopdata: [],
				storagefood: [],

				keyword: '',
				pageNumber: 1,
				pageSize: 100,
				totalPage: "",
				steamshipId: uni.getStorageSync("steamshipId"),
				foodlen: 0,
				filePath: '',
				//锁定状态
				currentReserveStatus: 1,
				scanCodeIS: false,
			}
		},
		watch: {
			'parts.foodName': {
				handler(n, v) {
					this.shiptype();
				},
				deep: true,
			},
			'keyword': {
				handler(n, l) {
					setTimeout(() => {
						this.shiptype()
					}, 500)
				}
			}
		},
		onHide() {
			//当从当前A页跳转到其他页面，那么A页面处于隐藏状态
			// uni.removeStorageSync("shaoyisao");
			// uni.removeStorageSync("scene");
		},
		onUnload() {
			//当前处于A页面，点击返回按钮时，则将是A页面卸载
			uni.removeStorageSync("shaoyisao");
			uni.removeStorageSync("scene");
			// this.querycart();
			//点击返回触发
			// var url = `/fishery/wechat/foodOrder/reserve-cancel`;
			// this.$http({
			// 	url: url,
			// 	method: 'post',
			// 	data: {
			// 		steamshipId: uni.getStorageSync("steamshipId"),
			// 		tableNo: uni.getStorageSync("scene")
			// 	}
			// }).then(res => {})
			// return false;
		},
		computed: {
			//合计
			total() {
				let total = 0;
				this.foodlist.forEach((e => {
					total += Number(e.price) * Number(e.quantity)
				}))
				return total == 0 ? 0 : total.toFixed(2);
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
			// this.userInfo = uni.getStorageSync('userInfo');

			//这里也可以清除桌号
			this.listBaractive = 0;
			this.imgisshow = false;

			//购物车数据
			if (uni.getStorageSync("scene")) {
				// this.querycart();
				this.sendMsg();
			}
			//菜品分类切换
			this.pagefoodlist();
			this.getshipdictbytypes();
			//二维码***
			// this.fishCode();
			//购物车数据
			/*开启后将会情况上次选择的数量和计算价格*
			 测试要求取消，前端代码先保留着功能*/
			// uni.setStorageSync("shopdata", []);
			// this.shopdata = [];
			// this.storagefood = [];
		},

		onLoad(query) {
			if (!uni.getStorageSync('shaoyisao') == 1) {
				uni.removeStorageSync("scene");
			}
			this.listBaractive = 0;


			// this.shaoyisao();
			//链接Scoket 
			this.initWebSocket();
			//链接成功后返回的数据
			// this.socketTask.onMessage((data) => {
			// 	// console.log(typeof(data), (data), "===桌号", uni.getStorageSync("scene"), "WebSocket连接发送数据=====5");
			// 	console.log((data), "=======>链接成功返回的消息");
			// 	if (uni.getStorageSync("scene")) {
			// 		// this.querycart(); 
			// 		this.handleMsg(data);
			// 	}
			// });
			// this.socketTask.onOpen((res) => {
			// 	console.log("连接成功");
			// 	console.log(res);
			// });
			// this.socketTask.onError((res) => {
			// 	console.log(res, "连接错误,再次链接");
			// 	this.initWebSocket();
			// });
			// this.socketTask.onClose((res) => {
			// 	console.log(res, "连接关闭");
			// });

			uni.onSocketOpen(function(res) {
				console.log(res, 'WebSocket连接已打开！');
				console.log(res);
			});
			uni.onSocketError(function(res) {
				console.log(res, 'WebSocket连接打开失败，请检查！');
			});
			uni.onSocketMessage((data) => {
				console.log('收到服务器内容：', (data));
				if (uni.getStorageSync("scene")) {
					// this.querycart(); 
					this.handleMsg(data);
				}
				// console.log(JSON.parse(res.data), "=======>2");
			});
		},
		beforeDestroy() {
			this.closeSocket();
		},
		methods: {
			// 关闭websocket【离开这个页面的时候执行关闭】
			closeSocket() {
				let _slef = this;
				this.socketTask.close({
					success(res) {
						// _slef.is_open_socket = false;
						console.log("关闭成功", res)
					},
					fail(err) {
						console.log("关闭失败", err)
					}
				})
			},
			//链接Scoket
			initWebSocket() {
				console.log("w建立连接中...");
				let userId = uni.getStorageSync("userInfo").userId;
				this.socketTask = uni.connectSocket({
					url: `wss://${BASE_URL.slice(8)}/fishery/webSocket/${userId}`,
					// url: `ws://192.168.10.50:8080/fishery/webSocket/${userId}`,
					fail: () => {
						this.$showToast("通信连接失败！");
						console.log("ws连接失败");
					}
				});
			},
			//WebSocket 连接发送数据
			sendMsg() {
				// console.log(this.socketRequestData, "=======scoket发送消息");
				this.socketTask.send({
					"data": JSON.stringify(this.socketRequestData)
				});
			},
			handleMsg(data) {
				var result = JSON.parse(data.data);
				// this.currentReserveStatus = result.data.currentReserveStatus;
				if (result.code + "" === "200") {
					if (result.data) {
						// console.log("是否可以下单", result);
						this.carData = result.data;
						this.shopdata = result.data.foodList;
						this.currentReserveStatus = result.currentReserveStatus;
						// if (0 == (this.currentReserveStatus - 0)) {
						// 	console.log("1111");
						// 	this.TableTip()
						// } else {
						// 	console.log("222");
						// 	//数据比对
						// 	this.showCarData();
						// }
						this.showCarData();

					}
				} else if (result.msg) {
					this.currentReserveStatus = 0;
					this.$showToast(result.msg, 4000);
				}
			},

			showCarData() {
				/*
					1、shopdata 本地存储原数据和新数据比对，用于赋值数量 否则数量为0
				*/
				var arr1 = this.shopdata; //购物车
				if (this.foodlist) {
					this.foodlist.forEach((e) => {
						e.quantity = 0;
						if (arr1) {
							arr1.forEach((i) => {
								if (e.foodId === i.foodId) {
									e.quantity = i.quantity;
								}
							})
						}
					});
				}
			},

			TableTip() {
				uni.showToast({
					icon: 'none',
					// ${uni.getStorageSync("scene")} 桌
					title: `预定结算中，暂时无法操作！`,
					duration: 4000
				})
			},

			//切换分类 搜索
			shiptype() {
				this.foodlen = 0;
				this.foodlist.forEach((e, i) => {
					if (this.parts.shipDictId) {
						if (e.shipDictId == this.parts.shipDictId) {
							this.foodlist[i].isshow = true;
						}
						if (e.foodName.indexOf(this.keyword) != -1 && e.shipDictId == this.parts.shipDictId) {
							this.foodlist[i].isshow = true;

						} else {
							this.$set(e, 'isshow', false);

						}
					} else {
						if (e.foodName.indexOf(this.keyword) != -1) {
							this.foodlist[i].isshow = true;
						} else {
							this.$set(e, 'isshow', false);
						}
						// this.$set(e, 'isshow', true);
					}
					if (e.isshow) {
						this.foodlen += 1;
					}
				});

			},
			//扫码
			shaoyisao() {
				uni.removeStorageSync("shaoyisao");
				this.scanCodeIS = true;
				let that = this;
				uni.scanCode({
					success: (res) => {
						// console.log(res, "=======餐桌号");
						var scene;
						(res.path) ? scene = res.path.substring(res.path.indexOf('e=') + 2, res.path.length):
							scene = '餐号无效~';
						uni.setStorageSync("scene", scene);
						this.$nextTick(function() {
							// that.scanCodeIS = false;
							//购物车
							// that.querycart();
							// that.socketRequestData.msgType = '2';
							that.socketRequestData.data.tableNo = scene;
							that.socketRequestData.data.steamshipId = this.steamshipId;
							that.socketRequestData.data.reserveType = '0';
							uni.showToast({
								title: `${scene}餐桌`,
								icon: 'success',
								duration: 4000
							});
							that.scanCodeIS = false;
							//推送消息
							that.sendMsg();

						});
					},
					fail: (res) => {
						that.scanCodeIS = false;
					}
				});

			},
			//切换分类
			tablist(item, index) {
				this.listBaractive = index;
				let {
					dictLabel,
					shipDictId
				} = {
					...item
				};
				this.parts.foodName = dictLabel;
				this.parts.shipDictId = shipDictId;

			},
			//分类
			async getshipdictbytypes() {
				try {
					const { getFoodCategories } = await import("@/static/js/foodMockData.js");
					const res = await getFoodCategories({
						dictType: 1,
						steamshipId: this.steamshipId,
					});
					if (res.code === 200 && res.data) {
						this.listBar = res.data[1];
						this.listBar = [{
							shipDictId: "",
							dictLabel: "全部"
						}, ...this.listBar];
					} else {
						this.$showToast("批量根据类型查询分类错误~");
					}
				} catch (error) {
					console.error("获取菜品分类失败:", error);
					this.$showToast("获取菜品分类失败");
				}
			},
			//搜索
			searchClick() {
				this.shiptype();
			},
			clearabled() {
				this.keyword = '';
				this.shiptype();
			},
			//购物车数据
			querycart() {
				this.scanCodeIS = true;
				this.$http({
					url: '/fishery/wechat/foodOrder/query-cart',
					method: 'get',
					data: {
						steamshipId: this.steamshipId,
						tableNo: uni.getStorageSync("scene") + '',
					},
					hideErrorMessage: true,
				}).then((res) => {
					if (500 == res.code) {
						this.scanCodeIS = false;
						uni.removeStorageSync("scene");
					} else {
						uni.showToast({
							title: `${uni.getStorageSync("scene")}餐桌`,
							icon: 'success',
							duration: 4000
						});
						//餐桌锁定，重新扫码点餐****>>>
						this.currentReserveStatus = res.data.currentReserveStatus;
						this.shopdata = res.data.foodList;
						// this.shopdata = JSON.parse(JSON.stringify(res.data));
						uni.setStorageSync("shopdata", this.shopdata);
						this.scanCodeIS = false;
						//列表查询
						this.pagefoodlist();

					}
				}, (err) => {
					uni.removeStorageSync("scene");
					uni.removeStorageSync("shaoyisao");
					uni.removeStorageSync("shopdata");
					this.shopdata = [];
					// this.$showToast(err.data.msg);
					// uni.showToast({
					// 	icon: 'none',
					// 	title: err.data.msg + '===222',
					// 	duration: 4500
					// })
					this.$nextTick(() => {
						uni.showToast({
							icon: 'none',
							title: err.data.msg,
							duration: 4500
						})
						this.scanCodeIS = false;
						//列表查询
						this.pagefoodlist();
					});
					// console.log(err, "==============ccc");
				}).catch(err => {
					// console.log(err, "==============eee");
					uni.removeStorageSync("scene");
					uni.removeStorageSync("shaoyisao");
					uni.removeStorageSync("shopdata");
					this.$nextTick(() => {
						this.scanCodeIS = false;
					})
				});
			},

			//菜品分页列表查询 *切换分类
			async pagefoodlist() {
				try {
					let {
						// foodName,
						shipDictId
					} = {
						...this.parts
					};
					const { getFoodList } = await import("@/static/js/foodMockData.js");
					const res = await getFoodList({
						pageNumber: this.pageNumber, //页码
						pageSize: this.pageSize, //每页个数
						steamshipId: this.steamshipId, //轮船ID
						foodName: this.keyword,
						shipDictId, //菜品分类ID
					});
					if (res.code === 200 && res.data) {
						/*
							1、shopdata 本地存储原数据和新数据比对，用于赋值数量 否则数量为0
						*/
						var arr1 = this.shopdata; //购物车
						var arr2 = res.data.foodList; //新数组
						//这条记录好像没什么用处，先留着
						res.data.data.forEach((val) => val.quantity = 0);
						res.data.data.filter(e => {
							arr1.find(i => {
								if (e.foodId === i.foodId) {
									return e.quantity = i.quantity;
								} else {
									return e.quantity = 0;
								}
							})
						});
						this.foodlist = res.data.data;
						this.foodlen = this.foodlist.length;

						this.foodlist.forEach(item => {
							this.$set(item, "isshow", true);
						})
					} else {
						this.$showToast("商品列表错误~");
					}
				} catch (error) {
					console.error("获取菜品列表失败:", error);
					this.$showToast("获取菜品列表失败");
				}
			},

			//数量 加减
			countfun(type, data) {
				if (!uni.getStorageSync("scene")) {
					// this.$showToast(`请扫码点餐`, 4000);
					// setTimeout(() => {
					// 	this.shaoyisao();
					// }, 500)
					this.$nextTick(() => {
						this.shaoyisao();
					})
				} else {
					('-' === type) ? this.socketRequestData.data.reserveType = '2': this.socketRequestData.data
						.reserveType = '1';

					this.socketRequestData.data.foodId = data.foodId; //菜品id
					if (this.parts.shipDictId) {
						this.socketRequestData.data.shipDictId = this.parts.shipDictId; //分类id
					} else {
						delete this.socketRequestData.data.shipDictId;
					}
					//推送消息
					this.sendMsg();

				}
			},

			//详情
			handledetail(item) {
				this.$refs.fooddetail.init(item);
			},
			//点餐
			handleorder() {
				if (0 == (this.currentReserveStatus - 0)) {
					this.TableTip()
				} else {
					uni.navigateTo({
						url: '/pages_food/foodIndex/foodorder?scene=' + uni.getStorageSync("scene")
					})
				}
			}
		}

	}
</script>

<style lang="scss" scoped>
	.comment {
		background: #fff;
		padding: 8rpx 16rpx 20rpx 16rpx;

		.flex2 {
			display: flex;

			.WeChat2 {
				width: 96rpx;
				height: 72rpx;
				vertical-align: top;
				padding: 0 0rpx 0 20rpx;
			}
		}
	}

	.shopbox {
		display: flex;
		// padding: 12rpx 0rpx;
		padding-bottom: 140rpx;
		position: fixed;
		width: 100%;
		top: 2.8rem;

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
		// margin: 0 24rpx;
		padding: 18rpx 25rpx 300rpx 25rpx;
		height: 100vh;
		overflow: scroll;

		.list {
			>view {
				padding-bottom: 17rpx;
				margin-bottom: 22rpx;
				display: flex;
				font-size: 28rpx;
				// border-bottom: 1px solid #EFEFEF;
			}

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
				justify-content: space-between;

				.mon_txt {
					color: #EF2318;
					font-size: 40rpx;

					& text {
						font-size: 30rpx;
					}
				}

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
	}
</style>
