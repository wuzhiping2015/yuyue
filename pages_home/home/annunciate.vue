<template>
	<!-- 通告 -->
	<view class="fishhome">
		<u-icon name="arrow-upward" color="#2979ff" size="28" class="goTop" @click="goTop" v-if="setData"></u-icon>
		<view class="title" v-text="annunciateData.noticeName">
		</view>
		<view class="comment" v-if="boxShow">
			<view v-if="boxshow2">
				<text>停止预定时间：{{ stopTime }}</text>
			</view>
			<rich-text :nodes="annunciateData.content" id="box" class="boxds main_box"></rich-text>
		</view>
		<view class="comment" style="text-align: center;padding: 30rpx;" v-else>

			<view>暂无内容~</view>
			<image src="@/static/images/notice-icon.png" style="width:100rpx;height: 100rpx; margin:0rpx auto"></image>
		</view>

	</view>
</template>
ss
<script>
	export default {
		data() {
			return {
				//活动
				annunciateData: {
					noticeName: '',
					content: ''
				},
				stopTime: "",
				setData: false,
				boxShow: true,
				boxshow2: true,
			}
		},
		// 获取滚动条当前位置
		onPageScroll: function(e) {
			if (e.scrollTop > 300) {
				this.setData = true;
			} else {
				this.setData = false;
			}
		},
		onShow() {
			uni.setNavigationBarTitle({
				title: '通告详情'
			});

			var that = this;
			//获取元素
			var query = wx.createSelectorQuery();
			//获取内容高度
			query.select('.main_box').boundingClientRect();
			//获取轮播图
			// query.select('#swiper_box').boundingClientRect();
			// //分类导航
			// query.select('#type_nav_list').boundingClientRect();
			//获取完回掉
			query.exec(function(res) {
				console.log(res, "========dddd");
				//res就是 所有标签为mjltest的元素的信息 的数组
				//取高度
				// that.setData({
				//     recommend_height:res[0].height -(res[1].height+res[2].height)
				// })
			});

		},
		onLoad(option) {
			this.Newsdetail(option.noticeId)
		},
		methods: {
			Newsdetail(noticeId) {
				this.$http({
					url: `/fishery/wechat/notice/get-notice-by-id/${noticeId}`,
					method: 'get'
				}).then(res => {
					this.stopTime = `${res.data.startTime} - ${res.data.endTime}`;
					if (res.data.stopReserve.includes("0")) {
						this.boxshow2 = false;
					}
					var temp = '';
					temp = res.data.content;

					const regex = new RegExp('<img', 'gi')
					let output = temp.replace(regex,
						`<img style="max-width:100%;height:auto;display:block;margin:10px 0;" mode="aspectFill" `
					);

					if (11 == output.trim().length) {
						this.boxShow = false;
					}
					this.annunciateData.content = output;
					this.annunciateData.noticeName = res.data.noticeName

				})
			},


			goTop() {
				if (uni.pageScrollTo) {
					uni.pageScrollTo({
						scrollTop: 0,
						duration: 0
					})
				} else {
					uni.showModal({
						title: '提示',
						content: '当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。'
					})
				}
			},

		}
	}
</script>

<style lang="scss" scoped>
	page>view {
		height: auto;
	}

	.fishhome {
		color: #666;
		position: relative;
		background: #fff;
		border-radius: 20rpx;
		margin: 30rpx 23rpx 23rpx 23rpx;
		padding: 25rpx;
		font-size: 28rpx;

		::v-deep .u-icon--right.data-v-172979f2 {
			position: fixed;
			bottom: 50rpx;
			right: 30rpx;

			.u-icon__icon.data-v-172979f2 {
				color: #fff !important;
				background: #5a5a5a;
				padding: 10rpx;
				border-radius: 50%;
			}
		}

		.title {
			font-size: 36rpx;
			color: #000;
			text-align: center;
			margin-bottom: 28rpx;
		}

		.comment {
			text-indent: 59rpx;
			line-height: 50rpx;
		}
	}
</style>
