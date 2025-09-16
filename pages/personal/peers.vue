<template>
	<view class="common-peers">
		<view v-if="!peersList.length">
			<u-empty mode="data" icon="http://cdn.uviewui.com/uview/empty/data.png" text="暂无数据"></u-empty>
		</view>
		<view class="peers-list" v-else>
			<u-alert v-if="showBtn" type = "warning" :show-icon="true" :description = "`请选择${totalQuantity}位出行人员！`"></u-alert>
			<view class="list-item" v-for="(i, index) in peersList" :key="i.contactId">
				<view class="left" @click="handleChoise(i, index)">
					<view class="select">
						<view class="normal" :class="{ check: i.checked }"></view>
					</view>
					<view class="info-box">
						<view>
							<text class="name">{{ i.name }}</text>
							<text class="phone">{{ i.phone }}</text>
						</view>
						<view class="number">证件类型：{{ turnIdType(i.idType) }}</view>
						<view class="number">证件号：{{ i.idNum }}</view>
					</view>
				</view>
				<view class="right" @click="handleEdit(i)">
					<image src="@/static/images/icon-edit.png" mode=""></image>
				</view>
			</view>
		</view>
		<view class="bottom-btn double" v-if="showBtn">
			<button class="primary delete" @click="handleAdd">添加出行人</button>
			<button class="primary" @click="handleSelect">确定选择</button>
		</view>
		<view class="bottom-btn" v-else>
			<button class="primary" @click="handleAdd">添加出行人</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				peersList: [],
				// 选中的列表
				selectList: [],
				totalQuantity: "",
				showBtn: false,
			}
		},
		
		onLoad(option) {
			if (option.totalQuantity) {
				this.totalQuantity = option.totalQuantity;
				this.showBtn = true;
			}
		},		
		
		onShow() {
			this.getList();
		},
		
		methods: {
			// 获取出行人列表
			getList() {
				this.peersList = [];
				this.$http({
					url: "/fishery/wechat/contact/select-contact-list",
					method: "get",
				}).then((res) => {
					if (res.code == 200 && res.data) {
						res.data.map((item) => {
							this.peersList.push(Object.assign({}, item, {checked: false}))
						})
					}
				})
			},
			
			// 选择出行人
			handleChoise(item, index) {
				this.selectList = [];
				this.peersList[index].checked = !item.checked;
				this.peersList.map((item) => {
					if (item.checked) {
						this.selectList.push(item);
					}
				})
			},
			
			// 确定选择
			handleSelect() {
				if (this.totalQuantity != this.selectList.length) {
					return this.$showToast(`请选择${this.totalQuantity}位出行人！`)
				}
				uni.$emit('personList', this.selectList);
				uni.navigateBack({
					delta: 1
				});
				uni.$off('personList');
			},
			
			// 编辑
			handleEdit(data) {
				uni.navigateTo({
					url: `/pages/personal/edit-peers?contactId=${data.contactId}`
				});
			},
			
			// 添加出行人
			handleAdd() {
				uni.navigateTo({
					url: "/pages/personal/add-peers"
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
		},
	}
</script>

<style lang="scss" scoped>
.common-peers {
	padding: 30rpx;
	.peers-list {
		height: calc(100% - 180rpx);
		overflow: auto;
		.list-item {
			height: 185rpx;
			background: #FFFFFF;
			border-radius: 10rpx;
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
						background: #003980;
						border: 1rpx solid #003980;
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
					.number {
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
				line-height: 135rpx;;
				image {
					width: 28rpx;
					height: 28rpx;
				}
			}
		}
	}
	.double {
		width: 578rpx;
		display: flex;
		button {
			width: 50%;
		}
		.delete {
			border: 1px solid #003980;
			color: #003980;
			background: #FFFFFF;
			margin-right: 44rpx;
		}
	}
	::v-deep.u-alert--warning--light {
		border-radius: 24rpx;
		margin-bottom: 20rpx;
		.u-alert__text--warning--light {
			font-size: 24rpx;
			font-family: PingFangSC-Regular, PingFang SC;
			font-weight: 400;
			color: #666666;
		}
	}
}
</style>
