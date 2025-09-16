<template>
	<view class="exchange-code">
		<view class="box">
			<!-- :rules="rules" -->
			<u-form :model="codeData" ref="codeForm" label-width="110">
				<u-form-item label="请输入兑换码" prop="code" required="true">
					<u-input v-model="codeData.code" inputAlign="right" placeholder="请输入" slot="right" border="none"></u-input>
				</u-form-item>
			</u-form>
			<view class="bottom-btn">
				<button class="primary" @click="handleConfirm">确定</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				codeData: {
					code: "",
				},
				rules: {
					code: { required: true, message: '请输入兑换码', trigger: ['blur', 'change'] },
				}
			}
		},
		
		onLoad() {},
		
		methods: {
			// 确定
			handleConfirm() {
				
			},
		},
		
	}
</script>

<style lang="scss" scoped>
.exchange-code {
	padding: 36rpx 34rpx;
	.box {
		background: #FFFFFF;
		border-radius: 24rpx;
		padding: 0 34rpx;
	}
}
</style>