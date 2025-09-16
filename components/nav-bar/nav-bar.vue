<template>
	<view class="nav-bar">
		<view class="nav-bar-top" :style="{ backgroundImage: bgImg ? `url(${UrlTobase64(`/static/images/${bgImg}`)})` : '' }">
<!-- 		<view class="nav-bar-top" :style="{ backgroundImage: bgImg ? `url(${require(`@/static/images/${bgImg}`)})` : '' }"> -->
			<view class="status-bar" :style="{ height: `${statusBarHeight}px` }" />
			<view class="head-bar" :class="{ ios: isIOS }" :style="{ height: `${navBarHeight}px`, color: color }">
				<view class="title">{{ title }}</view>
			</view>
		</view>
		
		<view v-if="bgImg" class="nav-bar-bottom bg" :style="{ height: `${bgHeight}rpx`, backgroundImage: `url(${UrlTobase64(`/static/images/${bgImg}`)})` }"></view>
<!-- 		<view v-if="bgImg" class="nav-bar-bottom bg" :style="{ height: `${bgHeight}rpx`, backgroundImage: `url(${require(`@/static/images/${bgImg}`)})` }"></view> -->
	</view>
</template>

<script>
	export default {
		props: {
			title: {
				type: String,
				default: ''
			},
			
			color: {
				type: String,
				default: '#000'
			},
			
			bgImg: {
				type: '',
				default: ''
			},
			
			containerBgHeight: {
				type: '',
				default: 0
			}
		},
		
		data() {
			return {
				isIOS: getApp().globalData.isIOS,
				navHeight: getApp().globalData.navBarHeight + getApp().globalData.statusBarHeight,
				navBarHeight: getApp().globalData.navBarHeight,
				statusBarHeight: getApp().globalData.statusBarHeight,
			}
		},
		
		computed: {
			bgHeight() {
				return Number(this.containerBgHeight) + (this.navHeight * 750 / wx.getSystemInfoSync().windowWidth)
			},
		},
		
		
		methods: {
			UrlTobase64(url) {
				const imgData = uni.getFileSystemManager().readFileSync(url, 'base64');
				const base64 = 'data:image/jpeg;base64,' + imgData;
				return base64;
			}
		}
	}
</script>

<style lang="scss">
.nav-bar {
	width: 100%;
	
	.nav-bar-bottom.bg {
		position: absolute;
		background-size: 100% auto!important;
		background-repeat: no-repeat!important;
		background-position: 100% top!important;
		z-index: 0;
	}
	.nav-bar-top {
		width: 100%;
		position: fixed;
		top: 0;
		left: 0;
		z-index: 99999;
		background-size: 100% auto!important;
		background-repeat: no-repeat!important;
		background-position: 100% top!important;
	}
	.head-bar {
		display: flex;
		align-items: center;
		padding: 0 14px;
		&.ios {
			justify-content: center;
		}
		.title {
			font-size: 16px;
		}
	}
}
</style>
