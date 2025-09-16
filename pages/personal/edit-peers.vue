<template>
	<view class="edit-peers">
		<view class="box">
			<u--form :model="feersInfo" ref="feersInfoForm" :rules="rules" label-width="120">
				<u-form-item label="姓名" prop="name" required="true" borderBottom>
					<u--input v-model="feersInfo.name" inputAlign="right" @input="limitInput()" @change="limitInput()" placeholder="请输入姓名" maxlength="10" placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item>
				<u-form-item label="证件类型" @click="showIdType = true" required="true" borderBottom>
					<u-input v-model="feersInfo.idTypeName" readonly="true" inputAlign="right" placeholder="请选择证件类型" placeholder-class="plac-text" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="证件号码" required="true" borderBottom>
					<u--input v-model="feersInfo.idNum" inputAlign="right" placeholder="请输入证件号码" maxlength="18" placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item>
				<u-form-item label="手机号" prop="phone" required="true">
					<u--input v-model="feersInfo.phone" inputAlign="right" placeholder="请输入11位手机号码" maxlength="11" placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item>
				<!-- <u-form-item label="邮箱">
					<u--input v-model="feersInfo.email" inputAlign="right" placeholder="请输入邮箱" maxlength="50" placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item> -->
			</u--form>
		</view>
		<view class="bottom-btn double">
			<button class="primary delete" @click="handleDelete">删除</button>
			<button class="primary" @click="handleSave">保存</button>
		</view>
		
		<!-- 证件类型弹窗 -->
		<u-picker :show="showIdType" :columns="idTypeColumns" :defaultIndex="starIdTypeDefault" keyName="name" @confirm="confirmIdType" @cancel="showIdType = false"></u-picker>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showIdType: false,
				idTypeColumns: [
					[
						{
							id: 1,
							name: "中国居民身份证",
						},
						{
							id: 2,
							name: "港澳居民来往内地通行证",
						},
						{
							id: 3,
							name: "台湾居民来往内地通行证",
						},
						{
							id: 4,
							name: "港澳台居民居住证",
						},
						{
							id: 5,
							name: "外国人永久居留身份证",
						},
						{
							id: 9,
							name: "护照",
						},
					]
				],
				starIdTypeDefault: [0],
				feersInfo: {
					contactId: "",
					name: "",
					idType: "",
					idTypeName: "",
					idNum: "",
					phone: "",
					email: "",
				},
				rules: {
					name: { required: true, message: '请输入姓名,支持中英文', trigger: ['blur', 'change'] },
					phone: { required: true, message: '请输入正确的手机号码', trigger: ['blur', 'change'] },
					idNum: { required: true, message: '请输入正确的证件号码', trigger: ['blur', 'change'] },
				}
			}
		},
		
		onLoad(option) {
			this.getFeerDetail(option.contactId);
			this.feersInfo.contactId = option.contactId;
		},
		
		methods: {
			limitInput() {
				this.feersInfo.name = this.feersInfo.name.replace(/[^\u4e00-\u9fa5\a-zA-Z]/g, "");
			},
			
			// 身份类型确定
			confirmIdType(e) {
				this.feersInfo.idType = e.value[0].id;
				this.feersInfo.idTypeName = e.value[0].name;
				this.showIdType = false;
			},
			
			// 获取出行人详情
			getFeerDetail(contactId) {
				this.$http({
					url: `/fishery/wechat/contact/get-contact-by-id/${contactId}`,
					method: "get",
				}).then((res) => {
					if (res.code == 200 && res.data) {
						this.feersInfo = {
							contactId: res.data.contactId,
							name: res.data.name,
							idType: res.data.idType,
							idNum: res.data.idNum,
							phone: res.data.phone,
							email: res.data.email,
						};
						this.idTypeColumns.map((item) => {
							item.map((i, index) => {
								if (this.feersInfo.idType == i.id) {
									this.feersInfo.idTypeName = i.name;
									this.starIdTypeDefault = [index];
								}
							})
						})
					}
				})
			},
			
			// 保存
			handleSave() {
				if (this.feersInfo.idType == '1') {
					if (!/^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/.test(this.feersInfo.idNum)) {
						return this.$showToast("请输入正确的中国居民身份证");
					}
				}
				if (!/^1[3|4|5|6|7|8|9][0-9]\d{8}$/.test(this.feersInfo.phone)) {
					return this.$showToast("请输入正确的手机号码");
				}
				// if (!/^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/.test(this.feersInfo.idNum)) {
				// 	return this.$showToast("请输入正确的证件号码");
				// }
				this.$refs.feersInfoForm.validate().then(res => {
					this.$http({
						url: "/fishery/wechat/contact/edit-contact",
						data: this.feersInfo,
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
					content: '确定要删除该出行人吗?',
					success: res => {
						if (res.confirm) {
							this.$http({
								url: "/fishery/wechat/contact/delete-contact-by-id",
								data: {
									contactId: this.feersInfo.contactId,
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
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
.edit-peers {
	padding: 30rpx;
	.box {
		background: #FFFFFF;
		border-radius: 10rpx;
		padding: 0 34rpx;
	}
	.double {
		width: 578rpx;
		display: flex;
		button {
			width: 50%;
		}
		.delete {
			border: 1rpx solid #003980;
			color: #003980;
			// background: #bfcdda;
			background: #FFFFFF;
			// background: #bfcdda;
			margin-right: 44rpx;
		}
	}
}
</style>
