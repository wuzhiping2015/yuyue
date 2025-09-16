<template>
	<view class="fishhome">
		<u-icon name="arrow-upward" color="#2979ff" size="28" class="goTop" @click="goTop" v-if="setData"></u-icon>
		<view class="title" v-text="newData.newsName">
		</view>
		<view class="comment">
			<video :src="newData.videoPath" v-if="newData.videoPath" class="videoElement" autoplay
				webkit-playsinline="true" autoplay="autopaly" ref="voidplay" playsinline="true"
				x5-video-player-type='h5-page'></video>
			<!-- 	<video class="videoElement" controls v-if="dataForm.videoPath">
				<source :src="newData.videoPath" type="video/mp4">
				<source :src="newData.videoPath" type="video/ogg">
				<source :src="newData.videoPath" type="video/webm">
				您的手机不支持当前视频浏览
			</video> -->
			<image :src="newData.imgPath" v-if="newData.imgPath"></image>
			<rich-text :nodes="newData.content"></rich-text>
		</view>
	</view>
</template>

<style lang="scss" scoped>
	.videoElement {
		object-fit: fill;
		height: 400rpx;
		width: 100%;
	}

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
	}
</style>

<script>
	export default {
		data() {
			return {
				//活动
				newData: {
					newsName: '',
					content: '',
					videoPath: '',
				},
				setData: false,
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
		onLoad(option) {
			this.Newsdetail(option.newsId);
			// document.addEventListener("touchstart", function() {
			// 	this.$refs.voidplay.play();
			// });
		},
		onShow() {
			// document.addEventListener("touchstart", function() {
			// 	this.$refs.voidplay.play();
			// });
		},
		methods: {
			async Newsdetail(newsId) {
				try {
					const { getNewsDetail } = await import("@/static/js/homeMockData.js");
					const res = await getNewsDetail(newsId);
					if (res.code === 200 && res.data) {
						var temp = '';
						temp = res.data.newsContent;
						const regex = new RegExp('<img', 'gi')
						let output = temp.replace(regex,
							`<img style="max-width:100%;height:auto;display:block;margin:10px 0;" mode="aspectFill" `
						);
						this.newData.content = output;
						this.newData.newsName = res.data.newsName;
						this.newData.videoPath = res.data.videoPath;
						this.newData.imgPath = res.data.imgPath;
					} else {
						this.$showToast("获取活动详情失败");
					}
				} catch (error) {
					console.error("获取活动详情失败:", error);
					this.$showToast("获取活动详情失败");
				}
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
