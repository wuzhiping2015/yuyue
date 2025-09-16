/**
 * 订票模块静态数据
 * 包含船只列表、码头列表、票务信息等
 * @author AI Assistant
 * @date 2025-01-16
 */

// 船只列表数据
const steamshipList = [
  {
    steamshipId: "ship_001",
    name: "宏东号豪华游轮",
    description: "全新豪华游轮，配备现代化设施",
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHx5YWNodHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    capacity: 500,
    status: 1
  },
  {
    steamshipId: "ship_002", 
    name: "海洋之星号",
    description: "经典游轮，舒适温馨",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwY3J1aXNlfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    capacity: 300,
    status: 1
  },
  {
    steamshipId: "ship_003",
    name: "渔舟唱晚号", 
    description: "传统渔船改造，体验渔家风情",
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxmaXNoaW5nJTIwYm9hdHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    capacity: 150,
    status: 1
  }
];

// 码头列表数据
const wharfList = [
  {
    wharfId: "wharf_001",
    wharfName: "厦门国际邮轮码头",
    address: "厦门市思明区鹭江道",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxwb3J0JTIwaGFyYm9yfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    facilities: ["停车场", "候船厅", "餐厅", "商店"],
    status: 1
  },
  {
    wharfId: "wharf_002",
    wharfName: "鼓浪屿码头",
    address: "厦门市思明区鼓浪屿",
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxpc2xhbmQlMjBkb2NrfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    facilities: ["候船厅", "商店"],
    status: 1
  },
  {
    wharfId: "wharf_003",
    wharfName: "曾厝垵码头",
    address: "厦门市思明区曾厝垵",
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMHBvcnR8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    facilities: ["停车场", "候船厅"],
    status: 1
  }
];

// 票务信息数据
const ticketList = [
  {
    ticketId: "ticket_001",
    ticketName: "成人票",
    price: 88.00,
    originalPrice: 120.00,
    description: "适合12岁以上游客",
    features: ["包含船票", "免费茶水", "导游服务"],
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHx0aWNrZXR8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400"
  },
  {
    ticketId: "ticket_002",
    ticketName: "儿童票",
    price: 45.00,
    originalPrice: 60.00,
    description: "适合3-12岁儿童",
    features: ["包含船票", "免费茶水", "儿童座椅"],
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHRpY2tldHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400"
  },
  {
    ticketId: "ticket_003",
    ticketName: "VIP票",
    price: 168.00,
    originalPrice: 200.00,
    description: "享受VIP服务",
    features: ["包含船票", "VIP休息室", "免费餐饮", "专属导游"],
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHx2aXAlMjB0aWNrZXR8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400"
  },
  {
    ticketId: "ticket_004",
    ticketName: "老人票",
    price: 65.00,
    originalPrice: 88.00,
    description: "适合60岁以上老人",
    features: ["包含船票", "免费茶水", "优先登船"],
    available: true,
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwdGlja2V0fGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400"
  }
];

// 预定须知数据
const bookingNotice = {
  content: `
    <div style="line-height: 1.6; color: #333;">
      <h3 style="color: #00387f; margin-bottom: 20px;">预定须知</h3>
      <p><strong>1. 预定时间：</strong>请提前1小时预定，确保有足够时间办理登船手续。</p>
      <p><strong>2. 退改政策：</strong>出发前24小时可免费取消，24小时内取消收取50%手续费。</p>
      <p><strong>3. 登船要求：</strong>请携带有效身份证件，儿童需携带户口本或出生证明。</p>
      <p><strong>4. 安全须知：</strong>登船后请听从工作人员安排，注意安全，照顾好老人和儿童。</p>
      <p><strong>5. 天气影响：</strong>如遇恶劣天气，我们将及时通知并安排改期或退款。</p>
      <p><strong>6. 联系方式：</strong>如有疑问，请拨打客服热线：400-888-8888</p>
    </div>
  `
};

/**
 * 获取船只列表
 * @returns {Promise<Object>} 返回船只列表数据
 */
export const getSteamshipList = async () => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      code: 200,
      data: steamshipList,
      message: "获取船只列表成功"
    };
  } catch (error) {
    console.error("获取船只列表失败:", error);
    return {
      code: 500,
      data: [],
      message: "获取船只列表失败"
    };
  }
};

/**
 * 获取码头列表
 * @param {string} steamshipId - 船只ID
 * @returns {Promise<Object>} 返回码头列表数据
 */
export const getWharfList = async (steamshipId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      code: 200,
      data: wharfList,
      message: "获取码头列表成功"
    };
  } catch (error) {
    console.error("获取码头列表失败:", error);
    return {
      code: 500,
      data: [],
      message: "获取码头列表失败"
    };
  }
};

/**
 * 获取票务列表
 * @param {Object} params - 查询参数
 * @param {string} params.steamshipId - 船只ID
 * @param {string} params.startWharfId - 出发码头ID
 * @param {string} params.leaveWharfId - 离船码头ID
 * @param {string} params.playDate - 出行日期
 * @returns {Promise<Object>} 返回票务列表数据
 */
export const getTicketList = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 400));
    
    return {
      code: 200,
      data: {
        data: ticketList,
        total: ticketList.length,
        pageNumber: 1,
        pageSize: 10
      },
      message: "获取票务列表成功"
    };
  } catch (error) {
    console.error("获取票务列表失败:", error);
    return {
      code: 500,
      data: { data: [], total: 0 },
      message: "获取票务列表失败"
    };
  }
};

/**
 * 获取票务详情
 * @param {string} ticketId - 票务ID
 * @returns {Promise<Object>} 返回票务详情数据
 */
export const getTicketDetail = async (ticketId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const ticket = ticketList.find(item => item.ticketId === ticketId);
    if (!ticket) {
      return {
        code: 404,
        data: null,
        message: "票务信息不存在"
      };
    }
    
    return {
      code: 200,
      data: ticket,
      message: "获取票务详情成功"
    };
  } catch (error) {
    console.error("获取票务详情失败:", error);
    return {
      code: 500,
      data: null,
      message: "获取票务详情失败"
    };
  }
};

/**
 * 获取预定须知
 * @param {string} steamshipId - 船只ID
 * @param {number} remindType - 提醒类型
 * @returns {Promise<Object>} 返回预定须知数据
 */
export const getBookingNotice = async (steamshipId, remindType = 1) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      code: 200,
      data: bookingNotice,
      message: "获取预定须知成功"
    };
  } catch (error) {
    console.error("获取预定须知失败:", error);
    return {
      code: 500,
      data: null,
      message: "获取预定须知失败"
    };
  }
};

/**
 * 创建订票订单
 * @param {Object} orderData - 订单数据
 * @returns {Promise<Object>} 返回订单创建结果
 */
export const createTicketOrder = async (orderData) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const orderId = "TICKET_" + Date.now();
    
    return {
      code: 200,
      data: {
        orderId: orderId,
        orderNo: orderId,
        status: "PENDING_PAYMENT",
        totalAmount: orderData.totalAmount,
        createTime: new Date().toISOString()
      },
      message: "订单创建成功"
    };
  } catch (error) {
    console.error("创建订票订单失败:", error);
    return {
      code: 500,
      data: null,
      message: "创建订票订单失败"
    };
  }
};

/**
 * 模拟支付
 * @param {string} orderId - 订单ID
 * @returns {Promise<Object>} 返回支付结果
 */
export const simulatePayment = async (orderId) => {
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
      message: "支付成功"
    };
  } catch (error) {
    console.error("支付失败:", error);
    return {
      code: 500,
      data: null,
      message: "支付失败"
    };
  }
};
