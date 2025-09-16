<template>
	<view class="person-fill">
		<view class="person-box">
			<view class="title">
				<text>出行人员信息</text>
				<text class="btn" @click="handleTo">选择出行人</text>
			</view>
			<view class="person-lsit" v-if="personList.length">
				<view class="item" v-for="(i, index) in personList" :key="index">
					<view class="name">{{ i.name }}</view>
					<view class="id">{{ turnIdType(i.idType) }}：{{ i.idNum }}</view>
				</view>
			</view>
			<view class="no-select" v-else>
				暂未选择出行人
			</view>
		</view>
		<view class="person-box">
			<u-form label-width="120">
				<u-form-item label="联络人" borderBottom class="edit-item">
					<view class="self-box">
						<text>本人</text>
						<u-checkbox-group @change="changeSelf">
							<u-checkbox v-model="self" name="self" activeColor="#003980"></u-checkbox>
						</u-checkbox-group>
					</view>
					<u-input v-model="contacts" inputAlign="right" maxlength="10" placeholder="填写联络人" placeholder-class="plac-text" slot="right" border="none"></u-input>
				</u-form-item>
				<u-form-item label="联络手机">
					<u-input v-model="phone" inputAlign="right" placeholder="填写11位联络手机号" maxlength="11" placeholder-class="plac-text" slot="right" border="none"></u-input>
				</u-form-item>
				<!-- <u-form-item label="备注">
					<u--textarea v-model="remark" placeholder="填写备注" maxlength="50" placeholder-class="plac-text" autoHeight border="none"></u--textarea>
				</u-form-item> -->
			</u-form>
		</view>
		<view class="bottom-btn">
			<button class="primary" @click="handleConfirm">确定并生成订单</button>
		</view>
		
		<u-toast ref="uToast" />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 上一页面传来的数据
				personData: {},
				personList: [],
				// 联络人
				contacts: "",
				// 联络手机
				phone: "",
				remark: "",
			}
		},
		
		onLoad(option) {
			this.personData = JSON.parse(decodeURIComponent(option.doorData))
		},
		
		onShow() {
			// 获取选择的出行人列表
			uni.$on('personList', res=> {
				this.personList = res;
			})
		},
		
		onUnload() {
			uni.$off('personList');
		},
		
		methods: {
			handleTo() {
				uni.navigateTo({
					url: "/pages/personal/peers?totalQuantity=" + this.personData.totalQuantity
				})
			},
			
			// 是否本人
			changeSelf(e) {
				let userInfo = uni.getStorageSync('userInfo');
				this.contacts = "";
				this.phone = "";
				if (e.length) {
					this.contacts = userInfo.nickName;
					this.phone = userInfo.phonenumber;
				}
			},
			
			// 确定并生成订单
			handleConfirm() {
				if (!this.personList.length) {
					return this.$showToast("请选择出行人");
				}
				if (!this.contacts) {
					return this.$showToast("请填写联络人");
				}
				if (!/^1[3|4|5|6|7|8|9][0-9]\d{8}$/.test(this.phone)) {
					return this.$showToast("请正确填写11位联络人手机号");
				}
				let curData = {};
				curData = {...this.personData, personList: this.personList, contacts: this.contacts, phone: this.phone, remark: this.remark };
				this.$http({
					url: "/fishery/wechat/ticketOrder/add-ticket-order",
					method: "post",
					data: curData,
					hideErrorMessage: true,
				}).then(
					(res) => {
						if (res.code == 200 && res.data) {
							uni.navigateTo({
								url: "/pages_door/doorTicketIndex/orderInfo?orderInfo=" + encodeURIComponent(JSON.stringify(res.data))
							})
						}
					},
					(err) => {
						this.$refs.uToast.show({
							message: err.data.msg,
							duration: 3000,
						})
					}
				)
			},
			
			// 转换证件类型
			turnIdType(data) {
				switch(data) {
					case "1":
						return "中国居民身份证";
					case "2":
						return "港澳居民来往内地通行证";
					case "3":
						return "台湾居民来往内地通行证";
					case "4":
						return "港澳台居民居住证";
					case "5":
						return "外国人永久居留身份证";
					case "9":
						return "护照";
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
.person-fill {
	padding: 28rpx 30rpx;
	.person-box {
		padding: 30rpx 24rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		margin-bottom: 30rpx;
		.title {
			display: flex;
			justify-content: space-between;
			align-items: center;
			font-size: 30rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: bold;
			color: #000F1C;
			.btn {
				width: 194rpx;
				height: 54rpx;
				background: #F3F4F6;
				line-height: 54rpx;
				text-align: center;
				border-radius: 27rpx;
				font-size: 28rpx;
				font-weight: 400;
				color: #003980;
			}
		}
		.person-lsit {
			// margin-top: 36rpx;
			.item {
				height: 160rpx;
				display: flex;
				flex-direction: column;
				justify-content: center;
				border-bottom: 1rpx solid #eeeeee;
				font-family: PingFangSC-Regular, PingFang SC;
				font-weight: 400;
				.name {
					font-size: 28rpx;
					color: #000F1C;
					margin-right: 24rpx;
					font-weight: bold;
					margin-bottom: 20rpx;
				}
				.id {
					font-size: 24rpx;
					color: #999999;
				}
				&:last-child {
					border-bottom: none;
				}
			}
		}
		.no-select {
			font-size: 28rpx;
			color: #666666;
			margin-top: 30rpx;
		}
		.self-box {
			position: absolute;
			display: flex;
			top: 34rpx;
			left: 116rpx;
			align-items: center;
			text {
				font-size: 24rpx;
				font-weight: 400;
				color: #003980;
				margin-right: 6rpx;
			}
		}
		::v-deep.u-form {
			position: relative;
		}
		::v-deep.input-placeholder {
			font-size: 30rpx !important;
		}
		::v-deep.u-textarea {
			text-align: right;
		}
	}
}
</style>
