<template>
	<view class="show-room-detail">
		<u-popup :show="showRoomDetail" :round="12" mode="bottom" :closeOnClickOverlay="true" @close="showRoomDetail = false;">
			<view class="notice-popup">
				<view class="title">
					房型信息
					<image src="@/static/images/close.png" @click="showRoomDetail = false"></image>
				</view>
				<view class="content">
					<view class="swiper">
						<u-swiper :list="imgList" imgMode="aspectFill" @click="handleSwiper" @change="e => currentNum = e.current" height="176" :autoplay="false" :circular="true" indicatorStyle="right: 20rpx">
							<view slot="indicator" class="indicator-num">
								<text class="indicator-num__text">{{ currentNum + 1 }}/{{ imgList.length }}</text>
							</view>
						</u-swiper>
					</view>
					<view class="item-box">
						<view class="til">房屋信息：</view>
						<view class="box">
							<view class="left">
								<image src="@/static/images/base-icon.png" style="width: 40rpx; height: 38rpx;"></image>
							</view>
							<view class="right" v-if="roomData.buildInfos.length">
								<view class="item" v-for="(i, index) in roomData.buildInfos" :key="index">
									<image src="@/static/images/has-icon.png"></image>
									<text>{{ i }}</text>
								</view>
							</view>
							<view v-else>无</view>
						</view>
					</view>
					<view class="item-box">
						<view class="til">基本信息：</view>
						<view class="box">
							<view class="left">
								<image src="@/static/images/bath-icon.png"></image>
							</view>
							<view class="right" v-if="roomData.baseInfos.length">
								<view class="item" v-for="(i, index) in roomData.baseInfos" :key="index">
									<image src="@/static/images/has-icon.png"></image>
									<text>{{ i }}</text>
								</view>
							</view>
							<view v-else>无</view>
						</view>
					</view>
					<view class="item-box">
						<view class="til">基础设施：</view>
						<view class="box">
							<view class="left">
								<image src="@/static/images/amen-icon.png"></image>
							</view>
							<view class="right" v-if="roomData.amenities.length">
								<view class="item" v-for="(i, index) in roomData.amenities" :key="index">
									<image src="@/static/images/has-icon.png"></image>
									<text>{{ i }}</text>
								</view>
							</view>
							<view v-else>无</view>
						</view>
					</view>
					<view class="item-box">
						<view class="til">卫浴设施：</view>
						<view class="box">
							<view class="left">
								<image src="@/static/images/bath-room-icon.png"></image>
							</view>
							<view class="right" v-if="roomData.bathInfos.length">
								<view class="item" v-for="(i, index) in roomData.bathInfos" :key="index">
									<image src="@/static/images/has-icon.png"></image>
									<text>{{ i }}</text>
								</view>
							</view>
							<view v-else>无</view>
						</view>
					</view>
					<view class="item-box">
						<view class="til">配套设施：</view>
						<view class="box">
							<view class="left">
								<image src="@/static/images/food-icon.png"></image>
							</view>
							<view class="right" v-if="roomData.matchInfos.length">
								<view class="item" v-for="(i, index) in roomData.matchInfos" :key="index">
									<image src="@/static/images/has-icon.png"></image>
									<text>{{ i }}</text>
								</view>
							</view>
							<view v-else>无</view>
						</view>
					</view>
					<view class="item-box">
						<view class="til">其他：</view>
						<view class="box other-box">
							<view>{{ roomData.otherInfo ? roomData.otherInfo : "无" }}</view>
						</view>
					</view>
				</view>
				<!-- <button v-if="remindContent" class="primary" @click="showRoomDetail = false">确认，已了解</button> -->
			</view>
		</u-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				roomData: {},
				showRoomDetail: false,
				// 当前索引
				currentNum: 0,
				imgList: [],
			}
		},
		
		methods: {
			init(data) {
				this.getRoomDetail(data.roomTicketId);
			},
			
			getRoomDetail(roomTicketId) {
				this.$http({
					url: `/fishery/wechat/roomTicket/get-room-ticket-by-id/${roomTicketId}`,
					method: "get",
				}).then((res) => {
					this.roomData = res.data;
					this.imgList = res.data.imgPath.split(",");
					this.showRoomDetail = true;
				})
			},
			
			// 查看大图
			handleSwiper(e) {
				uni.previewImage({
					current: e,
					urls: this.imgList
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.show-room-detail {
	::v-deep .notice-popup {
		min-height: 500rpx;
		max-height: 1100rpx;
		.title {
			height: 90rpx;
			line-height: 90rpx;
			text-align: center;
			position: relative;
			font-size: 36rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: bold;
			color: #333333;
			border-bottom: 1px solid #E5E5E5;
			image {
				width: 25rpx;
				height: 24rpx;
				position: absolute;
				right: 38rpx;
				top: 50%;
				transform: translate(-50%, -50%);
			}
		}
		.content {
			height: 1000rpx;
			overflow: auto;
			padding: 34rpx;
			margin-bottom: 0;
			.swiper {
				margin-bottom: 30rpx;
				.indicator-num {
					padding: 2px 0;
					background-color: rgba(0, 0, 0, 0.35);
					border-radius: 100px;
					width: 35px;
					@include flex;
					justify-content: center;
					&__text {
						color: #FFFFFF;
						font-size: 12px;
				  }
				}
			}
			.item-box {
				margin-bottom: 32rpx;
				.til {
					font-size: 28rpx;
					font-weight: bold;
					color: #333333;
					line-height: 40rpx;
				}
				.box {
					font-size: 24rpx;
					font-weight: 400;
					color: #333333;
					line-height: 30rpx;
					// margin-top: 15rpx;
					padding: 36rpx 24rpx 36rpx 0;
					background: #F5F5F5;
					border-radius: 24rpx;
					display: flex;
					align-items: center;
					.left {
						width: 160rpx;
						text-align: center;
						image {
							width: 42rpx;
							height: 45rpx;
						}
					}
					.right {
						width: calc(100% - 160rpx);
						display: flex;
						flex-wrap: wrap;
						.item {
						height: 52rpx;
							display: flex;
							align-items: center;
							// margin-bottom: 18rpx;
							margin-right: 24rpx;
							image {
								width: 24rpx;
								height: 24rpx;
								margin-right: 10rpx;
							}
						}
					}
				}
				.other-box {
					padding-left: 24rpx;
				}
			}
		}
	}
}
</style>