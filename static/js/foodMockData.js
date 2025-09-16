/**
 * 菜单模块静态数据
 * 包含菜品分类、菜品列表、菜品详情等信息
 * @author AI Assistant
 * @date 2025-01-16
 */

// 菜品分类数据
const foodCategories = [
  {
    shipDictId: "cat_001",
    dictLabel: "海鲜类",
    dictType: 1,
    sort: 1,
    status: 1,
    description: "新鲜海鲜，现捕现做"
  },
  {
    shipDictId: "cat_002", 
    dictLabel: "热菜",
    dictType: 1,
    sort: 2,
    status: 1,
    description: "经典热菜，口味丰富"
  },
  {
    shipDictId: "cat_003",
    dictLabel: "凉菜",
    dictType: 1,
    sort: 3,
    status: 1,
    description: "清爽凉菜，开胃解腻"
  },
  {
    shipDictId: "cat_004",
    dictLabel: "汤品",
    dictType: 1,
    sort: 4,
    status: 1,
    description: "营养汤品，滋补养生"
  },
  {
    shipDictId: "cat_005",
    dictLabel: "主食",
    dictType: 1,
    sort: 5,
    status: 1,
    description: "特色主食，饱腹美味"
  },
  {
    shipDictId: "cat_006",
    dictLabel: "饮品",
    dictType: 1,
    sort: 6,
    status: 1,
    description: "特色饮品，清爽解渴"
  }
];

// 菜品列表数据
const foodList = [
  // 海鲜类
  {
    foodId: "food_001",
    foodName: "清蒸石斑鱼",
    price: 88.00,
    originalPrice: 108.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwZGlzaHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_001",
    shipDictLabel: "海鲜类",
    description: "新鲜石斑鱼，清蒸保持原味，肉质鲜嫩",
    ingredients: ["石斑鱼", "生姜", "葱", "料酒", "蒸鱼豉油"],
    spicyLevel: 0,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "120卡/100g",
      protein: "22g",
      fat: "3g",
      carbs: "1g"
    }
  },
  {
    foodId: "food_002",
    foodName: "蒜蓉粉丝蒸扇贝",
    price: 68.00,
    originalPrice: 88.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzY2FsbG9wJTIwZGlzaHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_001",
    shipDictLabel: "海鲜类",
    description: "新鲜扇贝配蒜蓉粉丝，口感丰富",
    ingredients: ["扇贝", "粉丝", "蒜蓉", "葱花", "蒸鱼豉油"],
    spicyLevel: 0,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "95卡/100g",
      protein: "18g",
      fat: "2g",
      carbs: "8g"
    }
  },
  {
    foodId: "food_003",
    foodName: "白灼基围虾",
    price: 58.00,
    originalPrice: 78.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBkaXNofGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_001",
    shipDictLabel: "海鲜类",
    description: "新鲜基围虾，白灼保持鲜甜",
    ingredients: ["基围虾", "生姜", "料酒", "生抽"],
    spicyLevel: 0,
    isRecommended: false,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "85卡/100g",
      protein: "20g",
      fat: "1g",
      carbs: "0g"
    }
  },
  
  // 热菜类
  {
    foodId: "food_004",
    foodName: "宫保鸡丁",
    price: 38.00,
    originalPrice: 48.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwZGlzaHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_002",
    shipDictLabel: "热菜",
    description: "经典川菜，鸡肉嫩滑，花生香脆",
    ingredients: ["鸡胸肉", "花生", "干辣椒", "花椒", "葱", "姜", "蒜"],
    spicyLevel: 2,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "180卡/100g",
      protein: "25g",
      fat: "8g",
      carbs: "12g"
    }
  },
  {
    foodId: "food_005",
    foodName: "麻婆豆腐",
    price: 28.00,
    originalPrice: 35.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHx0b2Z1JTIwZGlzaHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_002",
    shipDictLabel: "热菜",
    description: "经典川菜，豆腐嫩滑，麻辣鲜香",
    ingredients: ["嫩豆腐", "猪肉末", "豆瓣酱", "花椒", "葱", "蒜"],
    spicyLevel: 3,
    isRecommended: false,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "120卡/100g",
      protein: "12g",
      fat: "6g",
      carbs: "8g"
    }
  },
  {
    foodId: "food_006",
    foodName: "糖醋里脊",
    price: 42.00,
    originalPrice: 52.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxwb3JrJTIwZGlzaHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_002",
    shipDictLabel: "热菜",
    description: "酸甜可口，外酥内嫩",
    ingredients: ["猪里脊", "鸡蛋", "面粉", "番茄酱", "白糖", "醋"],
    spicyLevel: 0,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "220卡/100g",
      protein: "20g",
      fat: "12g",
      carbs: "15g"
    }
  },
  
  // 凉菜类
  {
    foodId: "food_007",
    foodName: "凉拌黄瓜",
    price: 12.00,
    originalPrice: 15.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxjdWN1bWJlciUyMHNhbGFkfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_003",
    shipDictLabel: "凉菜",
    description: "清爽脆嫩，开胃解腻",
    ingredients: ["黄瓜", "蒜泥", "醋", "生抽", "香油"],
    spicyLevel: 1,
    isRecommended: false,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "15卡/100g",
      protein: "1g",
      fat: "0g",
      carbs: "3g"
    }
  },
  {
    foodId: "food_008",
    foodName: "口水鸡",
    price: 35.00,
    originalPrice: 45.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwc2FsYWR8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_003",
    shipDictLabel: "凉菜",
    description: "麻辣鲜香，鸡肉嫩滑",
    ingredients: ["鸡腿", "花生", "芝麻", "辣椒油", "花椒", "葱"],
    spicyLevel: 3,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "180卡/100g",
      protein: "25g",
      fat: "8g",
      carbs: "5g"
    }
  },
  
  // 汤品类
  {
    foodId: "food_009",
    foodName: "冬瓜排骨汤",
    price: 32.00,
    originalPrice: 40.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzb3VwJTIwZGlzaHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_004",
    shipDictLabel: "汤品",
    description: "清淡营养，清热解腻",
    ingredients: ["冬瓜", "排骨", "生姜", "盐", "料酒"],
    spicyLevel: 0,
    isRecommended: false,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "80卡/100g",
      protein: "8g",
      fat: "3g",
      carbs: "5g"
    }
  },
  {
    foodId: "food_010",
    foodName: "银耳莲子汤",
    price: 25.00,
    originalPrice: 30.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzb3VwJTIwZGlzaHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_004",
    shipDictLabel: "汤品",
    description: "滋润养颜，清甜可口",
    ingredients: ["银耳", "莲子", "红枣", "冰糖"],
    spicyLevel: 0,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "60卡/100g",
      protein: "2g",
      fat: "0g",
      carbs: "15g"
    }
  },
  
  // 主食类
  {
    foodId: "food_011",
    foodName: "扬州炒饭",
    price: 28.00,
    originalPrice: 35.00,
    foodUnit: "份",
    imgPath: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2V8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_005",
    shipDictLabel: "主食",
    description: "粒粒分明，香味浓郁",
    ingredients: ["米饭", "鸡蛋", "火腿", "虾仁", "青豆", "胡萝卜"],
    spicyLevel: 0,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "200卡/100g",
      protein: "8g",
      fat: "6g",
      carbs: "35g"
    }
  },
  {
    foodId: "food_012",
    foodName: "小笼包",
    price: 22.00,
    originalPrice: 28.00,
    foodUnit: "笼",
    imgPath: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxkdW1wbGluZ3xlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_005",
    shipDictLabel: "主食",
    description: "皮薄馅大，汤汁丰富",
    ingredients: ["面粉", "猪肉", "虾仁", "生姜", "料酒", "生抽"],
    spicyLevel: 0,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "180卡/100g",
      protein: "12g",
      fat: "8g",
      carbs: "20g"
    }
  },
  
  // 饮品类
  {
    foodId: "food_013",
    foodName: "鲜榨橙汁",
    price: 18.00,
    originalPrice: 22.00,
    foodUnit: "杯",
    imgPath: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxvcmluZ2UlMjBqdWljZXxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_006",
    shipDictLabel: "饮品",
    description: "新鲜橙子现榨，维C丰富",
    ingredients: ["新鲜橙子", "冰块"],
    spicyLevel: 0,
    isRecommended: false,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "45卡/100g",
      protein: "1g",
      fat: "0g",
      carbs: "11g"
    }
  },
  {
    foodId: "food_014",
    foodName: "柠檬蜂蜜茶",
    price: 15.00,
    originalPrice: 18.00,
    foodUnit: "杯",
    imgPath: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxsZW1vbiUyMHRlYXxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    shipDictId: "cat_006",
    shipDictLabel: "饮品",
    description: "清香怡人，润燥养颜",
    ingredients: ["柠檬", "蜂蜜", "茶叶", "热水"],
    spicyLevel: 0,
    isRecommended: true,
    available: true,
    quantity: 0,
    isshow: true,
    nutrition: {
      calories: "25卡/100g",
      protein: "0g",
      fat: "0g",
      carbs: "6g"
    }
  }
];

/**
 * 获取菜品分类列表
 * @param {Object} params - 查询参数
 * @param {string} params.dictType - 字典类型
 * @param {string} params.steamshipId - 船只ID
 * @returns {Promise<Object>} 返回菜品分类列表数据
 */
export const getFoodCategories = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      code: 200,
      data: {
        1: foodCategories // 按照原API格式返回
      },
      message: "获取菜品分类成功"
    };
  } catch (error) {
    console.error("获取菜品分类失败:", error);
    return {
      code: 500,
      data: {},
      message: "获取菜品分类失败"
    };
  }
};

/**
 * 获取菜品列表
 * @param {Object} params - 查询参数
 * @param {number} params.pageNumber - 页码
 * @param {number} params.pageSize - 每页数量
 * @param {string} params.steamshipId - 船只ID
 * @param {string} params.foodName - 菜品名称
 * @param {string} params.shipDictId - 分类ID
 * @returns {Promise<Object>} 返回菜品列表数据
 */
export const getFoodList = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 400));
    
    let filteredFoods = [...foodList];
    
    // 根据分类过滤
    if (params.shipDictId) {
      filteredFoods = filteredFoods.filter(food => food.shipDictId === params.shipDictId);
    }
    
    // 根据名称搜索
    if (params.foodName) {
      filteredFoods = filteredFoods.filter(food => 
        food.foodName.includes(params.foodName)
      );
    }
    
    // 分页处理
    const startIndex = (params.pageNumber - 1) * params.pageSize;
    const endIndex = startIndex + params.pageSize;
    const paginatedFoods = filteredFoods.slice(startIndex, endIndex);
    
    return {
      code: 200,
      data: {
        data: paginatedFoods,
        foodList: paginatedFoods, // 保持与原API格式一致
        total: filteredFoods.length,
        pageNumber: params.pageNumber,
        pageSize: params.pageSize
      },
      message: "获取菜品列表成功"
    };
  } catch (error) {
    console.error("获取菜品列表失败:", error);
    return {
      code: 500,
      data: { data: [], foodList: [], total: 0 },
      message: "获取菜品列表失败"
    };
  }
};

/**
 * 获取菜品详情
 * @param {string} foodId - 菜品ID
 * @returns {Promise<Object>} 返回菜品详情数据
 */
export const getFoodDetail = async (foodId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const food = foodList.find(item => item.foodId === foodId);
    if (!food) {
      return {
        code: 404,
        data: null,
        message: "菜品不存在"
      };
    }
    
    return {
      code: 200,
      data: food,
      message: "获取菜品详情成功"
    };
  } catch (error) {
    console.error("获取菜品详情失败:", error);
    return {
      code: 500,
      data: null,
      message: "获取菜品详情失败"
    };
  }
};

/**
 * 搜索菜品
 * @param {Object} params - 搜索参数
 * @param {string} params.keyword - 搜索关键词
 * @param {string} params.steamshipId - 船只ID
 * @returns {Promise<Object>} 返回搜索结果
 */
export const searchFood = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const keyword = params.keyword || '';
    const filteredFoods = foodList.filter(food => 
      food.foodName.includes(keyword) || 
      food.description.includes(keyword) ||
      food.ingredients.some(ingredient => ingredient.includes(keyword))
    );
    
    return {
      code: 200,
      data: {
        data: filteredFoods,
        total: filteredFoods.length
      },
      message: "搜索菜品成功"
    };
  } catch (error) {
    console.error("搜索菜品失败:", error);
    return {
      code: 500,
      data: { data: [], total: 0 },
      message: "搜索菜品失败"
    };
  }
};

/**
 * 获取推荐菜品
 * @param {string} steamshipId - 船只ID
 * @returns {Promise<Object>} 返回推荐菜品数据
 */
export const getRecommendedFoods = async (steamshipId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const recommendedFoods = foodList.filter(food => food.isRecommended);
    
    return {
      code: 200,
      data: recommendedFoods,
      message: "获取推荐菜品成功"
    };
  } catch (error) {
    console.error("获取推荐菜品失败:", error);
    return {
      code: 500,
      data: [],
      message: "获取推荐菜品失败"
    };
  }
};

/**
 * 创建菜品订单
 * @param {Object} orderData - 订单数据
 * @returns {Promise<Object>} 返回订单创建结果
 */
export const createFoodOrder = async (orderData) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const orderId = "FOOD_" + Date.now();
    
    return {
      code: 200,
      data: {
        orderId: orderId,
        orderNo: orderId,
        status: "PENDING_PAYMENT",
        totalAmount: orderData.totalAmount,
        foodList: orderData.foodList,
        tableNo: orderData.tableNo,
        createTime: new Date().toISOString()
      },
      message: "菜品订单创建成功"
    };
  } catch (error) {
    console.error("创建菜品订单失败:", error);
    return {
      code: 500,
      data: null,
      message: "创建菜品订单失败"
    };
  }
};

/**
 * 模拟菜品支付
 * @param {string} orderId - 订单ID
 * @returns {Promise<Object>} 返回支付结果
 */
export const simulateFoodPayment = async (orderId) => {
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
      message: "菜品支付成功"
    };
  } catch (error) {
    console.error("菜品支付失败:", error);
    return {
      code: 500,
      data: null,
      message: "菜品支付失败"
    };
  }
};
