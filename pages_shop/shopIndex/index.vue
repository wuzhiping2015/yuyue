<template>
	<view class="shopIndex">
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
							<i></i>{{v.dictLabel}}
						</view>
					</view>
				</view>
				<view class="box_right">
					<view class="right_com">

						<view v-if="shopList.length==0">
							<u-empty mode="data" icon="/static/images/empty.png" text="暂无数据">
							</u-empty>
						</view>
						<view class="list" v-else v-for="(item ,i) in shopList" :key="i">

							<view class="imagebox" @click.stop="handledetail(item)">
								<image :src="item.imgPath"></image>
							</view>
							<view class="right_txt" @click.stop="handledetail(item)">
								<text class="title"> {{item.goodsName}}</text>
								<view class="money">
									<view class="mon_txt"><text>￥</text>{{item.price}}<text
											class="c999">/{{item.goodsUnit}}</text></view>
									<view class="computed">
										<image src="@/static/images/cut-disabled-icon.png" v-if="0===item.count">
										</image>
										<image src="@/static/images/cut-checked-icon.png" v-else
											@click.stop="countfun('-',item)">
										</image>
										<text>{{item.count}}</text>
										<image src="@/static/images/add-checked-icon.png"
											@click.stop="countfun('+',item)">
										</image>
									</view>
								</view>
							</view>

						</view>

					</view>
				</view>
			</view>
			<!-- 点餐内容区  end-->
			<!-- 合计 -->
			<!-- <view class="fixed-btn">
				<view class="left">
					合计：<text class="total"> {{total}} 元</text>
				</view>
				<view class="right">
					<button class="btn" v-if="total == 0">购买</button>
					<button class="btn" v-else @click="handleorder" :class="{'btn-light':total > 0}">购买
					</button>
				</view>
			</view> -->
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
					<button class="btn" v-if="total == 0">去结算</button>
					<button class="btn" v-else @click="handleorder" :class="{'btn-light':total > 0}">去结算
					</button>
				</view>
			</view>


			<!-- 合计 end-->
		</view>
		<!-- 点餐详情 -->
		<Shopdetail ref="shopDetail" />
	</view>
</template>

<script>
	import Shopdetail from "./shopdetail.vue"
	export default {
		name: 'shopIndex',
		components: {
			Shopdetail,
		},
		data() {
			return {
				//左侧菜单
				listBaractive: 0,
				listBar: [],
				//搜索参数
				parts: {
					goodsName: "",
					shipDictId: ""
				},

				//商品列表
				shopList: [],
				shopdata: [],
				storagegoods: [],

				keyword: '',
				pageNumber: 1,
				pageSize: 100,
				totalPage: "",
				steamshipId: uni.getStorageSync("steamshipId"),
			}
		},
		watch: {
			'parts.goodsName': {
				handler(n, v) {
					this.pageshopList();
				},
				deep: true,
			},

		},
		computed: {
			//合计
			total() {
				let total = 0;
				this.storagegoods.forEach((e => {
					total += Number(e.price) * Number(e.count)
				}))
				return total == 0 ? 0 : total.toFixed(2);
			}
		},
		onShow() {
			this.pageshopList();
			this.getshipdictbytypes();
			//保留上次选择记录
			// uni.setStorageSync("shopdata", []);
			// this.shopdata = [];
			// this.storagegoods = [];
		},

		methods: {
			//切换分类
			tablist(item, index) {
				this.listBaractive = index;
				let {
					dictLabel,
					shipDictId
				} = {
					...item
				};
				this.parts.goodsName = dictLabel;
				this.parts.shipDictId = shipDictId;

			},
			//批量根据类型查询分类
			async getshipdictbytypes() {
				try {
					const { getGoodsCategories } = await import("@/static/js/shopMockData.js");
					const res = await getGoodsCategories({
						dictType: 0,
						steamshipId: this.steamshipId,
					});
					if (res.code === 200 && res.data) {
						this.listBar = res.data[0];
						this.listBar.unshift({
							shipDictId: "",
							dictLabel: "全部"
						});
					} else {
						this.$showToast("批量根据类型查询分类~ERROR");
					}
				} catch (error) {
					console.error("获取商品分类失败:", error);
					this.$showToast("获取商品分类失败");
				}
			},
			//搜索
			searchClick() {
				this.pageshopList();
			},
			clearabled() {
				this.keyword = '';
				this.pageshopList();
			},
			//分页获取商品列表 *切换分类
			async pageshopList() {
				try {
					let {
						// goodsName,
						shipDictId
					} = {
						...this.parts
					};
					const { getGoodsList } = await import("@/static/js/shopMockData.js");
					const res = await getGoodsList({
						pageNumber: this.pageNumber, //页码
						pageSize: this.pageSize, //每页个数
						steamshipId: this.steamshipId, //轮船ID
						goodsName: this.keyword,
						shipDictId, //列ID
					});
					if (res.code === 200 && res.data) {
						var arr1 = this.shopdata; //store原数组
						var arr2 = res.data.data; //新数组
						res.data.data.forEach((val) => val.count = 0);
						res.data.data.filter(e => {
							arr1.find(i => {
								if (e.goodsId === i.goodsId) {
									return e.count = i.count;
								} else {
									return e.count = 0;
								}
							})
						});
						this.shopList = res.data.data;
					} else {
						this.$showToast("分页获取商品列表~ERROR");
					}
				} catch (error) {
					console.error("获取商品列表失败:", error);
					this.$showToast("获取商品列表失败");
				}
			},
			//数量 加减
			countfun(type, data) {
				console.log(data);
				('+' === type) ? parseInt(data.count += 1): parseInt(data.count -= 1);
				if (data.count > 0) {
					var bool1 = this.storagegoods.some(item => item.goodsId == data.goodsId)
					if (false === bool1) {
						this.storagegoods.push(data);
					} else {
						//同步更新合计
						this.storagegoods.forEach((e) => {
							if (e.goodsId == data.goodsId) {
								e.count = data.count;
							}
						})
					}
				} else {
					this.storagegoods.forEach((e, i) => {
						if (e.goodsId == data.goodsId) {
							this.storagegoods.splice(i, 1);
						}
					})
				}
				this.shopdata = JSON.parse(JSON.stringify(this.storagegoods));
				uni.setStorageSync("shopdata", this.shopdata);
			},

			//详情
			handledetail(item) {
				this.$refs.shopDetail.init(item);
			},
			//购买
			handleorder() {
				uni.navigateTo({
					url: '/pages_shop/shopIndex/shoporder'
				})
			}
		}

	}
</script>

<style lang="less" scoped>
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
							background: red;
							color: #fff;
							position: absolute;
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
