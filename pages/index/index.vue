<template>
	<view class="fish-home-index">
		<view class="bg-box">
			<image src="@/static/images/new/home/home-bg.png" />
			<view class="notic-box">
				<u-notice-bar show-icon="true" @click.stop="noticeDefault($event)" :text="noticelist" direction="column"
				  color="#FFFFFF" bgColor="#00295C">
				</u-notice-bar>
			</view>
		</view>
		<view class="scroll-box">
			<u-scroll-list :indicator="menuList.length > 5" indicatorColor="#f3f4f6" indicatorActiveColor="#003980" indicatorStyle="bottom">
				<view class="scroll-list">
					<view class="goods-item" v-for="(item, index) in menuList" @click="handleTo(item.url)" :key="index">
						<image class="image" :src="item.thumb"></image>
						<text class="text">{{ item.price }}</text>
					</view>
				</view>
			</u-scroll-list>
		</view>
		<view class="activity-box">
			<view class="title">最新活动</view>
			<view class="tips">想你所想，每一次购买都物超所值</view>
			<view class="swiper-box">
				<!-- <u-swiper :list="newslist" showTitle :autoplay="false" circular></u-swiper> -->
				<swiper class="swiper" circular :autoplay="true" :interval="4000" :duration="500">
					<swiper-item class="item" v-for="(i, index) in newslist" :key="index">
						<video v-if="i.videoPath" :src="i.videoPath" :controls="false" :show-center-play-btn="false" @click="JumpDefault(i)"></video>
						<image v-else :src="i.imgPath" @click="JumpDefault(i)"></image>
						<view class="text">{{ i.newsName }}</view>
					</swiper-item>
				</swiper>
			</view>
		</view>
		<view class="btn" @click="handleTo('/pages_home/home/newslist')">查看更多</view>
		
		<author-info ref="userInfo"></author-info>
	</view>
</template>

<script> 
	import { fishcomment } from "../../static/js/comment.js";
	
	export default {
		data() {
			return {
				name: "fishhome",
			};
		},
		
		mixins: [fishcomment],
		
		methods: {
			UrlTobase64(url) {
				const imgData = uni.getFileSystemManager().readFileSync(url, 'base64');
				const base64 = 'data:image/jpeg;base64,' + imgData;
				return base64;
			},
			
			//活动
			JumpDefault(item) {
				uni.navigateTo({
					url: `/pages_home/home/newdetail?newsId=${item.newsId}`
				});
			},
			
			//通告
			noticeDefault(e) {
				uni.navigateTo({
					url: `/pages_home/home/annunciate?noticeId=${this.noticedata[e]['noticeId']}`
				})
			},
			
			//跳转
			handleTo(url) {
				if (url) {
					uni.navigateTo({
						url: url,
					});
				}
			},
		},
	};
</script>

<style lang="scss">
	@import "@/static/css/index.scss";
</style>