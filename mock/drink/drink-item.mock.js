// 饮品商品Mock数据
export const drinkItemList = [
  {
    "drinkId": "drink_001",
    "drinkName": "美式咖啡",
    "pictureUrl": "/static/mock/american_coffee.jpg",
    "lowestPrice": 15.00,
    "drinkTypeId": "type_001",
    "isActive": true,
    "isScrap": false,
    "propertyList": [
      {
        "propertyName": "温度",
        "drinkObjectDetail": [
          {
            "optionId": "temp_001",
            "optionName": "热饮",
            "price": 0.00,
            "isDefault": true
          },
          {
            "optionId": "temp_002", 
            "optionName": "冰饮",
            "price": 0.00,
            "isDefault": false
          }
        ]
      },
      {
        "propertyName": "甜度",
        "drinkObjectDetail": [
          {
            "optionId": "sweet_001",
            "optionName": "无糖",
            "price": 0.00,
            "isDefault": true
          },
          {
            "optionId": "sweet_002",
            "optionName": "三分糖", 
            "price": 0.00,
            "isDefault": false
          },
          {
            "optionId": "sweet_003",
            "optionName": "五分糖",
            "price": 0.00,
            "isDefault": false
          },
          {
            "optionId": "sweet_004",
            "optionName": "全糖",
            "price": 0.00,
            "isDefault": false
          }
        ]
      }
    ]
  }
];