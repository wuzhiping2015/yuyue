<template>
	<view class="banner-wrap">
		<u-popup :show="showShopingDetail" :round="12" mode="bottom" :closeOnClickOverlay="true"
			@close="showShopingDetail = false;">
			<view class="notice-popup">
				<view class="title">
					渔货详情
					<image src="@/static/images/close.png" @click="showShopingDetail = false"></image>
				</view>
				<view class="shopboxScroll">
					<view class="swiper">
						<u-swiper :list="imgPath" @change="e => currentNum = e.current" :autoplay="false"
							indicatorStyle="right: 20px">
							<view slot="indicator" class="indicator-num">
								<text class="indicator-num__text">{{ currentNum + 1 }}/{{ imgPath.length }}</text>
							</view>
						</u-swiper>
					</view>

					<view class="shopDetailcom">
						<view class="box_right2">
							<view class="right_com">
								<view class="item-box">
									<!-- <view class="til"> {{item.goodsName}}/{{item.goodsUnit}}</view> -->
									<view class="boxHeightScroll" @click.stop="showShopingDetail=false">
										<view class="list">
											<view class="right_txt">
												<text class="title"> {{item.goodsName}}/{{item.goodsUnit}}</text>
												<view class="mon_txt"><text>￥</text>{{item.price}}</view>

											</view>
										</view>
										<!-- <view v-html="item.detail" class="boxds main_box"></view> -->
										<rich-text :nodes="item.detail" id="box" class="boxds main_box">
										</rich-text>

										<view class="money">
											<view class="mon_count">购买数量</view>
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
				showShopingDetail: false,
				// 当前索引
				currentNum: 0,
				item: {
					detail: ''
				},
				imgPath: [
					// 'https://cdn.uviewui.com/uview/swiper/swiper3.png',
					// 'https://cdn.uviewui.com/uview/swiper/swiper2.png',
					// 'https://cdn.uviewui.com/uview/swiper/swiper1.png',
				],
			};
		},
		methods: {
			init(item) {
				this.imgPath = [];
				this.item = item;
				var temp = '';
				temp = item.detail;
				const regex = new RegExp('<img', 'gi')
				let output = temp.replace(regex,
					`<img style="max-width:100%;height:auto;display:block;margin:10px 0;" mode="aspectFill" `
				);
				this.item.detail = output;
				this.imgPath = item.imgPath.split(",")

				this.showShopingDetail = true;

				// this.$http({
				// 	url: `/fishery/wechat/goods/get-goods-by-id/${item.goodsId}`,
				// 	method: "get",
				// }).then((res) => {
				// 	this.item = res.data;
				// 	console.log(res.data, "=======f");
				// 	temp = res.data.detail;

				// 	const regex = new RegExp('<img', 'gi')
				// 	let output = temp.replace(regex,
				// 		`<img style="max-width:100%;height:auto;display:block;margin:10px 0;" mode="aspectFill" `
				// 	);
				// 	this.imgPath = res.data.imgPath.split(",");
				// 	this.item.detail = output;
				// 	this.item.count = item.count;
				// 	// this.item = res.data;
				// 	// this.imgList = res.data.imgPath.split(",");
				// 	// this.showShopingDetail = true;
				// })
			},
			calculate(type, data) {
				if (data.count >= 0) {
					if ('+' === type) {
						this.$parent.countfun('+', data);
					} else {
						this.$parent.countfun('-', data);
					}
				}
			},
		}
	}
</script>

<style lang="scss" scoped>
	.shopboxScroll {
		overflow: auto;
		padding: 20rpx;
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

		.boxHeightScroll {
			padding: 15rpx 0 350rpx 0;
			height: 900rpx;
			overflow: scroll;
			padding-bottom: 120px;
		}

		.list {
			display: flex;
			background: #fff;
			padding-bottom: 15rpx;

			// margin: 10rpx;
			// box-shadow: 0 5px 5px 0 rgba(0, 0, 0, 0.2), 0 2px 4px 0 rgba(0, 0, 0, 0.19) !important;
			.imagebox {
				width: 110rpx;
				height: 110rpx;
				margin-right: 16rpx;

				& image {
					width: 100%;
					height: 108rpx;
					margin-top: 7rpx;
				}
			}
		}

		// #main_box {
		// 	color: red;
		// }

		.money {
			padding: 20rpx 0;
			display: flex;
			justify-content: space-between;
			align-items: center;

			.mon_count {
				color: #333333;
				font-size: 28rpx;

				& text {
					font-size: 30rpx;
				}
			}

			.computed {
				padding-top: 12rpx;
				display: flex;
				color: #333333;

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

		.right_txt {
			flex: 1;

			& .mon_txt {
				color: #CFA972;
				font-size: 40rpx;

				text {
					font-size: 30rpx;
				}
			}

			.title {
				font-size: 32rpx;
				width: 100%;
				display: block;
				text-align: left;
				height: 50rpx;
				line-height: 50rpx;
				margin-bottom: 20rpx;
			}
		}
	}
</style>
