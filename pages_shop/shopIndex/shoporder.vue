<template>
	<view class="room-person-fill">
		<view class="person-box">
			<u--form label-width="120" labelPosition="left">
				<u-form-item label="配送方式" borderBottom>
					<view class="expressway">
						<text :class="{'active':distributionType==i}" v-for="(v,i) in expressway" :key="i"
							@click="distributionType=i">
							{{v.lable}}
						</text>
					</view>
				</u-form-item>
				<u-form-item :label="logistics+'人'" borderBottom class="edit-item" style="position: relative;">
					<view class="self-box" v-if="distributionType==0">
						<text>本人</text>
						<u-checkbox-group @change="changeSelf">
							<u-checkbox v-model="self" name="self" activeColor="#003980"></u-checkbox>
						</u-checkbox-group>
					</view>
					<u--input v-model="contacts" inputAlign="right" :placeholder="'填写'+logistics+'人'"
						placeholder-class="plac-text" slot="right" border="none" maxlength="10"></u--input>
				</u-form-item>
				<u-form-item :label="logistics+'人手机'" borderBottom>
					<u--input v-model="phone" inputAlign="right" :placeholder="'填写11位'+logistics+'人手机号'" maxlength="11"
						placeholder-class="plac-text" slot="right" border="none"></u--input>
				</u-form-item>
				<view v-show="distributionType==0">
					<u-form-item label="自提点" prop="startWharfName" @click="startWharf = true" borderBottom>
						<u--input v-model="startWharfName" readonly="true" inputAlign="right" placeholder="请选择自提点"
							placeholder-class="plac-text" slot="right" border="none"></u--input>
						<u-icon slot="right" name="arrow-right" color="#444444" size="18"></u-icon>
						<!-- 自提点弹窗 -->
						<u-picker :show="startWharf" :columns="wharfColumns" keyName="name" @confirm="confirmStartWharf"
							@cancel="startWharf = false"></u-picker>

					</u-form-item>
					<u-form-item label="提货时间" @click="showDate = true">

						<u-datetime-picker :show="showDate" v-model="showDateValue" mode="datetime" returnType="string"
							:minDate="1629000000000" :maxDate="1786778555000" @confirm="confirmDate"
							:formatter="formatter" ref="datetimePicker" @cancel="showDate = false"
							@change="changeDate($event)">
						</u-datetime-picker>

						<u--input v-model="takeTime" readonly="true" inputAlign="right" placeholder="请选择提货时间"
							placeholder-class="plac-text" slot="right" border="none"></u--input>
						<u-icon slot="right" name="arrow-right" color="#444" size="18"></u-icon>
					</u-form-item>
				</view>
				<view v-show="distributionType==1">
					<u-form-item label="提货地区" borderBottom>
						<pick-regions :defaultRegion="defaultRegionCode" @getRegion="handleGetRegion">
							<view class="left active" v-if="regionName">{{ regionName }}</view>
							<view class="left" v-else>点击选择省市区</view>
						</pick-regions>
						<u-icon slot="right" name="arrow-right" color="#444" size="18"></u-icon>
					</u-form-item>
					<u-form-item label="详细地址">
						<u--input v-model="address" inputAlign="right" placeholder="详细地址" maxlength="30"
							placeholder-class="plac-text" slot="right" border="none"></u--input>
					</u-form-item>
				</view>
				<!-- <u-form-item label="备注">
					<u--textarea v-model="remark" placeholder="填写备注" maxlength="50" placeholder-class="plac-text"
						autoHeight border="none"></u--textarea>
				</u-form-item> -->
			</u--form>
		</view>
		<view class="person-box">
			<view class="list" v-for='(item,i) in storagegoods' :key="i">

				<!-- 	<view class="imagebox">
					<view class="title"> {{item.goodsName}}</view>
					<view class="title1">数量</view>
				</view>
				<view class="right_txt">
					<view class="title tr">￥{{item.price}}<text class="c999">/{{item.goodsUnit}}</text></view>
					<view class="money">
						<view class="computed">
							<image src="@/static/images/cut-disabled-icon.png" v-if="0===item.count">
							</image>
							<image src="@/static/images/cut-checked-icon.png" v-else @click.stop="countfun('-',item)">
							</image>
							<text> {{item.count}}</text>
							<image src="@/static/images/add-checked-icon.png" @click.stop="countfun('+',item)">
							</image>
						</view>
					</view>
				</view> -->

				<view class="imagebox">
					<image :src="item.imgPath"></image>
				</view>
				<view class="right_txt">
					<text class="title">
						{{item.goodsName}}
					</text>
					<view class="money">
						<view class="mon_txt"><text>￥</text>{{item.price}}<text class="c999">/{{item.goodsUnit}}</text>
						</view>
						<view class="computed">
							<image src="@/static/images/cut-disabled-icon.png" v-if="0===item.count">
							</image>
							<image src="@/static/images/cut-checked-icon.png" v-else @click.stop="countfun('-',item)">
							</image>
							<text>{{item.count}}</text>
							<image src="@/static/images/add-checked-icon.png" @click.stop="countfun('+',item)">
							</image>
						</view>
					</view>
				</view>

			</view>
			<!-- <view class="left c33">
				小计：<text class="total">￥ {{total}} 元</text>
			</view> -->
		</view>

		<view class="fixed-btn">
			<view class="left">
				合计：<text class="total"> {{total}}元 </text>
			</view>
			<view class="right">
				<button class="btn" @click="handleConfirm" :class="{'btn-light':total > 0}">去支付
				</button>
			</view>
		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {
				value: true,
				// 上一页面传来的数据
				roomData: {},
				curIndex: 0,

				distributionType: 0, //配送方式
				selfPoint: '', //自提点
				takeTime: '', //提货时间
				pickUpTime: '', //提货时间接口

				contacts: "", //提货人/收件人姓名
				phone: "", // 提货人/收件人手机号
				remark: "", //备注


				startWharfName: '', //自提点

				address: '', //详细地址

				//地址
				addressInfo: {
					provinceCode: "",
					cityCode: "",
					districtCode: "",
				},

				//取件方式
				expressway: [{
						lable: '自提',
						val: 0
					},
					// {
					// 	lable: '快递',
					// 	val: 1
					// }
				],


				// 出发码头
				startWharf: false,
				// 出行日期
				showDate: false,
				mode: 'datetime',
				showDateValue: Number(new Date()),

				//提货地址
				region: [],
				// 默认显示厦门市
				defaultRegionCode: '350201',
				addressInfo: {
					name: "",
					phone: "",
					provinceCode: "",
					cityCode: "",
					districtCode: "",
					address: "",
				},

				// 出发码头
				startWharf: false,
				wharfColumns: [],


				//数据源
				steamshipId: uni.getStorageSync("steamshipId"),
				shopdata: uni.getStorageSync("shopdata"),
				storagegoods: [],


			}
		},
		onLoad(option) {
			// this.roomData = JSON.parse(decodeURIComponent(option.roomData))
		},
		onReady() {
			// 微信小程序需要用此写法
			this.$refs.datetimePicker.setFormatter(this.formatter)
		},

		onShow() {
			this.getWharfList();
			// 获取选择的人列表
			uni.$on('personList', res => {
				this.$set(this.roomData.batchList[this.curIndex], "personList", res);
			});
			this.storagegoods = JSON.parse(JSON.stringify(this.shopdata));
		},
		onUnload() {
			uni.$off('personList');
		},
		computed: {
			//提货地点
			regionName() {
				return this.region.map(item => item.name).join();
			},
			//配送方式切换
			logistics() {
				let t = '';
				(0 == this.distributionType) ? t = '联络': t = '收件';
				this.contacts = this.phone = '';
				// this.phone = '';
				return t;
			},
			//合计
			total() {
				let total = 0;
				this.storagegoods.forEach((e => {
					total += Number(e.price) * Number(e.count)
				}))
				return total == 0 ? 0 : total.toFixed(2);
			},

		},

		methods: {
			//时间格式化
			formatter(type, value) {
				if (type === 'year') {
					return `${value}年`
				}
				if (type === 'month') {
					return `${value}月`
				}
				if (type === 'day') {
					return `${value}日`
				}
				if (type === 'hour') {
					return `${value}时`
				}
				if (type === 'minute') {
					return `${value}分`
				}
				return value
			},

			//数量 加减
			countfun(type, data) {
				('+' === type) ? parseInt(data.count += 1): parseInt(data.count -= 1);
				this.storagegoods.forEach((e) => {
					if (e.goodsId == data.goodsId) {
						e.count = data.count;
					}
				})
			},
			//自提点
			getWharfList() {
				this.$http({
					url: "/fishery/wechat/pickupPoint/select-pickup-point-list",
					method: 'get',
					data: {
						steamshipId: this.steamshipId
					}
				}).then(res => {
					this.wharfColumns = [res.data];
				})
			},

			// 自提点
			confirmStartWharf(e) {
				this.startWharfName = e.value[0].name;
				this.selfPoint = e.value[0].name;
				this.startWharf = false;
				// this.$refs.doorDataForm.clearValidate("startWharfName");
			},

			//配送方式
			expresafun(index) {
				this.distributionType = index;
			},
			//选择地区
			handleGetRegion(region) {
				this.region = region;
				// "provinceCode": "350000",
				// "cityCode": "350400",
				// "districtCode": "350401",

				this.addressInfo.provinceCode = region[0].code;
				this.addressInfo.cityCode = region[1].code;
				this.addressInfo.districtCode = region[2].code ? region[2].code : "";
			},

			timestampToTime(timestamp) {
				const date = new Date(timestamp);
				const year = date.getFullYear();
				const month = date.getMonth() + 1;
				const day = date.getDate();
				const hour = date.getHours();
				const minute = date.getMinutes();
				const second = date.getSeconds();
				const ms = date.getMilliseconds();
				this.pickUpTime = year + "-" + (month < 9 ? '0' + month : month) + '-' + (day < 9 ? '0' + day : day) +
					' ' +
					(hour < 9 ? '0' + hour : hour) + ":" + (minute < 9 ? '0' + minute : minute);
				return year + '年' + (month < 9 ? '0' + month : month) + '月' + (day < 9 ? '0' + day : day) + "日" + (hour <
					9 ? '0' + hour : hour) + ":" + (minute < 9 ? '0' +
					minute : minute)

			},
			// 选择提货时间
			confirmDate(e) {
				this.takeTime = this.timestampToTime(e.value);
				this.showDate = false;
			},
			changeDate(e) {
				this.takeTime = this.timestampToTime(e.value);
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

			// 检验是否选择出行人
			checkMember() {
				let isCheck = true;
				this.roomData.batchList.some((item) => {
					if (item.personList && item.personList.length) {
						isCheck = true;
					} else {
						isCheck = false
					}
				})
				return isCheck;
			},

			// 确定并生成订单
			handleConfirm() {
				// if (!this.checkMember()) {
				// 	return this.$showToast("请选择出行人");
				// }
				if (this.total > 0) {
					if (!this.contacts) {
						return this.$showToast(`请填写${this.logistics}人`);
					}
					if (!/^1[3|4|5|6|7|8|9][0-9]\d{8}$/.test(this.phone)) {
						return this.$showToast(`请正确填写11位 ${this.logistics}人手机号`);
					}
					// let curData = {};
					//商品信息
					let goodsList = "";
					goodsList = this.storagegoods.map(item => {
						return {
							goodsId: item.goodsId,
							quantity: item.count,
						}
					})

					let curData = {
						steamshipId: this.steamshipId, //轮船ID
						distributionType: this.distributionType, //配送方式
						contacts: this.contacts, //提货人/收件人姓名
						phone: this.phone, // 提货人/收件人手机号
						remark: this.remark, //备注
						goodsList
					};
					if (this.distributionType == 0) {
						curData.selfPoint = this.selfPoint //自提点
						curData.pickUpTime = this.pickUpTime //提货时间
						console.log(curData.selfPoint, "===================")
						if (!curData.selfPoint) {
							return this.$showToast("请选择自提点");
						}
						if (!curData.pickUpTime) {
							return this.$showToast("请选择提货时间");
						}
					}
					if (this.distributionType == 1) {
						curData.provinceCode = this.addressInfo.provinceCode; //省、市、县
						curData.address = this.address; //详细地址
						curData.cityCode = this.addressInfo.cityCode;
						curData.districtCode = this.addressInfo.districtCode;

						if (!curData.provinceCode) {
							return this.$showToast("请选择省、市、县");
						}
						if (!curData.address) {
							return this.$showToast("请填写详细地址");
						}
					}
					this.$http({
						url: "/fishery/wechat/goodsOrder/add-goods-order",
						method: "post",
						data: curData,
					}).then((res) => {
						if (res.code == 200 && res.data) {
							uni.navigateTo({
								url: "/pages_shop/shopIndex/orderInfo?orderInfo=" + encodeURIComponent(
									JSON.stringify(res.data))
							})
						}
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	::v-deep .u-form-item__body.data-v-5e7216f1 {
		position: relative;
	}

	::v-deep textarea {
		text-align: right;
	}

	// ::v-deep .left {
	// 	font-size: 31rpx;
	// 	color: #c5bfbf;
	// }

	// ::v-deep .active.left,
	::v-deep .u-textarea__field.data-v-81cd9d32 {
		color: #303133;
		font-size: 31rpx;
	}

	.room-person-fill {
		padding-bottom: 145rpx;
		background: #F3F4F6;
	}

	.expressway {
		background: #F5F5F5;
		border-radius: 24px;
		color: #999;
		width: 102rpx;
		// width: 185rpx;
		font-size: 24rpx;
		display: flex;
		align-items: center;
		justify-content: space-evenly;

		& text {
			border-radius: 24rpx;
			padding: 8rpx 21rpx;
		}

		.active {
			background-color: #003980;
			color: #fff;
			border-radius: 24rpx;
		}
	}

	.left.c33 {
		color: #333;
		font-size: 28rpx;

		.total {
			font-weight: 600;
		}
	}

	.left {
		align-items: center;
		text-align: right;

		image {
			width: 32rpx;
			height: 32rpx;
			margin-right: 10rpx;
		}

		.plac {
			font-size: 30rpx;
			font-weight: 400;
			color: #999999;
		}
	}

	.person-box {
		padding-top: 30rpx;
	}

	.list {
		display: flex;
		font-size: 28rpx;
		margin-bottom:40rpx;

		.imagebox {
			width: 136rpx;
			height: 136rpx;
			margin-right: 16rpx;

			& image {
				width: 100%;
				height: 136rpx;
				margin-top: 7rpx;
				border-radius: 10rpx;
			}
		}

		.tr {
			text-align: right;
		}

		.title {
			text-overflow: ellipsis;
			display: -webkit-box;
			-webkit-line-clamp: 2;
			-webkit-box-orient: vertical;
			display: -moz-box;
			-moz-line-clamp: 2;
			-moz-box-orient: vertical;
			overflow-wrap: break-word;
			word-break: break-all;
			white-space: normal;
			overflow: hidden;
			height: 89rpx;
			font-size: 28rpx;
		}

		.title1 {
			color: #999;
			font-size: 20rpx;
		}

	}

	.right_txt {
		font-size: 28rpx;
		flex: 1;

		.money {
			display: flex;
			justify-content: space-between;
			align-items: center;

			.computed {
				padding-top: 9rpx;

				& text {
					vertical-align: top;
					padding: 0 15rpx;
				}

				image {
					width: 42rpx;
					height: 42rpx;
				}
			}
		}
	}
</style>
