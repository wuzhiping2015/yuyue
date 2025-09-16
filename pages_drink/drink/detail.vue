<template>
	<view class="banner-wrap drinkdetailpoup">
		<u-popup :show="showRoomDetail" :round="12" mode="bottom" :closeOnClickOverlay="true"
			@close="showRoomDetail = false;">

			<view class="container">
				<!-- 弹窗头部 -->
				<view class="header">
					<text class="header-title">饮品详情</text>
					<u-icon name="close" size="20" @click="showRoomDetail = false"></u-icon>
				</view>

				<!-- 可滚动内容区 -->
				<scroll-view scroll-y class="content">
					<!-- 商品主图 -->
					<image class="main-image" :src="item.pictureUrl" mode="widthFix"></image>

					<!-- 商品基础信息 -->
					<view class="info-section">
						<view class="title">{{item.drinkName}}</view>
						<view class="description">{{item.remark || ''}}</view>
					</view>

					<!-- 规格选择 -->
					<view class="spec-section" v-for="(spec, index) in item.propertyList" :key="index">
						<view class="spec-title">
							{{spec.propertyName}}
							<text class="spec-hint" v-if="spec.propertyName=='加料'">(可多选)</text>
						</view>
						<view class="spec-options">
							<view class="option-tag" v-for="(option, idx) in spec.optionList" :key="idx"
								@click.stop="optaddClass(spec, option, item)"
								:class="{ 'active': ActiveClass(spec.drinkObjectDetail, option) }">
								{{option.optionName}}
								<text v-if="Nameisshow(spec, option)" class="option-price"> | ￥{{option.price}}</text>
							</view>
						</view>
					</view>
				</scroll-view>

				<!-- 底部操作栏 -->
				<view class="footer">
					<view class="price-section">
						<text class="price-symbol">￥</text>
						<text class="price-amount">{{unitPrice.toFixed(2)}}</text>
					</view>
					<view class="actions">
						<view class="quantity-selector" v-if="item.count > 0">
							<image src="@/static/images/cut-checked-icon.png" class="selector-btn"
								@click.stop="calculate('-', item)"></image>
							<text class="quantity-text">{{item.count}}</text>
							<image src="@/static/images/add-checked-icon.png" class="selector-btn"
								@click.stop="calculate('+', item)"></image>
						</view>
						<button class="add-to-cart-btn" @click.stop="addCar">加入购物车</button>
					</view>
				</view>
			</view>

		</u-popup>

	</view>
</template>

<script>
	import { getDrinkDetail, getDrinkScrapDetail } from "@/static/js/drinkMockData.js"
	
	export default {
		data() {
			return {
				/** @type {boolean} - 控制弹窗的显示与隐藏 */
				showRoomDetail: false,
				/** @type {number} - 当前轮播图索引 (此页面未使用) */
				currentNum: 0,
				/** 
				 * @type {object}
				 * @property {number} count - 商品在购物车中的数量
				 * @property {?string} remark - 商品描述
				 * @property {number} lowestPrice - 商品基础价格
				 * @property {string} drinkName - 商品名称
				 * @property {string} pictureUrl - 商品图片URL
				 * @property {?Array<object>} propertyList - 商品规格属性列表
				 */
				item: {
					count: 0,
					remark: null,
					lowestPrice: 0,
					drinkName: '',
					pictureUrl: '',
					propertyList: null,
				},
				/** @type {number} - 根据当前所选规格计算出的单位价格 */
				unitPrice: 0,
				/** @type {number} - 加入购物车时商品的总价 (此变量似乎可以优化掉) */
				addCarunitPrice: 0,
				/** @type {boolean} - 标记当前商品是否为小料 */
				isScrap: false,
				/** @type {object} - “加料”中“常规”选项的默认对象 */
				ConObje: {
					drinkPropertyId: "174521708100194314",
					isScrap: true,
					optionId: "1744500000",
					optionName: "常规",
					price: 0
				},
				/** @type {string} - “常规”选项的文本，用于逻辑判断 */
				ConTxt: '常规',
				/** @type {string} - “加料”属性的文本，用于逻辑判断 */
				feedTxt: '加料',
				/** @type {?object} - 缓存待加入购物车的商品信息 */
				detailCar2: null,
			};
		},
		methods: {
			/**
			 * @description 初始化组件，获取饮品详情并显示弹窗。
			 * @param {object} item - 从列表页传递过来的商品基本信息。
			 * @param {boolean} [type=false] - 标记是否为小料。
			 * @returns {void}
			 */
			async init(item, type) {
				// 复制并重置item对象，避免直接修改父组件状态
				let currentItem = {
					count: 0,
					drinkId: item.drinkId,
					lowestPrice: item.lowestPrice,
				};

				this.isScrap = !!type;

				try {
					const res = this.isScrap ?
						await getDrinkScrapDetail(currentItem.drinkId) :
						await getDrinkDetail(currentItem.drinkId);

					if (res.code === 200 && res.data) {
						const data = res.data;
						// 为小料数据结构做兼容处理
						if (this.isScrap) {
							data.drinkName = data.scrapName;
							data.lowestPrice = data.price + data.packPrice;
						}

						// 初始化规格属性，默认选中第一项
						if (data.propertyList) {
							data.propertyList.forEach(prop => {
								if (prop.propertyName === this.feedTxt) {
									prop.optionList.unshift(this.ConObje);
								}
								prop.drinkObjectDetail = [prop.optionList[0]];
							});
						}
						
						// 合并数据并更新到组件的item
						this.item = Object.assign({}, data, currentItem);
						this.unitPrice = data.lowestPrice || 0;
					}
				} catch (error) {
					console.error(`获取${this.isScrap ? '小料' : '饮品'}详情失败:`, error);
					this.$showToast(`获取${this.isScrap ? '小料' : '饮品'}详情失败`);
				}

				this.showRoomDetail = true;
			},

			/**
			 * @description 修改商品数量。
			 * @param {string} type - 操作类型, '+' 为增加, '-' 为减少。
			 * @param {object} data - 当前商品对象。
			 * @returns {void}
			 */
			calculate(type, data) {
				if (type === '+') {
					data.count++;
				} else if (type === '-' && data.count > 0) {
					data.count--;
				}
				// 缓存更新后的商品信息，用于加入购物车
				this.detailCar2 = { ...data, unitPrice: this.unitPrice, isScrap: this.isScrap };
			},

			/**
			 * @description 将当前选定规格的商品加入购物车。
			 * @returns {void}
			 */
			addCar() {
				if (this.item.count === 0) {
					this.calculate('+', this.item);
				}

				if (this.detailCar2) {
					this.$parent.countfun(this.detailCar2);
				} else {
					// 如果detailCar2为空，则基于当前item状态构建
					const currentItem = { ...this.item, unitPrice: this.unitPrice, isScrap: this.isScrap };
					this.$parent.countfun(currentItem);
				}
				this.showRoomDetail = false;
			},

			/**
			 * @description 检查规格选项是否应处于激活状态。
			 * @param {Array<object>} selectedOptions - 当前规格已选中的选项列表。
			 * @param {object} currentOption - 当前正在渲染的选项。
			 * @returns {boolean} - 如果当前选项被选中，则返回true。
			 */
			ActiveClass(selectedOptions, currentOption) {
				return selectedOptions.some(option => option.optionId === currentOption.optionId);
			},

			/**
			 * @description 处理用户点击规格选项的逻辑。
			 * @param {object} spec - 当前规格组 (如: { propertyName: '温度', ... })。
			 * @param {object} option - 用户点击的规格选项。
			 * @param {object} item - 当前商品对象。
			 * @returns {void}
			 */
			optaddClass(spec, option, item) {
				const selected = spec.drinkObjectDetail;
				const isSelected = selected.some(o => o.optionId === option.optionId);

				// 处理多选逻辑（如“加料”）
				if (spec.propertyName === this.feedTxt) {
					if (isSelected) {
						// 如果只剩一个选项，则不允许取消
						if (selected.length > 1) {
							const index = selected.findIndex(o => o.optionId === option.optionId);
							selected.splice(index, 1);
						}
					} else {
						// 移除“常规”选项如果它存在
						const regularIndex = selected.findIndex(o => o.optionName === this.ConTxt);
						if (regularIndex !== -1) {
							selected.splice(regularIndex, 1);
						}
						selected.push(option);
					}
					// 如果清空了所有加料，则自动选回“常规”
					if (selected.length === 0) {
						selected.push(this.ConObje);
					}
				} else { // 处理单选逻辑
					spec.drinkObjectDetail = [option];
				}

				// 如果商品已在购物车中，则更新其信息
				if (item.count > 0) {
					this.detailCar2 = { ...item, unitPrice: this.unitPrice, isScrap: this.isScrap };
				}
			},
		},
		computed: {
			/**
			 * @description 计算属性，用于判断规格选项的价格是否应该显示。
			 * @returns {function(object, object): boolean}
			 */
			Nameisshow() {
				return (spec, option) => {
					// 默认只显示“规格”和“加料”的价格
					let show = ['规格', '加料'].includes(spec.propertyName);
					// “加料”中的“常规”选项不显示价格
					if (spec.propertyName === this.feedTxt && option.optionName === this.ConTxt) {
						show = false;
					}
					return show;
				}
			},
		},
		watch: {
			/**
			 * @description 监听属性列表的变化，动态计算当前商品的总价。
			 */
			'item.propertyList': {
				handler: function(newVal) {
					if (newVal) {
						let price = 0;
						// 筛选出需要计价的属性（规格和加料）
						const priceProperties = newVal.filter(p => ['规格', '加料'].includes(p.propertyName));
						if (priceProperties.length > 0) {
							priceProperties.forEach(prop => {
								prop.drinkObjectDetail.forEach(option => {
									price += Number(option.price);
								});
							});
							this.unitPrice = price;
						} else {
							// 如果没有计价属性，则使用基础价格
							this.unitPrice = this.item.lowestPrice;
						}
					}
				},
				immediate: true,
				deep: true
			},
			/**
			 * @description 监听商品数量变化，计算总价。
			 * @note 此处的 addCarunitPrice 变量似乎与 unitPrice 功能重叠，可以考虑优化。
			 */
			'item.count': {
				handler: function(newCount) {
					if (newCount > 0) {
						this.addCarunitPrice = this.unitPrice * newCount;
					}
				},
				immediate: true,
				deep: true // 修正拼写错误 depp -> deep
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		display: flex;
		flex-direction: column;
		height: 90vh; // 占据视窗高度的90%
		background-color: #f7f7f7;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 20rpx 30rpx;
		border-bottom: 1rpx solid #eee;
		background-color: #fff;

		.header-title {
			font-size: 32rpx;
			font-weight: bold;
			color: #333;
		}
	}

	.content {
		flex: 1;
		overflow-y: auto;
		padding-bottom: 140rpx; // 为底部操作栏留出空间

		.main-image {
			width: 100%;
			display: block;
		}

		.info-section {
			padding: 30rpx;
			background-color: #fff;
			border-bottom: 1rpx solid #eee;

			.title {
				font-size: 40rpx;
				font-weight: bold;
				color: #333;
			}

			.description {
				font-size: 24rpx;
				color: #999;
				margin-top: 10rpx;
			}
		}

		.spec-section {
			padding: 30rpx;
			background-color: #fff;
			margin-top: 20rpx;

			.spec-title {
				font-size: 28rpx;
				font-weight: bold;
				color: #333;
				margin-bottom: 20rpx;

				.spec-hint {
					font-size: 24rpx;
					color: #999;
					font-weight: normal;
					margin-left: 10rpx;
				}
			}

			.spec-options {
				display: flex;
				flex-wrap: wrap;
				gap: 20rpx;

				.option-tag {
					padding: 12rpx 30rpx;
					background-color: #f3f4f6;
					border-radius: 30rpx;
					font-size: 26rpx;
					color: #333;
					transition: all 0.2s;

					&.active {
						background-color: #fff0e5;
						color: #ff8d1a;
						font-weight: bold;
					}

					.option-price {
						color: #999;
						font-size: 22rpx;
					}
				}
			}
		}
	}

	.footer {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 20rpx 30rpx;
		background-color: #fff;
		border-top: 1rpx solid #eee;
		padding-bottom: constant(safe-area-inset-bottom);
		padding-bottom: env(safe-area-inset-bottom);

		.price-section {
			display: flex;
			align-items: baseline;
			color: #ff4d4f;

			.price-symbol {
				font-size: 28rpx;
				font-weight: bold;
			}

			.price-amount {
				font-size: 44rpx;
				font-weight: bold;
			}
		}

		.actions {
			display: flex;
			align-items: center;
			gap: 20rpx;

			.quantity-selector {
				display: flex;
				align-items: center;
				gap: 20rpx;

				.selector-btn {
					width: 44rpx;
					height: 44rpx;
				}

				.quantity-text {
					font-size: 32rpx;
					font-weight: bold;
					color: #333;
				}
			}

			.add-to-cart-btn {
				padding: 0 40rpx;
				height: 80rpx;
				line-height: 80rpx;
				background: linear-gradient(90deg, #ffd01e, #ff8d1a);
				color: #fff;
				border-radius: 40rpx;
				font-size: 28rpx;
				font-weight: bold;
				border: none;
			}
		}
	}
</style>
