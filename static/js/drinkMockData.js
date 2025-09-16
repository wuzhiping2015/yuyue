/**
 * 饮品静态模拟数据
 * 包含饮品分类、商品列表、小料等完整数据
 */

// 饮品分类数据
export const drinkTypeList = [
  {
    drinkTypeId: "1",
    typeName: "咖啡",
    sort: 1,
    isActive: true
  },
  {
    drinkTypeId: "2", 
    typeName: "茶饮",
    sort: 2,
    isActive: true
  },
  {
    drinkTypeId: "3",
    typeName: "果汁",
    sort: 3,
    isActive: true
  },
  {
    drinkTypeId: "4",
    typeName: "奶茶",
    sort: 4,
    isActive: true
  },
  {
    drinkTypeId: "5",
    typeName: "冰沙",
    sort: 5,
    isActive: true
  }
];

// 饮品商品数据
export const drinkList = [
  // 咖啡类
  {
    drinkId: "coffee_001",
    drinkName: "美式咖啡",
    drinkTypeId: "1",
    pictureUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    lowestPrice: 18.00,
    unitPrice: 18.00,
    remark: "经典美式咖啡，口感醇厚，提神醒脑",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_001",
        optionList: [
          {
            optionId: "size_small",
            optionName: "小杯",
            price: 0
          },
          {
            optionId: "size_medium", 
            optionName: "中杯",
            price: 3
          },
          {
            optionId: "size_large",
            optionName: "大杯", 
            price: 6
          }
        ],
        drinkObjectDetail: []
      },
      {
        propertyName: "加料",
        drinkPropertyId: "addon_001",
        optionList: [
          {
            optionId: "addon_none",
            optionName: "常规",
            price: 0
          },
          {
            optionId: "addon_milk",
            optionName: "牛奶",
            price: 2
          },
          {
            optionId: "addon_sugar",
            optionName: "糖浆",
            price: 1
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },
  {
    drinkId: "coffee_002",
    drinkName: "拿铁咖啡",
    drinkTypeId: "1",
    pictureUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop",
    lowestPrice: 22.00,
    unitPrice: 22.00,
    remark: "香浓拿铁，奶香与咖啡完美融合",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_002",
        optionList: [
          {
            optionId: "size_small",
            optionName: "小杯",
            price: 0
          },
          {
            optionId: "size_medium",
            optionName: "中杯", 
            price: 3
          },
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 6
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },
  {
    drinkId: "coffee_003",
    drinkName: "卡布奇诺",
    drinkTypeId: "1",
    pictureUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop",
    lowestPrice: 20.00,
    unitPrice: 20.00,
    remark: "经典卡布奇诺，浓郁奶泡与咖啡的完美结合",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_003",
        optionList: [
          {
            optionId: "size_small",
            optionName: "小杯",
            price: 0
          },
          {
            optionId: "size_medium",
            optionName: "中杯",
            price: 3
          },
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 6
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },

  // 茶饮类
  {
    drinkId: "tea_001",
    drinkName: "柠檬蜂蜜茶",
    drinkTypeId: "2",
    pictureUrl: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",
    lowestPrice: 15.00,
    unitPrice: 15.00,
    remark: "清新柠檬配蜂蜜，酸甜可口，润燥养颜",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_tea_001",
        optionList: [
          {
            optionId: "size_small",
            optionName: "小杯",
            price: 0
          },
          {
            optionId: "size_medium",
            optionName: "中杯",
            price: 2
          },
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 4
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },
  {
    drinkId: "tea_002",
    drinkName: "茉莉花茶",
    drinkTypeId: "2",
    pictureUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    lowestPrice: 12.00,
    unitPrice: 12.00,
    remark: "清香茉莉花茶，花香淡雅，回味甘甜",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_tea_002",
        optionList: [
          {
            optionId: "size_small",
            optionName: "小杯",
            price: 0
          },
          {
            optionId: "size_medium",
            optionName: "中杯",
            price: 2
          },
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 4
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },

  // 果汁类
  {
    drinkId: "juice_001",
    drinkName: "鲜榨橙汁",
    drinkTypeId: "3",
    pictureUrl: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop",
    lowestPrice: 16.00,
    unitPrice: 16.00,
    remark: "新鲜橙子现榨，维C丰富，酸甜可口",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_juice_001",
        optionList: [
          {
            optionId: "size_medium",
            optionName: "中杯",
            price: 0
          },
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 3
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },
  {
    drinkId: "juice_002",
    drinkName: "西瓜汁",
    drinkTypeId: "3",
    pictureUrl: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop",
    lowestPrice: 14.00,
    unitPrice: 14.00,
    remark: "夏日必备，清甜解渴，消暑降温",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_juice_002",
        optionList: [
          {
            optionId: "size_medium",
            optionName: "中杯",
            price: 0
          },
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 3
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },

  // 奶茶类
  {
    drinkId: "milk_tea_001",
    drinkName: "珍珠奶茶",
    drinkTypeId: "4",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=400&fit=crop",
    lowestPrice: 18.00,
    unitPrice: 18.00,
    remark: "经典珍珠奶茶，Q弹珍珠配香浓奶茶",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_milk_001",
        optionList: [
          {
            optionId: "size_medium",
            optionName: "中杯",
            price: 0
          },
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 3
          }
        ],
        drinkObjectDetail: []
      },
      {
        propertyName: "加料",
        drinkPropertyId: "addon_milk_001",
        optionList: [
          {
            optionId: "addon_none",
            optionName: "常规",
            price: 0
          },
          {
            optionId: "addon_pearl",
            optionName: "珍珠",
            price: 2
          },
          {
            optionId: "addon_jelly",
            optionName: "椰果",
            price: 2
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },
  {
    drinkId: "milk_tea_002",
    drinkName: "红豆奶茶",
    drinkTypeId: "4",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=400&fit=crop",
    lowestPrice: 20.00,
    unitPrice: 20.00,
    remark: "香甜红豆配奶茶，口感丰富，营养美味",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_milk_002",
        optionList: [
          {
            optionId: "size_medium",
            optionName: "中杯",
            price: 0
          },
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 3
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },

  // 冰沙类
  {
    drinkId: "smoothie_001",
    drinkName: "芒果冰沙",
    drinkTypeId: "5",
    pictureUrl: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=400&fit=crop",
    lowestPrice: 22.00,
    unitPrice: 22.00,
    remark: "新鲜芒果制作，冰爽香甜，夏日首选",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_smoothie_001",
        optionList: [
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 0
          }
        ],
        drinkObjectDetail: []
      }
    ]
  },
  {
    drinkId: "smoothie_002",
    drinkName: "草莓冰沙",
    drinkTypeId: "5",
    pictureUrl: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=400&fit=crop",
    lowestPrice: 20.00,
    unitPrice: 20.00,
    remark: "新鲜草莓制作，酸甜可口，颜值超高",
    isActive: true,
    count: 0,
    isScrap: false,
    propertyList: [
      {
        propertyName: "规格",
        drinkPropertyId: "size_smoothie_002",
        optionList: [
          {
            optionId: "size_large",
            optionName: "大杯",
            price: 0
          }
        ],
        drinkObjectDetail: []
      }
    ]
  }
];

// 小料数据
export const drinkScrapList = [
  {
    drinkScrapId: "scrap_001",
    scrapName: "珍珠",
    drinkTypeId: "scrap",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop",
    price: 2.00,
    packPrice: 0.50,
    isActive: true,
    count: 0,
    isScrap: true
  },
  {
    drinkScrapId: "scrap_002",
    scrapName: "椰果",
    drinkTypeId: "scrap",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop",
    price: 2.00,
    packPrice: 0.50,
    isActive: true,
    count: 0,
    isScrap: true
  },
  {
    drinkScrapId: "scrap_003",
    scrapName: "红豆",
    drinkTypeId: "scrap",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop",
    price: 2.00,
    packPrice: 0.50,
    isActive: true,
    count: 0,
    isScrap: true
  },
  {
    drinkScrapId: "scrap_004",
    scrapName: "布丁",
    drinkTypeId: "scrap",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop",
    price: 3.00,
    packPrice: 0.50,
    isActive: true,
    count: 0,
    isScrap: true
  },
  {
    drinkScrapId: "scrap_005",
    scrapName: "仙草",
    drinkTypeId: "scrap",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop",
    price: 2.50,
    packPrice: 0.50,
    isActive: true,
    count: 0,
    isScrap: true
  },
  {
    drinkScrapId: "scrap_006",
    scrapName: "西米",
    drinkTypeId: "scrap",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop",
    price: 2.00,
    packPrice: 0.50,
    isActive: true,
    count: 0,
    isScrap: true
  },
  {
    drinkScrapId: "scrap_007",
    scrapName: "芋圆",
    drinkTypeId: "scrap",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop",
    price: 3.00,
    packPrice: 0.50,
    isActive: true,
    count: 0,
    isScrap: true
  },
  {
    drinkScrapId: "scrap_008",
    scrapName: "燕麦",
    drinkTypeId: "scrap",
    pictureUrl: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200&h=200&fit=crop",
    price: 2.50,
    packPrice: 0.50,
    isActive: true,
    count: 0,
    isScrap: true
  }
];

// 模拟API响应格式
export const mockApiResponse = {
  code: 200,
  message: "success",
  data: {
    data: [],
    total: 0,
    pageNumber: 1,
    pageSize: 10,
    totalPage: 1
  }
};

// 获取饮品分类列表
export function getDrinkTypeList() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...mockApiResponse,
        data: {
          data: drinkTypeList,
          total: drinkTypeList.length,
          pageNumber: 1,
          pageSize: 20,
          totalPage: 1
        }
      });
    }, 300);
  });
}

// 获取饮品列表
export function getDrinkList(params = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredList = [...drinkList];
      
      // 根据分类筛选
      if (params.drinkTypeId) {
        filteredList = filteredList.filter(item => item.drinkTypeId === params.drinkTypeId);
      }
      
      // 根据名称搜索
      if (params.drinkName) {
        filteredList = filteredList.filter(item => 
          item.drinkName.includes(params.drinkName)
        );
      }
      
      // 只返回激活的商品
      filteredList = filteredList.filter(item => item.isActive);
      
      resolve({
        ...mockApiResponse,
        data: {
          data: filteredList,
          total: filteredList.length,
          pageNumber: params.pageNumber || 1,
          pageSize: params.pageSize || 100,
          totalPage: Math.ceil(filteredList.length / (params.pageSize || 100))
        }
      });
    }, 300);
  });
}

// 获取小料列表
export function getDrinkScrapList(params = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredList = [...drinkScrapList];
      
      // 只返回激活的小料
      filteredList = filteredList.filter(item => item.isActive);
      
      resolve({
        ...mockApiResponse,
        data: {
          data: filteredList,
          total: filteredList.length,
          pageNumber: params.pageNumber || 1,
          pageSize: params.pageSize || 20,
          totalPage: Math.ceil(filteredList.length / (params.pageSize || 20))
        }
      });
    }, 300);
  });
}

// 获取饮品详情
export function getDrinkDetail(drinkId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const drink = drinkList.find(item => item.drinkId === drinkId);
      if (drink) {
        resolve({
          ...mockApiResponse,
          data: { ...drink }
        });
      } else {
        resolve({
          code: 404,
          message: "饮品不存在",
          data: null
        });
      }
    }, 300);
  });
}

// 获取小料详情
export function getDrinkScrapDetail(scrapId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const scrap = drinkScrapList.find(item => item.drinkScrapId === scrapId);
      if (scrap) {
        resolve({
          ...mockApiResponse,
          data: { ...scrap }
        });
      } else {
        resolve({
          code: 404,
          message: "小料不存在",
          data: null
        });
      }
    }, 300);
  });
}
