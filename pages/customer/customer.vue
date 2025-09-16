<template>
	<view class="customer-container">
		<view class="bg">
			<image src="@/static/images/new/customer-bg.png" />
		</view>
		<view class="container">
			<image src="@/static/images/new/customer-icon.png" />
			<view class="text">
				<text>如有问题</text>
				<br/>
				<text>请拨打人工客服电话</text>
			</view>
			<view class="btn-box">
				<button class="btn1" @click="handleShowPhone">立即拨打</button>
				<button class="btn2" size='default' open-type="contact" bindcontact="handleContact" session-from="sessionFrom">在线客服会话</button>
			</view>
		</view>
		<!-- 拨打电话 -->
		<u-action-sheet title="客服电话" :show="show" @close="show = false" round="12">
			<view class="phone-content">
				<view class="number">{{ hotline }}</view>
				<button class="primary" @click="handlePhone">拨打</button>
			</view>
		</u-action-sheet>

		<author-info ref="userInfo"></author-info>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				show: false,
				// 客服电话
				hotline: "",
			}
		},

		onShow() {
			if (!uni.getStorageSync('userInfo')) {
				this.$refs.userInfo.init();
				return;
			}
			if (!uni.getStorageSync('token')) {
				this.$refs.userInfo.init();
				return;
			}
		},

		methods: {

			handleContact(e) {
				console.log(e);
			},

			// 拨打电话弹窗
			handleShowPhone() {
				this.hotline = uni.getStorageSync("hotline");
				this.show = true;
			},

			// 拨打电话
			handlePhone() {
				this.show = false;
				uni.makePhoneCall({
					phoneNumber: this.hotline
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.customer-container {
		background: #F3F4F6;
		padding: 0;
		.bg {
			width: 100%;
			height: 422rpx;
			image {
				width: 100%;
				height: 100%;
			}
		}
		.container {
			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 78rpx 90rpx 0;
			image {
				width: 390rpx;
				height: 252rpx;
			}
			.text {
				text-align: center;
				font-size: 36rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #003980;
				line-height: 50rpx;
				margin: 52rpx 0 48rpx 0;
			}
			.btn-box {
				button {
					width: 570rpx;
					height: 92rpx;
					border-radius: 46rpx;
					font-size: 32rpx;
					font-family: PingFangSC-Regular, PingFang SC;
					font-weight: 400;
					line-height: 92rpx;
					margin-bottom: 48rpx;
				}
				.btn1 {
					border: 1rpx solid #003980;
					color: #003980;
				}
				.btn2 {
					background: #003980;
					color: #FFFFFF;
				}
			}
		}
		.phone-content {
			height: 475rpx;
			border-top: 1px solid #E5E5E5;
			padding-top: 138rpx;
			.number {
				font-size: 42rpx;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				color: #333333;
				margin-bottom: 150rpx;
			}
		}
		::v-deep .u-icon__icon {
			margin-top: 0 !important;
		}
	}
</style>
