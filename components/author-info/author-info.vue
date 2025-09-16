<template>
	<view>
		<u-modal :show="userInfo.show" :title="userInfo.title" :content='userInfo.content' @confirm="handleUserConfirm" @cancel="userInfo.show = false" :showConfirmButton="true" :showCancelButton="true"></u-modal>
		<u-modal :show="loginInfo.show" :title="loginInfo.title" :content='loginInfo.content' @confirm="handleLoginConfirm" @cancel="loginInfo.show = false" confirmText="去登录" :showConfirmButton="true" :showCancelButton="true"></u-modal>
	</view>
</template>

<script>
	export default {
		data() {
			return{
				userInfo: {
					show: false,
					title: "信息授权提醒",
					content: "微信申请获取您的昵称与头像",
				},
				loginInfo: {
					show: false,
					title: "用户登录提醒",
					content: "请授权登录，以获得更好的体验",
				}
			}
		},
		
		methods: {
			init(){
				if (!uni.getStorageSync('userInfo')) {
					this.userInfo.show = true;
					return;
				}
				if (!uni.getStorageSync('token')) {
					this.loginInfo.show = true;
					return;
				}
			},
			
			// 点击确定，获取用户信息
			handleUserConfirm() {
				this.userInfo.show = false;
				uni.getUserProfile({
					desc: "微信申请获取您的昵称与头像",
					success: (res) => {
						uni.setStorageSync("userInfo", res)
						this.loginInfo.show = true;
					},
				})
			},
			
			// 登录
			handleLoginConfirm() {
				this.loginInfo.show = false;
				uni.navigateTo({
					url: "../../pages/login/login"
				});
			},
		}
	}
</script>

<style>
</style>