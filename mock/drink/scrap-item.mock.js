// 小料商品Mock数据
export const scrapItemList = [
  {
    "drinkId": "scrap_001",
    "drinkName": "珍珠",
    "pictureUrl": "/static/mock/pearl.jpg", 
    "lowestPrice": 3.00,
    "drinkTypeId": "type_003",
    "isActive": true,
    "isScrap": true,
    "propertyList": [
      {
        "propertyName": "加料",
        "drinkObjectDetail": [
          {
            "optionId": "add_001",
            "optionName": "常规",
            "price": 3.00,
            "isDefault": true
          },
          {
            "optionId": "add_002",
            "optionName": "双倍",
            "price": 5.00,
            "isDefault": false
          }
        ]
      }
    ]
  }
];