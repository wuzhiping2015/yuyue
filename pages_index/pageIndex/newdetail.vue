<template>
	<view class="fishhome">
		<view class="activity">
			<div class="list" v-html="content"></div>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				//活动
				content: undefined,
			}
		},
		onLoad(option) {
			this.Newsdetail(option.newsId)
		},
		methods: {
			Newsdetail(newsId) {
				this.$http({
					url: `/fishery/wechat/news/get-news-by-id/${newsId}`,
					method: 'get'
				}).then(res => {
					console.log(res, "==============res");
					this.content = res.data.content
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

	@import "@/static/css/index.scss";
</style>
