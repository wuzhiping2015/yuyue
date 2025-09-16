import Vue from "vue"
var toast = new Vue({});
export const fishcomment = {
	data() {
		return {
			menuList: [{
					price: "订票",
					thumb: "https://img.alicdn.com/imgextra/i1/6000000003760/O1CN01bfvLb01dGaK2qo0vB_!!6000000003760-2-tps-128-128.png",
					url: "/pages_door/doorTicketIndex/index",
				},
				{
					price: "订房",
					thumb: "https://img.alicdn.com/imgextra/i4/6000000001191/O1CN01Uahtj01HSb0qUAXDo_!!6000000001191-2-tps-128-128.png",
					url: "/pages_room/roomTicketIndex/index",
				},
				{
					price: "菜单",
					thumb: "https://img.alicdn.com/imgextra/i2/6000000007959/O1CN01t6xMEo2CPQ3m5Xkmi_!!6000000007959-2-tps-128-128.png",
					url: "/pages_food/foodIndex/index",
				},
				{
					price: "渔货",
					thumb: "https://img.alicdn.com/imgextra/i3/6000000001849/O1CN01YxmOCj1NYFI3WgF9Y_!!6000000001849-2-tps-128-128.png",
					url: "/pages_shop/shopIndex/index",
				},
				{
					price: "饮品",
					thumb: "https://img.alicdn.com/imgextra/i1/6000000003905/O1CN01uUnHcI1gKxiT0E6KT_!!6000000003905-2-tps-128-128.png",
					url: "/pages_drink/drink/index",
				},
				{
					price: "兑换码",
					thumb: "https://img.alicdn.com/imgextra/i4/6000000002317/O1CN01IyAjBj1QlrWxf4lgI_!!6000000002317-2-tps-128-128.png",
					url: "/pages/personal/exchange-code",
				},
			],
			//通告
			noticelist: [],
			//获取公告
			noticedata: [],
			//活动
			newslist: [],
			//船只
			steamshipId: '',
			page: {
				pageNumber: 1, //页码
				pageSize: 10, //每页条数
			},
		}
	},
	onShow() {
		//调取登录
		if (!uni.getStorageSync("userInfo")) {
			this.$refs.userInfo.init();
			return;
		}
		if (!uni.getStorageSync("token")) {
			this.$refs.userInfo.init();
			return;
		}

		if (uni.getStorageSync('scene')) {
			setTimeout(() => {
				uni.navigateTo({
					url: `/pages_food/foodIndex/index`
				});
			}, 800)
		}
		// 获取我的船只列表
		this.selectsteamshiplist();

		// this.initWebScoket();
	},

	methods: {
		initWebScoket() {
			var url = "wss://justme070.mynatapp.cc/fishery/webSocket/107";
			uni.connectSocket({
				url: url,
				header: {
					'content-type': 'application/json'
				},
				protocols: ['protocol1'],
				method: 'post',
				data: {
					msgType: '2'
				},
			});
			uni.onSocketOpen((res) => {
				console.log('WebSocket 成功连接', res)
			})
			//连接失败
			uni.onSocketError((err) => {
				console.log('websocket连接失败', err);
			})
		},

		// 获取我的船只列表
		selectsteamshiplist() {
			this.$http({
				url: "/fishery/steamship/select-steamship-list",
				method: "get",
			}).then((respone) => {
				this.steamshipId = respone.data[0].steamshipId;
				uni.setStorageSync("steamshipId", respone.data[0].steamshipId);
				uni.setStorageSync("steamshipName", respone.data[0].name);
				uni.setStorageSync("hotline", respone.data[0].hotline);
			}).then(() => {
				//获取公告
				this.$http({
					url: '/fishery/wechat/notice/select-notice-list',
					method: 'get',
					data: {
						steamshipId: this.steamshipId, //轮船ID
					}
				}).then(res => {
					if (res.data.length > 0) {
						this.noticedata = res.data;
						// this.noticelist = res.data.map(item => item.noticeName)
						this.noticelist = res.data.map(item => item)
					}
				})
			}).then(() => {
				//活动
				this.$http({
					url: "/fishery/wechat/news/page-news-list",
					method: "get",
					data: {
						...this.page,
						steamshipId: this.steamshipId, //轮船ID
					},
				}).then((res) => {
					if (res.code == 200 && res.data) {
						res.data.data = res.data.data.map((item) => {
							let obj = {...item, imgPath: item.videoPath ? item.videoPath : item.imgPath }
							return obj;
						})
						this.newslist = res.data.data.filter(item => item.newsName != "品牌故事")
					} else {
						this.$showToast("最新活动~ERROR");
					}
				})
			})
		},

		//扫码
		shaoyisao() {
			let that = this;
			// this.$showToast("支付成功");
			uni.scanCode({
				success: function(res) {
					console.log(res.result, "============扫码");
					// that.soayisao= res.result;
					// that.tableNo = res.result;
					that.$showToast(res.scanType);
					setTimeout(() => {
						that.$showToast(res.result);
					}, 2000)
					// console.log('条码类型：' + res.scanType);
					// console.log('条码内容：' + res.result);
				}
			});
		},
	}, 
	onLoad(query) {
		// this.option2 = query
		// console.log(query, "================11111"); //得
		// // const phone = decodeURIComponent(query.scene); //解析用户扫描的参数
		// const phone = decodeURIComponent(query)
		// console.log(JSON.stringify(phone), "================222222"); //得到用户扫码二维码的传递过来的内容
		// this.$showToast(phone);
		// this.$showToast(22);

		if (query.scene) {
			let scene = decodeURIComponent(query.scene);
			if (scene) {
				uni.setStorageSync("shaoyisao", 1);
				uni.setStorageSync("scene", scene);

				if (!uni.getStorageSync("userInfo")) {
					this.$refs.userInfo.init();
					return;
				}
				if (!uni.getStorageSync("token")) {
					this.$refs.userInfo.init();
					return;
				}
				// 获取我的船只列表
				this.selectsteamshiplist();

				setTimeout(() => {
					uni.navigateTo({
						url: `/pages_food/foodIndex/index`
					});
				}, 800)
			} else {
				this.$showToast(`无效二维码~~~`);
				uni.navigateTo({
					url: `/pages/index/index`
				})
			}
		}
	},

	onLaunch(query) {
		console.log(query, "========我在测试二维码99999")
		if (query.scene) {
			let scene = decodeURIComponent(options.query.scene);
			// 后续处理scene
		}
	}
}
