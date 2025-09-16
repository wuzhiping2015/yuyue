<script>
	export default {
		globalData: {
			isIOS: null,
			navBarHeight: null,
			statusBarHeight: null,
				// navPaddingLeft: null
		},
		
		onLaunch: function() {
			console.log('App Launch')
			let that = this.globalData;
			const systemInfo = uni.getSystemInfoSync();
			const menuButton = uni.getMenuButtonBoundingClientRect();
			that.isIOS = systemInfo.system.includes('iOS');
			that.statusBarHeight = systemInfo.statusBarHeight;
			that.navBarHeight = (menuButton.top - systemInfo.statusBarHeight) * 2 + menuButton.height;
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	@import "uview-ui/index.scss";
	
	page,
	view,
	text,
	scroll-view,
	swiper-item {
		word-break: break-all;
		box-sizing: border-box;
	}
	
	page {
		height: 100%;
		// background-color: #F4F4F4;
	}
	
	page > view {
		height: 100%;
		overflow: auto;
		padding-bottom: 0;
		padding-bottom: constant(safe-area-inset-bottom);  
		padding-bottom: env(safe-area-inset-bottom);
		&.index, &.personal {
			padding-bottom: 0;
		}
	}
	
	.u-modal__content__text {
		text-align: center;
	}
</style>
