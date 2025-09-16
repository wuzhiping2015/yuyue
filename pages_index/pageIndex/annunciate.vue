<template>
	<!-- 通告 -->
	<view class="fishhome">
		<view class="title">

		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				//活动
				annunciateData: undefined,
			}
		},

		onLoad(option) {
			this.Newsdetail(option.noticeId)
		},
		onShow() {
		
		},
		methods: {
			Newsdetail(noticeId) {
				this.$http({
					url: `/fishery/wechat/notice/get-notice-by-id/${noticeId}`,
					method: 'get'
				}).then(res => {
					console.log(res, "==============res");
					this.annunciateData = res.data.content
					// console.log(res);
				})
			},
		}
	}
</script>

<style lang="scss">
	.fishhome {
		position: relative;
		padding: 30rpx 23rpx 23rpx 23rpx;
	}
</style>
