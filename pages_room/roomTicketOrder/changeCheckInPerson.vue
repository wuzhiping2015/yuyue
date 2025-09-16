<template>
	<view class="room-check-in-person">
		<view class="member-box">
			<view class="title">人员信息</view>
			<view class="list">
				<view class="item" v-for="(i, index) in orderData.personList" :key="index">
					<view class="left">
						<view>
							<text class="name">{{ i.name }}</text>
							<text class="phone">{{ i.phone }}</text>
						</view>
						<view>
							<text class="idNum">{{ turnIdType(i.idType) }}：{{ i.idNum }}</text>
						</view>
					</view>
					<view class="right" @click="handleTo(i, index)">
						调整
					</view>
				</view>
			</view>
		</view>
		<view class="btn">
			<button class="primary" @click="handleReturn">确定</button>
		</view>
		
		<u-toast ref="uToast" />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				orderData: {},
				curIndex: 0,
				// 获取调整选择的出行人
				curPersonList: [],
			}
		},
		
		onLoad(option) {
			this.orderData = JSON.parse(decodeURIComponent(option.orderData));
		},
		
		onShow() {
			// 获取选择的出行人列表
			uni.$on('personList', res=> {
				this.curPersonList = res;
				setTimeout(() => {
					this.changePerson()
				}, 200);
			})
		},
		
		onUnload() {
			uni.$off('personList');
		},
		
		methods: {
			// 订单人员调整接口
			changePerson() {
				this.$http({
					url: "/fishery/wechat/order/order-person-change",
					method: "post",
					data: {
						orderPerId: this.orderData.personList[this.curIndex].orderPerId,
						name: this.curPersonList[0].name,
						phone: this.curPersonList[0].phone,
						idNum: this.curPersonList[0].idNum,
						idType: this.curPersonList[0].idType,
					},
					hideErrorMessage: true,
				}).then(
					(res) => {
						if (res.code == 200) {
							this.$showToast("操作成功");
							this.$set(this.orderData.personList[this.curIndex], "name", this.curPersonList[0].name);
							this.$set(this.orderData.personList[this.curIndex], "phone", this.curPersonList[0].phone);
							this.$set(this.orderData.personList[this.curIndex], "idType", this.curPersonList[0].idType);
							this.$set(this.orderData.personList[this.curIndex], "idNum", this.curPersonList[0].idNum);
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
			
			// 调整出行人
			handleTo(data, index) {
				this.curIndex = index;
				uni.navigateTo({
					url: "/pages/personal/peers?totalQuantity=" + 1
				})
			},
			
			// 返回订单列表
			handleReturn() {
				uni.navigateBack({
					delta: 1
				});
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
.room-check-in-person {
	padding: 30rpx;
	.member-box {
		background: #FFFFFF;
		padding: 0 24rpx;
		border-radius: 10rpx;
		margin-bottom: 24rpx;
		.title {
			height: 88rpx;
			line-height: 88rpx;
			font-size: 32rpx;
			font-weight: bold;
			color: #000F1C;
			border-bottom: 1rpx solid #EEEEEE;
		}
		.list {
			.item {
				display: flex;
				justify-content: space-between;
				align-items: center;
				padding: 20rpx 0;
				border-bottom: 1rpx solid #EEEEEE;
				&:last-child {
					border-bottom: none;
				}
				.left {
					font-weight: 400;
					font-family: PingFangSC-Regular, PingFang SC;
					.name {
						font-size: 30rpx;
						color: #000F1C;
						line-height: 42rpx;
						margin-right: 10rpx;
					}
					.phone {
						font-size: 26rpx;
						color: #666666;
					}
					.idNum {
						font-size: 28rpx;
						color: #666666;
						line-height: 42rpx;
					}
				}
				.right {
					min-width: 60rpx;
					font-size: 30rpx;
					font-weight: 400;
					color: #003980;
				}
			}
		}
	}
	.btn {
		margin-top: 80rpx;
	}
}
</style>
