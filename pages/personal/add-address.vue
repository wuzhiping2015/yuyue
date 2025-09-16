<template>
	<view class="add-address">
		<view class="box">
			<u-form :model="addressInfo" ref="addressInfoForm" :rules="rules" label-width="120">
				<u-form-item label="收货人姓名" prop="name" required="true" borderBottom>
					<u-input v-model="addressInfo.name" inputAlign="right" placeholder="请输入收货人姓名" slot="right" border="none"></u-input>
				</u-form-item>
				<u-form-item label="收货人手机号" prop="phone" required="true" borderBottom>
					<u-input v-model="addressInfo.phone" inputAlign="right" placeholder="请输入11位手机号" maxlength="11" slot="right" border="none"></u-input>
				</u-form-item>
				<u-form-item label="所在地区" prop="provinceCode" required="true" borderBottom>
					<pick-regions :defaultRegion="defaultRegionCode" @getRegion="handleGetRegion">
						<view class="pick-text selected" v-if="regionName">{{ regionName }}</view>
						<view class="pick-text" v-else>点击选择省市区</view>
					</pick-regions>
				</u-form-item>
				<u-form-item label="详细地址" prop="address" required="true">
					<u-input v-model="addressInfo.address" inputAlign="right" placeholder="请输入详细地址" slot="right" border="none"></u-input>
				</u-form-item>
			</u-form>
		</view>
		<view class="bottom-btn">
			<button class="primary" @click="handleSave">保存</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				addressInfo: {
					name: "",
					phone: "",
					provinceCode: "",
					cityCode: "",
					districtCode: "",
					address: "",
				},
				region:[],
				// 默认显示厦门市
				defaultRegionCode:'350201',
				rules: {
					name: { required: true, message: '请输入收货人姓名', trigger: ['blur', 'change'] },
					phone: { required: true, message: '请输入11位手机号', trigger: ['blur', 'change'] },
					address: { required: true, message: '请输入详细地址', trigger: ['blur', 'change'] },
				}
			}
		},
		
		onLoad() {},
		
		computed:{
			regionName(){
				// 转为字符串
				return this.region.map(item=>item.name).join(' ')
			},
		},
		
		methods: {
			// 获取选择的地区
			handleGetRegion(region){
			  this.region = region;
				this.addressInfo.provinceCode = region[0].code;
				this.addressInfo.cityCode = region[1].code;
				this.addressInfo.districtCode = region[2].code ? region[2].code : "";
			},
			
			// 保存
			handleSave() {
				this.$refs.addressInfoForm.validate().then(res => {
					if (!this.addressInfo.provinceCode) {
						return this.$showToast("请选择地区")
					}
					this.$http({
						url: "/fishery/wechat/address/add-address",
						data: this.addressInfo,
					}).then((res) => {
						if (res.code == 200) {
							this.$showToast("操作成功");
							setTimeout(() => {
								uni.navigateBack({
									delta: 1
								});
							}, 500)
						}
					})
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.add-address {
	padding: 36rpx 34rpx;
	.box {
		background: #FFFFFF;
		border-radius: 24rpx;
		padding: 0 34rpx;
	}
	::v-deep .u-line {
		border: 1px dashed #D4DEE7!important;
	}
	.pick-text {
		font-size: 32rpx;
		text-align: end;
		color: #c0c4cc;
	}
	.selected {
		color: #303133;
	}
}
</style>
