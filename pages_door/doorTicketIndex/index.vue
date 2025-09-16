<template>
	<view class="index-door-ticket">
		<view class="bg">
			<image src="@/static/images/new/ticket-bg.png" />
		</view>
		<view class="container">
			<view class="title">请选择以下信息</view>
			<u-form :model="doorData" ref="doorDataForm" :rules="rules" label-width="100">
				<u-form-item label="目的地" @click="showAddress = true" borderBottom>
					<view class="value-text">{{ doorData.steamshipName }}</view>
					<!-- <u-input v-model="doorData.steamshipName" readonly="true" inputAlign="right" placeholder="请选择目的地" placeholder-class="plac-text" slot="right" border="none"></u-input> -->
					<u-icon slot="right" name="arrow-right" color="#999999" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="出行日期" prop="playDate" @click="showDate = true" borderBottom>
					<u-input v-model="doorData.playDate" readonly="true" inputAlign="right" placeholder="请选择出行日期" placeholder-class="plac-text" slot="right" border="none"></u-input>
					<u-icon slot="right" name="arrow-right" color="#999999" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="出发码头" prop="startWharfName" @click="startWharf = true" borderBottom>
					<view :class="[doorData.startWharfName ? 'value-text' : 'plac-text']">{{ doorData.startWharfName ? doorData.startWharfName : "请选择出发码头" }}</view>
					<!-- <u-input v-model="doorData.startWharfName" readonly="true" inputAlign="right" placeholder="请选择出发码头" placeholder-class="plac-text" slot="right" border="none"></u-input> -->
					<u-icon slot="right" name="arrow-right" color="#999999" size="18"></u-icon>
				</u-form-item>
				<u-form-item label="离船码头" prop="leaveWharfName" @click="leaveWharf = true">
					<view :class="[doorData.leaveWharfName ? 'value-text' : 'plac-text']">{{ doorData.leaveWharfName ? doorData.leaveWharfName : "请选择离船码头" }}</view>
					<!-- <u-input v-model="doorData.leaveWharfName" readonly="true" inputAlign="right" placeholder="请选择离船码头" placeholder-class="plac-text" slot="right" border="none"></u-input> -->
					<u-icon slot="right" name="arrow-right" color="#999999" size="18"></u-icon>
				</u-form-item>
			</u-form>
			<view class="bottom-btn">
				<button class="primary" @click="handleConfirm">确定</button>
			</view>
			
			<!-- 目的地弹窗 -->
			<u-picker :show="showAddress" :columns="addressColumns" keyName="name" @confirm="confirmAddress" @cancel="showAddress = false"></u-picker>
			<!-- 出行日期弹窗 -->
			<u-calendar :show="showDate" color="#00397e" :monthNum="12" @confirm="confirmDate" @close="showDate = false" round="12"></u-calendar>
			<!-- 出发码头弹窗 -->
			<u-picker :show="startWharf" :columns="wharfColumns" keyName="wharfName" @confirm="confirmStartWharf" @cancel="startWharf = false"></u-picker>
			<!-- 离船码头弹窗 -->
			<u-picker :show="leaveWharf" :columns="wharfColumns" keyName="wharfName" @confirm="confirmLeaveWharf" @cancel="leaveWharf = false"></u-picker>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				doorData: {
					steamshipId: "",
					steamshipName: "",
					playDate: "",
					startWharfId: "",
					startWharfName: "",
					leaveWharfId: "",
					leaveWharfName: "",
				},
				// 目的地
				showAddress: false,
				// 出行日期
				showDate: false,
				// 出发码头
				startWharf: false,
				// 离船码头
				leaveWharf: false,
				addressColumns: [],
				wharfColumns: [],
				rules: {
					playDate: { required: true, message: '请选择出行日期', trigger: ['blur','change'] },
					startWharfName: { required: true, message: '请选择出发码头', trigger: ['blur','change'] },
					leaveWharfName: { required: true, message: '请选择离船码头', trigger: ['blur','change'] },
				},
			}
		},
		
		onShow() {
			this.getShipList();
		},
		
		methods: {
			// 获取我的船只列表
			async getShipList() {
				try {
					const { getSteamshipList } = await import("@/static/js/doorMockData.js");
					const res = await getSteamshipList();
					if (res.code === 200 && res.data) {
						this.addressColumns = [res.data];
						this.doorData.steamshipName = res.data[0].name;
						this.doorData.steamshipId = res.data[0].steamshipId;
						this.getWharfList();
					}
				} catch (error) {
					console.error("获取船只列表失败:", error);
					this.$showToast("获取船只列表失败");
				}
			},
			
			// 获取码头列表
			async getWharfList() {
				try {
					const { getWharfList } = await import("@/static/js/doorMockData.js");
					const res = await getWharfList(this.doorData.steamshipId);
					if (res.code === 200 && res.data) {
						this.wharfColumns = [res.data];
						this.doorData.startWharfId = res.data[0].wharfId;
						this.doorData.startWharfName = res.data[0].wharfName;
						this.doorData.leaveWharfId = res.data[0].wharfId;
						this.doorData.leaveWharfName = res.data[0].wharfName;
					}
				} catch (error) {
					console.error("获取码头列表失败:", error);
					this.$showToast("获取码头列表失败");
				}
			},
			
			// 目的地确定
			confirmAddress(e) {
				this.doorData.steamshipName = e.value[0].name;
				this.doorData.steamshipId = e.value[0].steamshipId;
				this.showAddress = false;
			},
			
			// 出行日期确定
			confirmDate(e) {
				this.doorData.playDate = e.toString();
				this.showDate = false;
				this.$refs.doorDataForm.clearValidate("playDate");
			},
			
			// 出行码头确定
			confirmStartWharf(e) {
				this.doorData.startWharfName = e.value[0].wharfName;
				this.doorData.startWharfId = e.value[0].wharfId;
				this.startWharf = false;
				this.$refs.doorDataForm.clearValidate("startWharfName");
			},
			
			// 离船码头确定
			confirmLeaveWharf(e) {
				this.doorData.leaveWharfName = e.value[0].wharfName;
				this.doorData.leaveWharfId = e.value[0].wharfId;
				this.leaveWharf = false;
				this.$refs.doorDataForm.clearValidate("leaveWharfName");
			},
			
			// 确定
			handleConfirm() {
				this.$refs.doorDataForm.validate().then(res => {
					uni.navigateTo({
					  url: '/pages_door/doorTicketIndex/reserve?doorData=' + encodeURIComponent(JSON.stringify(this.doorData))
					})
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
.index-door-ticket {
	.bg {
		width: 100%;
		height: 422rpx;
		image {
			width: 100%;
			height: 100%;
		}
	}
	.container {
		width: 690rpx;
		height: 536rpx;
		background: #FFFFFF;
		border-radius: 10rpx;
		position: fixed;
		margin: -56rpx 30rpx 0;
		padding: 0 30rpx;
		.title {
			font-size: 30rpx;
			font-family: PingFangSC-Medium, PingFang SC;
			font-weight: bold;
			color: #000F1C;
			line-height: 30rpx;
			margin: 40rpx 0 12rpx 0;
		}
		.plac-text {
			color: #c1c1c1;
			font-size: 32rpx;
			text-align: end;
		}
		.value-text {
			color: #000000;
			font-size: 32rpx;
			text-align: end;
		}
	}
	::v-deep .u-form-item__body {
		padding: 32rpx 0 !important;
	}
}
</style>
