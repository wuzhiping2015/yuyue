<template>
	<view class="edit-address">
		<view class="box">
			<u--form :model="addressInfo" ref="addressInfoForm" :rules="rules" label-width="120">
				<u-form-item label="收货人姓名" prop="name" required="true" borderBottom>
					<u--input v-model="addressInfo.name" inputAlign="right" placeholder="请输入收货人姓名" slot="right" border="none"></u--input>
				</u-form-item>
				<u-form-item label="收货人手机号" prop="phone" required="true" borderBottom>
					<u--input v-model="addressInfo.phone" inputAlign="right" placeholder="请输入11位手机号" maxlength="11" slot="right" border="none"></u--input>
				</u-form-item>
				<u-form-item label="所在地区" prop="provinceCode" required="true" borderBottom>
					<pick-regions :defaultRegion="defaultRegionCode" @getRegion="handleGetRegion">
						<view class="selected" v-if="regionName">{{ regionName }}</view>
						<view class="selected" v-else>{{ hasName }}</view>
					</pick-regions>
				</u-form-item>
				<u-form-item label="详细地址" prop="address" required="true">
					<u--input v-model="addressInfo.address" inputAlign="right" placeholder="请输入详细地址" slot="right" border="none"></u--input>
				</u-form-item>
			</u--form>
		</view>
		<view class="bottom-btn double">
			<button class="primary delete" @click="handleDelete">删除</button>
			<button class="primary" @click="handleSave">保存</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				addressInfo: {
					addressId: "",
					name: "",
					phone: "",
					provinceCode: "",
					cityCode: "",
					districtCode: "",
					address: "",
				},
				hasName: "",
				region:[],
				// 默认显示厦门市
				defaultRegionCode:'',
				rules: {
					name: { required: true, message: '请输入收货人姓名', trigger: ['blur', 'change'] },
					phone: { required: true, message: '请输入11位手机号', trigger: ['blur', 'change'] },
					address: { required: true, message: '请输入详细地址', trigger: ['blur', 'change'] },
				}
			}
		},
		
		computed:{
			regionName(){
				// 转为字符串
				return this.region.map(item=>item.name).join(' ')
			},
		},
		
		onLoad(option) {
			this.getFeerDetail(option.addressId);
			this.addressInfo.addressId = option.addressId;
		},
		
		methods: {
			// 获取出行人详情
			getFeerDetail(addressId) {
				this.$http({
					url: `/fishery/wechat/address/get-address-by-id/${addressId}`,
					method: "get",
				}).then((res) => {
					if (res.code == 200 && res.data) {
						this.addressInfo = {
							addressId: res.data.addressId,
							name: res.data.name,
							phone: res.data.phone,
							provinceCode: res.data.provinceCode,
							cityCode: res.data.cityCode,
							districtCode: res.data.districtCode,
							address: res.data.address,
						};
						this.hasName = res.data.areaName;
						this.defaultRegionCode = res.data.districtCode.toString();
					}
				})
			},
			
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
						url: "/fishery/wechat/address/edit-address",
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
			},
			
			// 删除
			handleDelete() {
				uni.showModal({
					title: '提示',
					content: '确定要删除该配送地址吗?',
					success: res => {
						if (res.confirm) {
							this.$http({
								url: "/fishery/wechat/address/delete-address-by-id",
								data: {
									addressId: this.addressInfo.addressId,
								},
							}).then((resp) => {
								if (resp.code == 200) {
									this.$showToast("删除成功");
									setTimeout(() => {
										uni.navigateBack({
											delta: 1
										});
									}, 500);
								}
							})
						}
					}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
.edit-address {
	padding: 36rpx 34rpx;
	.box {
		background: #FFFFFF;
		border-radius: 24rpx;
		padding: 0 34rpx;
	}
	::v-deep .u-line {
		border: 1px dashed #D4DEE7!important;
	}
	.double {
		width: 578rpx;
		display: flex;
		button {
			width: 50%;
		}
		.delete {
			border: 1px solid #456686;
			color: #456686;
			// background: #bfcdda;
			background: #FFFFFF;
			margin-right: 44rpx;
		}
	}
	.selected {
		font-size: 32rpx;
		text-align: end;
		color: #303133;
	}
}
</style>
