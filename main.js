import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false

// uview
import uView from "uview-ui"
Vue.use(uView)

 
// 域名
import {
	BASE_URL
} from "./common/env"
Vue.prototype.BASE_URL = BASE_URL;

// 接口请求
import request from './common/request'
Vue.prototype.$http = request

//全局css 
import "@/static/css/common.scss"

// 加载框
Vue.prototype.$showLoading = val => {
	uni.showLoading({
		title: val ? val : '',
		mask: true
	})
}

// 提示信息
Vue.prototype.$showToast = (val,time) => {
	uni.hideToast();
	uni.showToast({
		icon: 'none',
		title: val,
		duration:time?time:1500
	})
}

// 页面加载动画
import loading from './components/loading/loading.vue'
Vue.component('loading', loading)

App.mpType = 'app'
const app = new Vue({
	...App
})
app.$mount()

 
