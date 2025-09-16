import { BASE_URL } from './env.js'

const request = async data => {
	let requestData = {}
	
	if(uni.getStorageSync('token')) {
		requestData.header = { Authorization: uni.getStorageSync('token'), ...data.header ? data.header : {} }
	};
	
	requestData.url = BASE_URL + data.url;

	// 请求类型
	let method = ""
	if (data.method) {
		method = data.method
	} else {
		if (data.url.substr(data.url.lastIndexOf("/") + 1, 3) === "get") {
			method = "GET"
		} else {
			method = "POST"
		}
	}
	requestData.method = method;
	requestData.timeout=2000;
	
	requestData.data = data.data ? data.data : {};
	
	var start = ''
	var end = ''

	start = new Date()
	var [error, response] = await uni.request(requestData)
	
	
	// await uni.request(requestData).then((res,data)=>{
	// 	console.log(res,data,"*************>>>>1");
	// })
	// console.log(error, response,"*************>>>>2");
	
	
	end = new Date()
	
	if (error) {
		uni.showToast({
			icon: 'none',
			title: `${error.errMsg} \n ${requestData.url}`,
			duration: 4500
		})
		return Promise.reject('error')
	} else {
		// console.log(
		// '----------SATAT----------', 
		// "\n接口：", data.url, 
		// "\n参数：", data.data ? data.data : null, 
		// "\n返回：", response.data, 
		// "\n时长：", end - start,
		// '\n-----------END-----------')

		if(data.type == 'custom') return response.data;
		
		if (response.data && response.data.code == 200) {
			return response.data
		} else {
			if(response.data.code == 401) {
				// uni.removeStorageSync('token')
				// uni.removeStorageSync('userInfo')
				uni.showToast({
					icon: 'none',
					title: '登录失效，请重新登录',
					duration: 2000
				})
				setTimeout(() => {
					uni.navigateTo({
						url: '/pages/login/login'
					})
				}, 2000)
				return
			}
			
			if (!data.hideErrorMessage) {
				if(response.data) {
					uni.showToast({
						icon: 'none',
						title: response.data.msg ? response.data.msg : response.data, // response.data.substring(0, 150) ||
						duration: 5000
					})
				}
			}
			return Promise.reject(response)
		}
	}
}

export default request
