/**
 * 鱼货模块静态数据
 * 包含商品分类、商品列表、商品详情等信息
 * @author AI Assistant
 * @date 2025-01-16
 */

// 商品分类数据
const goodsCategories = [
  {
    shipDictId: "goods_cat_001",
    dictLabel: "新鲜海鲜",
    dictType: 0,
    sort: 1,
    status: 1,
    description: "当日捕捞，新鲜直达"
  },
  {
    shipDictId: "goods_cat_002",
    dictLabel: "冷冻海鲜",
    dictType: 0,
    sort: 2,
    status: 1,
    description: "急速冷冻，保持鲜味"
  },
  {
    shipDictId: "goods_cat_003",
    dictLabel: "海鲜干货",
    dictType: 0,
    sort: 3,
    status: 1,
    description: "传统工艺，风味独特"
  },
  {
    shipDictId: "goods_cat_004",
    dictLabel: "海鲜罐头",
    dictType: 0,
    sort: 4,
    status: 1,
    description: "方便保存，即开即食"
  },
  {
    shipDictId: "goods_cat_005",
    dictLabel: "海鲜调料",
    dictType: 0,
    sort: 5,
    status: 1,
    description: "专业调料，提升鲜味"
  }
];

// 商品列表数据
const goodsList = [
  // 新鲜海鲜
  {
    goodsId: "goods_001",
    goodsName: "野生大黄鱼",
    price: 128.00,
    originalPrice: 158.00,
    goodsUnit: "斤",
    imgPath: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjBmaXNoJTIwc2VhZm9vZHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_001",
    shipDictLabel: "新鲜海鲜",
    description: "野生大黄鱼，肉质鲜美，营养丰富",
    weight: "1-1.5斤",
    origin: "东海海域",
    storage: "冷藏保存",
    shelfLife: "3天",
    count: 0,
    available: true,
    isRecommended: true,
    nutrition: {
      protein: "18g/100g",
      fat: "2g/100g",
      calories: "90卡/100g"
    }
  },
  {
    goodsId: "goods_002",
    goodsName: "新鲜带鱼",
    price: 45.00,
    originalPrice: 58.00,
    goodsUnit: "斤",
    imgPath: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxyaWJib25maXNoJTIwc2VhZm9vZHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_001",
    shipDictLabel: "新鲜海鲜",
    description: "新鲜带鱼，银光闪闪，肉质细嫩",
    weight: "0.8-1.2斤",
    origin: "黄海海域",
    storage: "冷藏保存",
    shelfLife: "2天",
    count: 0,
    available: true,
    isRecommended: false,
    nutrition: {
      protein: "16g/100g",
      fat: "4g/100g",
      calories: "110卡/100g"
    }
  },
  {
    goodsId: "goods_003",
    goodsName: "活蹦乱跳的基围虾",
    price: 68.00,
    originalPrice: 88.00,
    goodsUnit: "斤",
    imgPath: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBzZWFmb29kfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_001",
    shipDictLabel: "新鲜海鲜",
    description: "活蹦乱跳的基围虾，新鲜度极高",
    weight: "0.5-0.8斤",
    origin: "南海海域",
    storage: "活水保存",
    shelfLife: "1天",
    count: 0,
    available: true,
    isRecommended: true,
    nutrition: {
      protein: "20g/100g",
      fat: "1g/100g",
      calories: "85卡/100g"
    }
  },
  
  // 冷冻海鲜
  {
    goodsId: "goods_004",
    goodsName: "冷冻三文鱼片",
    price: 88.00,
    originalPrice: 108.00,
    goodsUnit: "盒",
    imgPath: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzYWxtb24lMjBmaXNoJTIwc2VhZm9vZHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_002",
    shipDictLabel: "冷冻海鲜",
    description: "挪威进口三文鱼，急速冷冻保持新鲜",
    weight: "500g/盒",
    origin: "挪威",
    storage: "冷冻保存",
    shelfLife: "12个月",
    count: 0,
    available: true,
    isRecommended: true,
    nutrition: {
      protein: "22g/100g",
      fat: "12g/100g",
      calories: "180卡/100g"
    }
  },
  {
    goodsId: "goods_005",
    goodsName: "冷冻扇贝肉",
    price: 35.00,
    originalPrice: 45.00,
    goodsUnit: "袋",
    imgPath: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzY2FsbG9wJTIwc2VhZm9vZHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_002",
    shipDictLabel: "冷冻海鲜",
    description: "新鲜扇贝肉，去壳处理，方便烹饪",
    weight: "300g/袋",
    origin: "渤海海域",
    storage: "冷冻保存",
    shelfLife: "6个月",
    count: 0,
    available: true,
    isRecommended: false,
    nutrition: {
      protein: "19g/100g",
      fat: "1g/100g",
      calories: "85卡/100g"
    }
  },
  
  // 海鲜干货
  {
    goodsId: "goods_006",
    goodsName: "野生海参",
    price: 288.00,
    originalPrice: 368.00,
    goodsUnit: "斤",
    imgPath: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzZWFjdW1iZXIlMjBzZWFmb29kfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_003",
    shipDictLabel: "海鲜干货",
    description: "野生海参，营养丰富，滋补佳品",
    weight: "0.3-0.5斤",
    origin: "渤海海域",
    storage: "干燥保存",
    shelfLife: "24个月",
    count: 0,
    available: true,
    isRecommended: true,
    nutrition: {
      protein: "55g/100g",
      fat: "1g/100g",
      calories: "260卡/100g"
    }
  },
  {
    goodsId: "goods_007",
    goodsName: "干贝",
    price: 158.00,
    originalPrice: 198.00,
    goodsUnit: "斤",
    imgPath: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMHNjYWxscG9wJTIwc2VhZm9vZHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_003",
    shipDictLabel: "海鲜干货",
    description: "优质干贝，味道鲜美，煲汤佳品",
    weight: "0.2-0.3斤",
    origin: "南海海域",
    storage: "干燥保存",
    shelfLife: "18个月",
    count: 0,
    available: true,
    isRecommended: false,
    nutrition: {
      protein: "60g/100g",
      fat: "2g/100g",
      calories: "280卡/100g"
    }
  },
  
  // 海鲜罐头
  {
    goodsId: "goods_008",
    goodsName: "金枪鱼罐头",
    price: 25.00,
    originalPrice: 32.00,
    goodsUnit: "罐",
    imgPath: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHx0dW5hJTIwY2FufGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_004",
    shipDictLabel: "海鲜罐头",
    description: "优质金枪鱼罐头，即开即食",
    weight: "185g/罐",
    origin: "太平洋",
    storage: "常温保存",
    shelfLife: "36个月",
    count: 0,
    available: true,
    isRecommended: true,
    nutrition: {
      protein: "25g/100g",
      fat: "8g/100g",
      calories: "150卡/100g"
    }
  },
  {
    goodsId: "goods_009",
    goodsName: "沙丁鱼罐头",
    price: 18.00,
    originalPrice: 25.00,
    goodsUnit: "罐",
    imgPath: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzYXJkaW5lJTIwY2FufGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_004",
    shipDictLabel: "海鲜罐头",
    description: "新鲜沙丁鱼罐头，营养丰富",
    weight: "120g/罐",
    origin: "大西洋",
    storage: "常温保存",
    shelfLife: "24个月",
    count: 0,
    available: true,
    isRecommended: false,
    nutrition: {
      protein: "22g/100g",
      fat: "12g/100g",
      calories: "180卡/100g"
    }
  },
  
  // 海鲜调料
  {
    goodsId: "goods_010",
    goodsName: "海鲜酱油",
    price: 28.00,
    originalPrice: 35.00,
    goodsUnit: "瓶",
    imgPath: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwc2F1Y2V8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_005",
    shipDictLabel: "海鲜调料",
    description: "特制海鲜酱油，提升海鲜鲜味",
    weight: "500ml/瓶",
    origin: "广东",
    storage: "常温保存",
    shelfLife: "24个月",
    count: 0,
    available: true,
    isRecommended: true,
    nutrition: {
      protein: "8g/100g",
      fat: "0g/100g",
      calories: "40卡/100g"
    }
  },
  {
    goodsId: "goods_011",
    goodsName: "海鲜调味料",
    price: 15.00,
    originalPrice: 20.00,
    goodsUnit: "包",
    imgPath: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwc3BpY2V8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "goods_cat_005",
    shipDictLabel: "海鲜调料",
    description: "海鲜专用调味料，一包搞定",
    weight: "50g/包",
    origin: "福建",
    storage: "干燥保存",
    shelfLife: "18个月",
    count: 0,
    available: true,
    isRecommended: false,
    nutrition: {
      protein: "5g/100g",
      fat: "2g/100g",
      calories: "30卡/100g"
    }
  }
];

/**
 * 获取商品分类列表
 * @param {Object} params - 查询参数
 * @param {string} params.dictType - 字典类型
 * @param {string} params.steamshipId - 船只ID
 * @returns {Promise<Object>} 返回商品分类列表数据
 */
export const getGoodsCategories = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      code: 200,
      data: {
        0: goodsCategories // 按照原API格式返回
      },
      message: "获取商品分类成功"
    };
  } catch (error) {
    console.error("获取商品分类失败:", error);
    return {
      code: 500,
      data: {},
      message: "获取商品分类失败"
    };
  }
};

/**
 * 获取商品列表
 * @param {Object} params - 查询参数
 * @param {number} params.pageNumber - 页码
 * @param {number} params.pageSize - 每页数量
 * @param {string} params.steamshipId - 船只ID
 * @param {string} params.goodsName - 商品名称
 * @param {string} params.shipDictId - 分类ID
 * @returns {Promise<Object>} 返回商品列表数据
 */
export const getGoodsList = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 400));
    
    let filteredGoods = [...goodsList];
    
    // 根据分类过滤
    if (params.shipDictId) {
      filteredGoods = filteredGoods.filter(goods => goods.shipDictId === params.shipDictId);
    }
    
    // 根据名称搜索
    if (params.goodsName) {
      filteredGoods = filteredGoods.filter(goods => 
        goods.goodsName.includes(params.goodsName) ||
        goods.description.includes(params.goodsName)
      );
    }
    
    // 分页处理
    const startIndex = (params.pageNumber - 1) * params.pageSize;
    const endIndex = startIndex + params.pageSize;
    const paginatedGoods = filteredGoods.slice(startIndex, endIndex);
    
    return {
      code: 200,
      data: {
        data: paginatedGoods,
        total: filteredGoods.length,
        pageNumber: params.pageNumber,
        pageSize: params.pageSize
      },
      message: "获取商品列表成功"
    };
  } catch (error) {
    console.error("获取商品列表失败:", error);
    return {
      code: 500,
      data: { data: [], total: 0 },
      message: "获取商品列表失败"
    };
  }
};

/**
 * 获取商品详情
 * @param {string} goodsId - 商品ID
 * @returns {Promise<Object>} 返回商品详情数据
 */
export const getGoodsDetail = async (goodsId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const goods = goodsList.find(item => item.goodsId === goodsId);
    if (!goods) {
      return {
        code: 404,
        data: null,
        message: "商品不存在"
      };
    }
    
    return {
      code: 200,
      data: goods,
      message: "获取商品详情成功"
    };
  } catch (error) {
    console.error("获取商品详情失败:", error);
    return {
      code: 500,
      data: null,
      message: "获取商品详情失败"
    };
  }
};

/**
 * 搜索商品
 * @param {Object} params - 搜索参数
 * @param {string} params.keyword - 搜索关键词
 * @param {string} params.steamshipId - 船只ID
 * @returns {Promise<Object>} 返回搜索结果
 */
export const searchGoods = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const keyword = params.keyword || '';
    const filteredGoods = goodsList.filter(goods => 
      goods.goodsName.includes(keyword) || 
      goods.description.includes(keyword) ||
      goods.origin.includes(keyword)
    );
    
    return {
      code: 200,
      data: {
        data: filteredGoods,
        total: filteredGoods.length
      },
      message: "搜索商品成功"
    };
  } catch (error) {
    console.error("搜索商品失败:", error);
    return {
      code: 500,
      data: { data: [], total: 0 },
      message: "搜索商品失败"
    };
  }
};

/**
 * 获取推荐商品
 * @param {string} steamshipId - 船只ID
 * @param {number} limit - 限制数量
 * @returns {Promise<Object>} 返回推荐商品数据
 */
export const getRecommendedGoods = async (steamshipId, limit = 5) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // 按推荐状态排序，取前N条
    const recommendedGoods = goodsList
      .filter(goods => goods.isRecommended)
      .slice(0, limit);
    
    return {
      code: 200,
      data: recommendedGoods,
      message: "获取推荐商品成功"
    };
  } catch (error) {
    console.error("获取推荐商品失败:", error);
    return {
      code: 500,
      data: [],
      message: "获取推荐商品失败"
    };
  }
};

/**
 * 创建商品订单
 * @param {Object} orderData - 订单数据
 * @returns {Promise<Object>} 返回订单创建结果
 */
export const createGoodsOrder = async (orderData) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const orderId = "GOODS_" + Date.now();
    
    return {
      code: 200,
      data: {
        orderId: orderId,
        orderNo: orderId,
        status: "PENDING_PAYMENT",
        totalAmount: orderData.totalAmount,
        goodsList: orderData.goodsList,
        createTime: new Date().toISOString()
      },
      message: "商品订单创建成功"
    };
  } catch (error) {
    console.error("创建商品订单失败:", error);
    return {
      code: 500,
      data: null,
      message: "创建商品订单失败"
    };
  }
};

/**
 * 模拟商品支付
 * @param {string} orderId - 订单ID
 * @returns {Promise<Object>} 返回支付结果
 */
export const simulateGoodsPayment = async (orderId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      code: 200,
      data: {
        orderId: orderId,
        paymentId: "PAY_" + Date.now(),
        status: "SUCCESS",
        payTime: new Date().toISOString()
      },
      message: "商品支付成功"
    };
  } catch (error) {
    console.error("商品支付失败:", error);
    return {
      code: 500,
      data: null,
      message: "商品支付失败"
    };
  }
};
