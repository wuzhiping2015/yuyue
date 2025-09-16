<template>
	<view class="message-container">
		<scroll-view class="scroll-content" scroll-y="true" refresher-enabled="true" :refresher-triggered="triggered" @refresherrefresh="handleGetMsg" :scroll-into-view="scrollIntoIndex">
			<view class="list" ref="list">
				<view class="item" v-for="(i, index) in msgList" :key="index" :id="'item' + index">
					<view class="item-box item-right" v-if="i.content">
						<view class="time">
							发送日期 {{ i.msgTime }}
						</view>
						<view class="content">
							{{ i.content }}
						</view>
					</view>
					<view class="item-box item-left" v-if="i.replyContent">
						<view class="time">
							回复日期 {{ i.replyTime }}
						</view>
						<view class="content">
							{{ i.replyContent }}
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
		<view class="bottom-btn edit-btn">
			<button class="primary" @click="handleAddMsg">发表新的留言</button>
		</view>
		
		<!-- 发表留言 -->
		<u-modal :show="show" title="发表留言" :negativeTop="keyHeight" @confirm="handleConfirm" @cancel="handleCancel" showCancelButton="true">
			<u-textarea v-model="content" height="400rpx" placeholder="请输入内容" adjustPosition></u-textarea>
		</u-modal>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				pageNumber: 1,
				pageSize: 10,
				totalPage: "",
				steamshipId: uni.getStorageSync("steamshipId"),
				scrollIntoIndex: "",
				msgList: [],
				// 控制下拉刷新状态
				triggered: false,
				show: false,
				// 留言内容
				content: "",
				keyHeight: "",
			}
		},
		
		onShow() {
			this.getMessageList();
			//  监听键盘高度变化
			uni.onKeyboardHeightChange((obj)=>{
			    // 获取系统信息
				let _sysInfo = uni.getSystemInfoSync();
				let _heightDiff = _sysInfo.screenHeight - _sysInfo.windowHeight
				let _diff = obj.height - _heightDiff
				// 键盘高度
				this.keyHeight = (_diff > 0 ? _diff : 0) - 2 + "px";
			})
		},
		
		methods: {
			// 获取留言列表
			getMessageList() {
				this.scrollIntoIndex = "";
				this.$http({
					url: "/fishery/wechat/message/page-message-list",
					method: "get",
					data: {
						pageNumber: this.pageNumber,
						pageSize: this.pageSize,
						steamshipId: this.steamshipId,
					},
				}).then((res) =>{
					this.totalPage = res.data.totalPage;
					this.msgList = res.data.data.concat(this.msgList);
					this.triggered = false;
					if (this.pageNumber == 1) {
						// 跳转页面底部
						this.$nextTick(() => {
							let index = this.msgList.length - 1;
							this.scrollIntoIndex = 'item' + index;
						});
					}
				})
			},
			
			// 下拉加载历史消息
			handleGetMsg() {
				this.triggered = true;
				this.pageNumber++;
				if (this.pageNumber <= this.totalPage) {
					this.getMessageList();
				} else {
					setTimeout(() => {
						this.triggered = false;
					}, 500)
					this.$showToast("已全部加载");
				}
			},

			// 发表留言
			handleAddMsg() {
				this.show = true;
			},
			
			// 确定发表
			handleConfirm() {
				if (!this.content) {
					return this.$showToast("请输入留言内容");
				}
				this.$http({
					url: "/fishery/wechat/message/add-message",
					method: "post",
					data: {
						content: this.content,
						steamshipId: this.steamshipId,
					}
				}).then((res) =>{
					this.msgList = [];
					this.pageNumber = 1;
					this.getMessageList();
					this.$showToast("发表成功");
					this.content = "";
					this.show = false;
				})
			},
			
			// 取消发表
			handleCancel() {
				this.show = false;
			},
		}
	}
</script>

<style lang="scss" scoped>
.message-container {
	padding: 0 34rpx 34rpx;
	.scroll-content {
		height: calc(100% - 130rpx);
		.list {
			height: 100%;
			// height: calc(100% - 130rpx);
			// overflow: auto;
			.item {
				padding-top: 34rpx;
				.item-box {
					display: flex;
					flex-direction: column;
					margin-bottom: 38rpx;
					.time {
						font-size: 24rpx;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						color: #999999;
						line-height: 24rpx;
						margin-bottom: 15rpx;
					}
					.content {
						max-width: 563rpx;
						background: #FFFFFF;
						border-radius: 24rpx;
						padding: 24rpx;
						font-size: 32rpx;
						font-family: PingFangSC-Regular, PingFang SC;
						font-weight: 400;
						color: #333333;
						line-height: 44rpx;
					}
				}
				.item-right {
					align-items: flex-end;
				}
				.item-left {
					align-items: flex-start;
				}
			}
		}
	}
	.edit-btn {
		bottom: 30rpx;
	}
}
</style>
<style lang="scss">
.message-container {
	.u-modal {
		.u-modal__title {
			font-size: 36rpx;
		}
		.u-textarea {
			height: 400rpx;
			background: #f5f5f5;
			border: none;
			border-radius: 24rpx;
			textarea {
				font-size: 32rpx;
			}
		}
	}
}
</style>