<template>
	<view class="fish-home-index">
		<view class="bg-box">
			<image src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200&h=800" mode="aspectFill" />
			<view class="notic-box">
				<u-notice-bar show-icon="true" @click.stop="noticeDefault($event)" :text="noticelist" direction="column"
				  color="#FFFFFF" bgColor="#00295C">
				</u-notice-bar>
			</view>
		</view>
		<view class="scroll-box">
			<u-scroll-list :indicator="menuList.length > 5" indicatorColor="#f3f4f6" indicatorActiveColor="#003980" indicatorStyle="bottom">
				<view class="scroll-list">
					<view class="goods-item" v-for="(item, index) in menuList" @click="handleTo(item.url)" :key="index" :class="'theme-' + (index % 5)">
						<view class="icon-container">
							<image class="image" :src="item.thumb"></image>
						</view>
						<text class="text">{{ item.price }}</text>
					</view>
				</view>
			</u-scroll-list>
		</view>
		<view class="activity-box">
			<view class="title">最新活动</view>
			<view class="tips">想你所想，每一次购买都物超所值</view>
			<view class="activity-list">
				<view class="activity-card" v-for="(activity, index) in activityList" :key="index">
					<image class="card-image" :src="activity.image" mode="aspectFill"></image>
					<view class="card-content">
						<view class="card-title">{{ activity.title }}</view>
						<view class="card-subtitle">{{ activity.subtitle }}</view>
					</view>
				</view>
			</view>
		</view>
		<view class="btn" @click="handleTo('/pages_home/home/newslist')">查看更多</view>
		
		<author-info ref="userInfo"></author-info>
	</view>
</template>

<script> 
	import { fishcomment } from "../../static/js/comment.js";
	import { activityList } from "@/mock/home/activity.mock.js";

	export default {
		data() {
			return {
				name: "fishhome",
				/** @type {Array<object>} - 最新活动列表 */
				activityList: [],
			};
		},

		onLoad() {
			// 加载静态活动数据
			this.activityList = activityList;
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