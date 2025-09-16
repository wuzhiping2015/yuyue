import Vue from "vue"
var toast = new Vue({});
export const fishcomment = {
	data() {
		return {
			menuList: [{
					price: "订票",
					thumb: "https://images.unsplash.com/photo-1549989476-69a92fa57c36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxjcnVpc2UlMjBzaGlwfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=128&h=128",
					url: "/pages_door/doorTicketIndex/index",
				},
				{
					price: "订房",
					thumb: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJlZHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=128&h=128",
					url: "/pages_room/roomTicketIndex/index",
				},
				{
					price: "菜单",
					thumb: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwbWVudXxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=128&h=128",
					url: "/pages_food/foodIndex/index",
				},
				{
					price: "渔货",
					thumb: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZpc2h8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=128&h=128",
					url: "/pages_shop/shopIndex/index",
				},
				{
					price: "饮品",
					thumb: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjdXB8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=128&h=128",
					url: "/pages_drink/drink/index",
				},
				{
					price: "兑换码",
					thumb: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwY2FyZHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=128&h=128",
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
