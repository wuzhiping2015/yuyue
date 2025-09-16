<template>
	<view class="fishhome">
		<view class="activity">
			<div class="list" v-for="(item, index) in newslistdata" :key="index" @click="JumpDefault(item)">
				<!-- <image :src="item.imgPath" mode="aspectFill"></image> -->
				<template v-if="item.videoPath">
					<view class="shade"></view>
					<video :src="item.videoPath" class="videoElement" :bindfullscreenchange="false" :autoplay="false" preload="auto" controls></video>
				</template>
				<template v-else>
					<image :src="item.imgPath" mode="aspectFill" />
				</template>

				<view class="txt" v-text="item.newsName"></view>
			</div>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				//活动
				newslistdata: [],
				steamshipId: uni.getStorageSync("steamshipId"),
				page: {
					pageNumber: 1, //页码
					pageSize: 10, //每页条数
				},
			}
		},
		onShow() {
			this.newslist();
		},
		methods: {
			async newslist() {
				//活动
				try {
					const { getNewsList } = await import("@/static/js/homeMockData.js");
					const res = await getNewsList({
						...this.page,
						steamshipId: this.steamshipId, //轮船ID
					});
					if (res.code === 200 && res.data) {
						this.newslistdata = res.data.data;
					} else {
						this.$showToast("最新活动~ERROR");
					}
				} catch (error) {
					console.error("获取活动列表失败:", error);
					this.$showToast("获取活动列表失败");
				}
			},
			//活动
			JumpDefault(item) {
				uni.navigateTo({
					url: `/pages_home/home/newdetail?newsId=${item.newsId}`
				});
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
