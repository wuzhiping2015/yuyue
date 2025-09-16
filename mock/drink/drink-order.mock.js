// 饮品订单Mock数据
export const drinkOrderMock = {
  "orderId": "order_001",
  "orderNo": "202308080001",
  "steamshipId": "ship_001",
  "totalAmount": 18.00,
  "status": "待支付",
  "createTime": "2023-08-08 15:30:00",
  "orderDetailList": [
    {
      "drinkObjectId": "drink_001",
      "drinkObjectName": "美式咖啡",
      "drinkObjectDetail": "热饮/无糖",
      "unitPrice": 15.00,
      "amount": 1,
      "pictureUrl": "/static/mock/american_coffee.jpg",
      "isScrap": false,
      "sumPrice": 15.00
    },
    {
      "drinkObjectId": "scrap_001",
      "drinkObjectName": "珍珠",
      "drinkObjectDetail": "双倍",
      "unitPrice": 5.00,
      "amount": 1,
      "pictureUrl": "/static/mock/pearl.jpg",
      "isScrap": true,
      "sumPrice": 5.00
    }
  ]
};