<template>
	<view class="personal" :style="{ paddingTop: `${navHeight}px` }">
		<nav-bar  bgImg="personal-bg.png" containerBgHeight="170"/>
		
		<view class="container">
			<view class="user-info">
				<image class="head" :src="userInfo.avatar" mode="scaleToFill"></image>
				<view class="left-content" @click="handleToInfo">
					<view class="name-box">
						<view class="name">{{ userInfo.nickName }}</view>
						<view class="phone">{{ userInfo.phonenumber }}</view>
					</view>
					<image class="arrow" src="@/static/images/new/set-icon-white.png"></image>
				</view>
			</view>
			<!-- <view class="center-box">
				<view class="item" v-for="(i, index) in navList" :key="index" @click="handleTo(i.path)">
					<image :src="i.img"></image>
					<view>{{ i.label }}</view>
				</view>
			</view> -->
			<view class="contact-us" @click="handleToOrder">
				<view class="left">
					<image src="@/static/images/new/person-icon-order.png"></image>
					<text>我的订单</text>
				</view>
				<image src="@/static/images/new/right-icon.png"></image>
			</view>
			<view class="contact-us" @click="handleToPeers">
				<view class="left">
					<image src="@/static/images/new/person-icon-peer.png"></image>
					<text>常用出行人</text>
				</view>
				<image src="@/static/images/new/right-icon.png"></image>
			</view>
			<view class="contact-us" @click="handleToMessage">
				<view class="left">
					<image src="@/static/images/new/person-icon-msg.png"></image>
					<text>联系我们</text>
				</view>
				<image src="@/static/images/new/right-icon.png"></image>
			</view>
		</view>
		
		<author-info ref="userInfo"></author-info>
	</view>
</template>

<script>
	export default {
		data() {
			return{
				navHeight: getApp().globalData.navBarHeight + getApp().globalData.statusBarHeight,
				userInfo: "",
				navList: [
					{
						img: "../../static/images/order.png",
						label: "我的订单",
						path: "/pages/order/order"
					},
					{
						img: "../../static/images/identity.png",
						label: "常用出行人",
						path: "/pages/personal/peers"
					},
					// {
					// 	img: "../../static/images/address.png",
					// 	label: "常用配送地址",
					// 	path: "/pages/personal/address"
					// },
				]
			}
		},
		
		onLoad() {},
		
		onShow() {
			if (!uni.getStorageSync('userInfo')) {
				this.$refs.userInfo.init();
				return;
			}
			if (!uni.getStorageSync('token')) {
				this.$refs.userInfo.init();
				return;
			}
			this.userInfo = uni.getStorageSync('userInfo');
		},
		
		methods: {
			// 跳转个人信息页面
			handleToInfo() {
				uni.navigateTo({
					url: "/pages/personal/info"
				});
			},
			
			// 跳转订单、出行人、地址
			handleTo(path) {
				if (path == "/pages/order/order") {
					uni.switchTab({
						url: path
					})
				}
				uni.navigateTo({
					url: path
				});
			},
			
			// 跳转订单页面
			handleToOrder() {
				uni.switchTab({
					url: "/pages/order/order"
				})
			},
			
			// 跳转常用出行人页面
			handleToPeers() {
				uni.navigateTo({
					url: "/pages/personal/peers"
				})
			},
			
			// 跳转联系我们页面
			handleToMessage() {
				uni.navigateTo({
					url: "/pages/personal/message"
				})
			}
		}
	}
</script>

<style lang="scss">
	.personal {
		position: relative;
		.nav-bar-top {
			// top: -44rpx!important;
		}
		.bg {
			width: 100%;
			position: absolute;
			// top: -44rpx;
			top: 0;
			left: 0;
			z-index: 0;
			// height: 100%!important;
			height: 650rpx !important;
		}
		.container {
			position: relative;
			padding: 0 30rpx;
			z-index: 1;
			.user-info {
				width: 100%;
				padding: 70rpx 10rpx 0 12rpx;
				display: flex;
				margin-bottom: 212rpx;
				.head {
					width: 100rpx;
					height: 100rpx;
					margin-right: 30rpx;
					border-radius: 50%;
				}
				.left-content {
					width: calc(100% - 130rpx);
					display: flex;
					justify-content: space-between;
					// align-items: center;
					.name-box {
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						color: #FFFFFF;
						.name {
							font-weight: 500;
							font-size: 36rpx;
							line-height: 50rpx;
							margin-bottom: 16rpx;
						}
						.phone {
							font-size: 26rpx;
							line-height: 32rpx;
						}
					}
					.arrow {
						width: 40rpx;
						height: 40rpx;
					}
				}
			}
			.center-box {
				height: 186rpx;
				background: #FFFFFF;
				border-radius: 16rpx;
				margin-top: 56rpx;
				display: flex;
				justify-content: space-evenly;
				.item {
					position: relative;
					width: 50%;
					// width: 33%;
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					image {
						width: 88rpx;
						height: 88rpx;
					}
					view {
						font-size: 26rpx;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						color: #666666;
					}
					&:not(:last-child)::after {
						position: absolute;
						right: 0;
						content: " ";
						height: 99rpx;
						border: 1px solid #ECF4FD;
					}
				}
			}
			.contact-us {
				height: 114rpx;
				background: #FFFFFF;
				border-radius: 10rpx;
				padding: 0 30rpx 0 24rpx;
				box-shadow: 0px 1px 22px 0px rgba(136,136,136,0.22);
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 30rpx;
				.left {
					display: flex;
					align-items: center;
					font-size: 30rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					color: #000000;
					image {
						width: 48rpx;
						height: 48rpx;
						margin-right: 22rpx;
					}
				}
				image {
					width: 14rpx;
					height: 24rpx;
				}
			}
		}
	}
</style>