import { BASE_URL } from './env.js'

// 引入Mock数据
import { MOCK_ENABLED, MOCK_DELAY, LOG_MOCK_REQUESTS } from './env';
import { drinkTypeList } from '../mock/drink/drink-type.mock';
import { drinkItemList } from '../mock/drink/drink-item.mock';
import { scrapItemList } from '../mock/drink/scrap-item.mock';
import { drinkOrderMock } from '../mock/drink/drink-order.mock';

// Mock响应构建函数
const buildMockResponse = (data) => {
  return new Promise(resolve => {
    if (LOG_MOCK_REQUESTS) {
      console.log('Mock response:', data);
    }
    setTimeout(() => resolve(data), MOCK_DELAY);
  });
};

// Mock请求处理函数
const handleMockRequest = (requestData) => {
  const url = requestData.url;

  if (url.startsWith('/fishery/drink/type/page-drink-type-list')) {
    return buildMockResponse({
      code: 200,
      msg: 'success',
      data: {
        data: drinkTypeList
      }
    });
  }

  if (url.startsWith('/fishery/drink/page-drink-list')) {
    const pageNumber = requestData.data.pageNumber || 1;
    const pageSize = requestData.data.pageSize || 10;
    const startIndex = (pageNumber - 1) * pageSize;
    const paginatedData = {
      total: drinkItemList.length,
      data: drinkItemList.slice(startIndex, startIndex + pageSize)
    };
    return buildMockResponse({
      code: 200,
      msg: 'success',
      data: paginatedData
    });
  }

  if (url.startsWith('/fishery/drink/get-drink-detail')) {
    const drinkId = requestData.data.drinkId;
    const drinkDetail = [...drinkItemList, ...scrapItemList].find(
      item => item.drinkId === drinkId
    );
    return buildMockResponse({
      code: drinkDetail ? 200 : 404,
      msg: drinkDetail ? 'success' : '饮品不存在',
      data: drinkDetail
    });
  }

  if (url.startsWith('/fishery/drink/scrap/get-drink-scrap-by-id')) {
    const scrapId = url.substring(url.lastIndexOf('/') + 1);
    const scrapDetail = scrapItemList.find(item => item.drinkId === scrapId);
    return buildMockResponse({
      code: scrapDetail ? 200 : 404,
      msg: scrapDetail ? 'success' : '小料不存在',
      data: scrapDetail
    });
  }

  if (url.startsWith('/fishery/order/add-drink-order')) {
    return buildMockResponse({
      code: 200,
      msg: 'success',
      data: {
        orderId: `order_${Date.now()}`,
        orderNo: `${new Date().getTime().toString().substr(0, 10)}${Math.floor(Math.random() * 1000)}`
      }
    });
  }

  if (url.startsWith('/fishery/wechat/order/prepay')) {
    return buildMockResponse({
      code: 200,
      msg: 'success',
      data: {
        prepayId: `prepay_${Date.now()}`,
        timeStamp: Date.now().toString(),
        nonceStr: Math.random().toString(36).substr(2, 15),
        package: 'Sign=WXPay'
      }
    });
  }

  return null; // URL not mocked
};

// 修改原始的request函数
const request = async data => {
  let requestData = {}
  
  if(uni.getStorageSync('token')) {
    requestData.header = { Authorization: uni.getStorageSync('token'), ...data.header ? data.header : {} }
  };
  
  requestData.url = data.url;
  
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
  
  // 检查是否启用Mock模式
  if (MOCK_ENABLED) {
    const mockResponse = handleMockRequest(requestData);
    if (mockResponse) {
      const response = await mockResponse; const error = null;
      end = new Date()
      
      if (error) {
        uni.showToast({
          icon: 'none',
          title: `${error.errMsg} \n ${requestData.url}`,
          duration: 4500
        })
        return Promise.reject('error')
      } else {
        if(data.type == 'custom') return response.data;
        
        if (response.data && response.data.code == 200) {
          return response.data
        } else {
          if(response.data.code == 401) {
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
                title: response.data.msg ? response.data.msg : response.data,
                duration: 5000
              })
            }
          }
          return Promise.reject(response)
        }
      }
    }
  }
  
  // 如果未匹配Mock请求或Mock模式未启用，则使用真实API
  requestData.url = BASE_URL + data.url;
  const [error, response] = await uni.request(requestData)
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
