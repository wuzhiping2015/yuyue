<template>
	<view class="common-address">
		<view v-if="!addressList.length">
			<u-empty mode="data" icon="http://cdn.uviewui.com/uview/empty/data.png" text="暂无数据"></u-empty>
		</view>
		<view class="address-list" v-else>
			<view class="list-item" v-for="(i, index) in addressList" :key="i.addressId">
				<view class="left" @click="handleChoise(i, index)">
					<view class="select">
						<view class="normal" :class="{ check: index == curIndex }"></view>
					</view>
					<view class="info-box">
						<view>
							<text class="name">{{ i.name }}</text>
							<text class="phone">{{ i.phone }}</text>
						</view>
						<view class="address">{{ i.areaName }}{{ i.address }}</view>
					</view>
				</view>
				<view class="right" @click="handleEdit(i)">
					<image src="@/static/images/icon-edit.png" mode=""></image>
				</view>
			</view>
		</view>
		<view class="bottom-btn">
			<button class="primary" @click="handleAdd">添加新地址</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				curIndex: undefined,
				addressList: [],
			}
		},
		
		onShow() {
			this.getList();
		},
		
		methods: {
			// 获取配送地址列表
			getList() {
				this.$http({
					url: "/fishery/wechat/address/select-address-list",
					method: "get",
				}).then((res) => {
					if (res.code == 200 && res.data) {
						this.addressList = res.data;
					}
				})
			},
			
			// 选择配送地址
			handleChoise(data, index) {
				console.log(data)
				this.curIndex = index;
			},
			
			// 编辑
			handleEdit(data) {
				uni.navigateTo({
					url: `/pages/personal/edit-address?addressId=${data.addressId}`
				});
			},
			
			// 添加
			handleAdd() {
				uni.navigateTo({
					url: "/pages/personal/add-address"
				});
			},
		},
	}
</script>

<style lang="scss" scoped>
.common-address {
	padding: 36rpx 34rpx;
	.address-list {
		height: calc(100% - 180rpx);
		overflow: auto;
		.list-item {
			// height: 178rpx;
			background: #FFFFFF;
			border-radius: 24rpx;
			display: flex;
			justify-content: space-between;
			margin-bottom: 24rpx;
			padding: 24rpx 0;
			.left {
				width: calc(100% - 72rpx);
				display: flex;
				padding-left: 24rpx;
				.select {
					width: 48rpx;
					display: flex;
					align-items: center;
					.normal {
						width: 30rpx;
						height: 30rpx;
						border-radius: 50%;
						background-color: #ffffff;
						border: 1rpx solid #c8c9cc;
					}
					.check {
						display: inline-block;
						width: 30rpx;
						height: 30rpx;
						border-radius: 50%;
						position: relative;
						background: #456686;
						border: 1rpx solid #456686;
						&::after {
							content: ' ';
							position: absolute;
							display: inline-block;
							width: 15rpx;
							height: 6rpx;
							border-width: 0 0 3rpx 4rpx;
							overflow: hidden;
							border-color: #FFFFFF;
							border-style: solid;
							transform: rotate(-45deg);
							left: 5rpx;
							top: 6rpx;
						}
					}
				}
				.info-box {
					width: calc(100% - 48rpx);
					display: flex;
					flex-direction: column;
					justify-content: space-between;
					.name {
						font-size: 34rpx;
						font-family: PingFangSC-Medium, PingFang SC;
						font-weight: bold;
						color: #000F1C;
						margin-right: 8rpx;
					}
					.phone {
						font-size: 24rpx;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						color: #999999;
					}
					.address {
						display: -webkit-box;
						-webkit-box-orient: vertical;
						-webkit-line-clamp: 2;
						overflow: hidden;
						font-size: 32rpx;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						color: #191919;
					}
				}
			}
			.right {
				width: 72rpx;
				text-align: center;
				line-height: 90rpx;;
				image {
					width: 28rpx;
					height: 28rpx;
				}
			}
		}
	}
}
</style>
