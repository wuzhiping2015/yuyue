/**
 * 订房模块静态数据
 * 包含房间类型、价格、设施等信息
 * @author AI Assistant
 * @date 2025-01-16
 */

// 房间类型数据
const roomTypes = [
  {
    roomTicketId: "room_001",
    roomTicketName: "豪华海景套房",
    price: 588.00,
    originalPrice: 688.00,
    imgPath: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    perNum: 2,
    adultNum: 2,
    buildInfos: "海景阳台",
    baseInfos: "独立卫浴",
    facilities: ["海景阳台", "独立卫浴", "空调", "WiFi", "电视", "迷你吧"],
    description: "宽敞舒适的海景套房，配备现代化设施，享受无敌海景",
    available: true,
    roomSize: "35㎡",
    bedType: "大床房",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJhdGhyb29tfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJhbGNvbnl8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400"
    ]
  },
  {
    roomTicketId: "room_002",
    roomTicketName: "标准双人间",
    price: 388.00,
    originalPrice: 488.00,
    imgPath: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzdGFuZGFyZCUyMGhvdGVsJTIwcm9vbXxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    perNum: 2,
    adultNum: 2,
    buildInfos: "舒适床品",
    baseInfos: "独立卫浴",
    facilities: ["独立卫浴", "空调", "WiFi", "电视", "电话"],
    description: "温馨舒适的标准双人间，适合商务出行",
    available: true,
    roomSize: "25㎡",
    bedType: "双床房",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzdGFuZGFyZCUyMGhvdGVsJTIwcm9vbXxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJhdGhyb29tfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400"
    ]
  },
  {
    roomTicketId: "room_003",
    roomTicketName: "经济三人间",
    price: 288.00,
    originalPrice: 368.00,
    imgPath: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxidWRnZXQlMjBob3RlbCUyMHJvb218ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    perNum: 3,
    adultNum: 3,
    buildInfos: "经济实惠",
    baseInfos: "公共卫浴",
    facilities: ["公共卫浴", "空调", "WiFi", "电视"],
    description: "经济实惠的三人间，适合家庭或朋友出行",
    available: true,
    roomSize: "20㎡",
    bedType: "三床房",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxidWRnZXQlMjBob3RlbCUyMHJvb218ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400"
    ]
  },
  {
    roomTicketId: "room_004",
    roomTicketName: "豪华家庭套房",
    price: 888.00,
    originalPrice: 1088.00,
    imgPath: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBzdWl0ZSUyMGhvdGVsfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
    perNum: 4,
    adultNum: 4,
    buildInfos: "家庭套房",
    baseInfos: "独立卫浴",
    facilities: ["独立卫浴", "客厅", "厨房", "空调", "WiFi", "电视", "冰箱"],
    description: "宽敞的家庭套房，配备客厅和厨房，适合家庭入住",
    available: true,
    roomSize: "60㎡",
    bedType: "套房",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBzdWl0ZSUyMGhvdGVsfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJhdGhyb29tfGVufDB8fHx8MTcxNjkyNjQzOHww&ixlib=rb-4.0.3&q=80&w=400",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGJhbGNvbnl8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400"
    ]
  }
];

// 房间设施数据
const roomFacilities = [
  {
    facilityId: "facility_001",
    facilityName: "WiFi",
    icon: "wifi",
    description: "免费WiFi"
  },
  {
    facilityId: "facility_002", 
    facilityName: "空调",
    icon: "air-conditioner",
    description: "中央空调"
  },
  {
    facilityId: "facility_003",
    facilityName: "电视",
    icon: "tv",
    description: "液晶电视"
  },
  {
    facilityId: "facility_004",
    facilityName: "独立卫浴",
    icon: "bathroom",
    description: "独立卫生间"
  },
  {
    facilityId: "facility_005",
    facilityName: "阳台",
    icon: "balcony",
    description: "海景阳台"
  },
  {
    facilityId: "facility_006",
    facilityName: "迷你吧",
    icon: "minibar",
    description: "迷你冰箱"
  }
];

// 预定须知数据
const roomBookingNotice = {
  content: `
    <div style="line-height: 1.6; color: #333;">
      <h3 style="color: #00387f; margin-bottom: 20px;">房间预定须知</h3>
      <p><strong>1. 入住时间：</strong>入住时间：14:00，退房时间：12:00</p>
      <p><strong>2. 预定政策：</strong>需提前24小时预定，支持当日预定（视房态而定）</p>
      <p><strong>3. 取消政策：</strong>入住前24小时可免费取消，24小时内取消收取首晚房费</p>
      <p><strong>4. 入住要求：</strong>请携带有效身份证件办理入住手续</p>
      <p><strong>5. 房间设施：</strong>房间内设施如有损坏需照价赔偿</p>
      <p><strong>6. 安全须知：</strong>请保管好个人物品，贵重物品可寄存前台</p>
      <p><strong>7. 退房须知：</strong>退房时请检查个人物品，避免遗漏</p>
      <p><strong>8. 联系方式：</strong>如有疑问，请拨打前台电话：400-888-8888</p>
    </div>
  `
};

/**
 * 获取房间列表
 * @param {Object} params - 查询参数
 * @param {string} params.steamshipId - 船只ID
 * @param {string} params.startDate - 入住日期
 * @param {string} params.endDate - 退房日期
 * @returns {Promise<Object>} 返回房间列表数据
 */
export const getRoomList = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // 根据日期过滤可用房间（模拟逻辑）
    const availableRooms = roomTypes.filter(room => room.available);
    
    return {
      code: 200,
      data: availableRooms,
      message: "获取房间列表成功"
    };
  } catch (error) {
    console.error("获取房间列表失败:", error);
    return {
      code: 500,
      data: [],
      message: "获取房间列表失败"
    };
  }
};

/**
 * 获取房间详情
 * @param {string} roomTicketId - 房间ID
 * @returns {Promise<Object>} 返回房间详情数据
 */
export const getRoomDetail = async (roomTicketId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const room = roomTypes.find(item => item.roomTicketId === roomTicketId);
    if (!room) {
      return {
        code: 404,
        data: null,
        message: "房间信息不存在"
      };
    }
    
    return {
      code: 200,
      data: room,
      message: "获取房间详情成功"
    };
  } catch (error) {
    console.error("获取房间详情失败:", error);
    return {
      code: 500,
      data: null,
      message: "获取房间详情失败"
    };
  }
};

/**
 * 获取房间设施列表
 * @returns {Promise<Object>} 返回房间设施列表数据
 */
export const getRoomFacilities = async () => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      code: 200,
      data: roomFacilities,
      message: "获取房间设施成功"
    };
  } catch (error) {
    console.error("获取房间设施失败:", error);
    return {
      code: 500,
      data: [],
      message: "获取房间设施失败"
    };
  }
};

/**
 * 获取房间预定须知
 * @param {string} steamshipId - 船只ID
 * @param {number} remindType - 提醒类型
 * @returns {Promise<Object>} 返回房间预定须知数据
 */
export const getRoomBookingNotice = async (steamshipId, remindType = 1) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      code: 200,
      data: roomBookingNotice,
      message: "获取房间预定须知成功"
    };
  } catch (error) {
    console.error("获取房间预定须知失败:", error);
    return {
      code: 500,
      data: null,
      message: "获取房间预定须知失败"
    };
  }
};

/**
 * 检查房间可用性
 * @param {Object} params - 查询参数
 * @param {string} params.roomTicketId - 房间ID
 * @param {string} params.startDate - 入住日期
 * @param {string} params.endDate - 退房日期
 * @returns {Promise<Object>} 返回房间可用性检查结果
 */
export const checkRoomAvailability = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const room = roomTypes.find(item => item.roomTicketId === params.roomTicketId);
    if (!room) {
      return {
        code: 404,
        data: { available: false },
        message: "房间不存在"
      };
    }
    
    // 模拟可用性检查（实际项目中这里会查询数据库）
    const available = Math.random() > 0.3; // 70%概率可用
    
    return {
      code: 200,
      data: { 
        available: available,
        roomInfo: room
      },
      message: available ? "房间可用" : "房间已满"
    };
  } catch (error) {
    console.error("检查房间可用性失败:", error);
    return {
      code: 500,
      data: { available: false },
      message: "检查房间可用性失败"
    };
  }
};

/**
 * 创建房间预定订单
 * @param {Object} orderData - 订单数据
 * @returns {Promise<Object>} 返回订单创建结果
 */
export const createRoomOrder = async (orderData) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const orderId = "ROOM_" + Date.now();
    
    return {
      code: 200,
      data: {
        orderId: orderId,
        orderNo: orderId,
        status: "PENDING_PAYMENT",
        totalAmount: orderData.totalAmount,
        roomInfo: orderData.roomInfo,
        checkInDate: orderData.checkInDate,
        checkOutDate: orderData.checkOutDate,
        createTime: new Date().toISOString()
      },
      message: "房间预定订单创建成功"
    };
  } catch (error) {
    console.error("创建房间预定订单失败:", error);
    return {
      code: 500,
      data: null,
      message: "创建房间预定订单失败"
    };
  }
};

/**
 * 模拟房间支付
 * @param {string} orderId - 订单ID
 * @returns {Promise<Object>} 返回支付结果
 */
export const simulateRoomPayment = async (orderId) => {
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
      message: "房间支付成功"
    };
  } catch (error) {
    console.error("房间支付失败:", error);
    return {
      code: 500,
      data: null,
      message: "房间支付失败"
    };
  }
};
