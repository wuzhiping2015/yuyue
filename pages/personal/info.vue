<template>
	<view class="my-info">
		<view class="info-content">
			<u--form :model="userInfo" ref="userInfoForm" :rules="rules" label-width="120">
				<u-form-item label="头像" borderBottom @click="handleAvatar">
					<u-avatar :src="userInfo.avatar" slot="right"></u-avatar>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="姓名" prop="nickName" required="true" borderBottom>
					<u--input v-model="userInfo.nickName" maxlength="12" inputAlign="right" placeholder="请输入姓名" placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item>
				<u-form-item label="性别" @click="showSex = true" borderBottom>
					<u--input v-model="userInfo.sexLabel" readonly="true" inputAlign="right" placeholder="请选择性别" placeholder-class="plac-text" slot="right" border="none"></u--input>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="手机号" prop="phonenumber" required="true" borderBottom>
					<u--input v-model="userInfo.phonenumber" inputAlign="right" placeholder="请输入11位手机号码" maxlength="11" placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item>
				<u-form-item label="证件类型" @click="showIdType = true" required="true" borderBottom>
					<u-input v-model="userInfo.idTypeLabel" readonly="true" inputAlign="right" placeholder="请选择证件类型" placeholder-class="plac-text" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
				</u-form-item>
				<!-- <u-form-item label="证件类型" borderBottom>
					<u--input v-model="userInfo.idTypeLabel" inputAlign="right" readonly="true" slot="right" border="none"></u--input>
				</u-form-item> -->
				<u-form-item label="证件号码" prop="idNum" required="true" borderBottom>
					<u--input v-model="userInfo.idNum" inputAlign="right" placeholder="请输入证件号码" maxlength="18" placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item>
				<u-form-item label="邮箱">
					<u--input v-model="userInfo.email" inputAlign="right" placeholder="请输入邮箱" maxlength="50" placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item>
			</u--form>
			<view class="bottom-btn">
				<button class="primary" @click="handleSave">保存</button>
			</view>
			
			<!-- 性别选项 -->
			<u-action-sheet :show="showSex" :actions="sexActions" title="性别选择" @select="sexSelect" @close="showSex = false" round="12"></u-action-sheet>
			<!-- 证件类型弹窗 -->
			<u-picker :show="showIdType" :columns="idTypeColumns" :defaultIndex="starIdTypeDefault" keyName="name" @confirm="confirmIdType" @cancel="showIdType = false"></u-picker>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return{
				BASE_URL: this.BASE_URL,
				// 获取缓存中的个人信息
				storageInfo: uni.getStorageSync('userInfo'),
				userInfo: {
					avatar: "",
					nickName: "",
					sex: "",
					sexLabel: "",
					phonenumber: "",
					idType: "1",
					idTypeLabel: "",
					idNum: "",
					email: "",
				},
				// 控制性别选项显隐
				showSex: false,
				sexActions: [
					{
						id: "0",
						name: '男',
					},
					{
						id: "1",
						name: '女',
					},
				],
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
				rules: {
					nickName: { required: true, message: '请输入姓名', trigger: ['blur', 'change'] },
					phonenumber: { required: true, message: '请输入11位手机号', trigger: ['blur', 'change'] },
					idNum: { required: true, message: '请输入证件号码', trigger: ['blur', 'change'] },
				}
			}
		},
		
		onLoad() {
			this.userInfo = {
				avatar: this.storageInfo.avatar,
				nickName: this.storageInfo.nickName,
				sex: this.storageInfo.sex,
				sexLabel: this.storageInfo.sex == '0' ? '男' : '女',
				phonenumber: this.storageInfo.phonenumber,
				idType: this.storageInfo.idType ? this.storageInfo.idType : this.idTypeColumns[0][0].id,
				idTypeLabel: this.storageInfo.idTypeLabel ? this.storageInfo.idTypeLabel : this.idTypeColumns[0][0].name,
				idNum: this.storageInfo.idNum ? this.storageInfo.idNum : "",
				email: this.storageInfo.email? this.storageInfo.email: "",
			};
		},
		
		methods: {
			// 选择头像
			handleAvatar(){
				uni.chooseImage({
					count: 1,
					sizeType: ['original', 'compressed'],
					success: (res) => {
						let fileData = res.tempFilePaths[0];
						uni.uploadFile({
							url: this.BASE_URL + "/file/upload-file",
							filePath: fileData,
							header: {
								Authorization: uni.getStorageSync('token')
							},
							name: "xfile",
							success: (uploadRes) => {
								let curData = JSON.parse(uploadRes.data);
								if (curData.code == 200) {
									let url = curData.data;
									// 调佣修改头像接口
									this.$http({
										url: "/fishery/wechat/visitor/edit-avatar",
										data: {
											avatar: url,
										},
									}).then((resp) => {
										if (resp.code == 200) {
											this.$showToast('修改成功');
											this.userInfo.avatar = url;
											// 更新个人信息缓存
											uni.removeStorageSync("userInfo");
											let curUserInfo = this.storageInfo;
											curUserInfo.avatar = url;
											uni.setStorageSync('userInfo', curUserInfo);
										}
									})
								}
							}
						})
					}
				})
			},
			
			// 选中性别
			sexSelect(data) {
				this.userInfo.sexLabel = data.name;
				this.userInfo.sex = data.id;
			},
			
			// 身份类型确定
			confirmIdType(e) {
				this.userInfo.idType = e.value[0].id;
				this.userInfo.idTypeLabel = e.value[0].name;
				this.showIdType = false;
			},
			
			// 保存
			handleSave() {
				if (!/^1[3|4|5|6|7|8|9][0-9]\d{8}$/.test(this.userInfo.phonenumber)) {
					return this.$showToast("请输入正确的手机号码");
				}
				// if (!/^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/.test(this.userInfo.idNum)) {
				// 	return this.$showToast("请输入正确的证件号码");
				// }
				this.$refs.userInfoForm.validate().then(res => {
					this.$http({
						url: "/fishery/wechat/visitor/edit-visitor",
						data: this.userInfo,
					}).then((res) => {
						if (res.code == 200) {
							this.$showToast("操作成功");
							let curUserInfo = this.storageInfo;
							curUserInfo.nickName = this.userInfo.nickName;
							curUserInfo.sex = this.userInfo.sex;
							curUserInfo.phonenumber = this.userInfo.phonenumber;
							curUserInfo.idType = this.userInfo.idType;
							curUserInfo.idTypeLabel = this.userInfo.idTypeLabel;
							curUserInfo.idNum = this.userInfo.idNum;
							curUserInfo.email = this.userInfo.email;
							uni.setStorageSync('userInfo', curUserInfo);
						}
					})
				})
			}
		},
	}
</script>

<style lang="scss" scoped>
.my-info {
	padding: 24rpx 34rpx;
	.info-content {
		background: #FFFFFF;
		border-radius: 16rpx;
		padding: 0 34rpx;
	}
	.plac-text {
		font-size: 28rpx;
	}
}
</style>
<style lang="scss">
.my-info {
	.u-line {
		border-color: #ECF4FD!important;
	}
}
</style>