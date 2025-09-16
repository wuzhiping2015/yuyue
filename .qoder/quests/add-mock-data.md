# 饮品订购模块Mock数据设计

## 概述

本设计文档详细描述了为饮品订购模块添加Mock数据的技术方案，包括数据结构定义、Mock服务实现、测试场景覆盖等方面。通过引入Mock数据机制，可以有效支持前端开发调试、接口联调测试以及离线演示等场景。

## 技术栈与依赖

### Mock工具选型
- **本地Mock**: 基于uni-app本地存储机制实现
- **数据格式**: JSON格式，与后端API接口保持一致
- **切换机制**: 通过环境配置控制Mock数据开关

### 核心依赖关系

```mermaid
graph TD
    A[Mock数据模块] --> B[环境配置]
    A --> C[本地存储]
    A --> D[HTTP拦截器]
    D --> E[request.js]
    C --> F[uni.getStorageSync]
    C --> G[uni.setStorageSync]
    B --> H[开发环境]
    B --> I[测试环境]
    B --> J[生产环境]
```

## 数据模型设计

### 饮品列表数据模型

```mermaid
erDiagram
    DrinkList ||--o{ DrinkItem : 包含
    DrinkItem ||--o{ PropertyList : 关联
    PropertyList ||--o{ PropertyDetail : 包含
    DrinkType ||--o{ DrinkItem : 分类
    
    DrinkList {
        number total "总数量"
        array data "饮品数据列表"
        number pageNumber "页码"
        number pageSize "每页大小"
    }
    
    DrinkItem {
        string drinkId "饮品ID"
        string drinkName "饮品名称"
        string pictureUrl "图片URL"
        number lowestPrice "最低价格"
        boolean isActive "是否激活"
        boolean isScrap "是否为小料"
        string drinkTypeId "分类ID"
        number count "购物车数量"
        array propertyList "属性列表"
    }
    
    PropertyList {
        string propertyName "属性名称"
        array drinkObjectDetail "属性详情"
    }
    
    PropertyDetail {
        string optionId "选项ID"
        string optionName "选项名称"
        number price "价格"
        boolean isDefault "是否默认"
    }
    
    DrinkType {
        string typeId "分类ID"
        string typeName "分类名称"
        number sortOrder "排序"
    }
```

### 订单数据模型

```mermaid
erDiagram
    DrinkOrder ||--o{ OrderDetail : 包含
    OrderDetail }|--|| DrinkItem : 关联
    
    DrinkOrder {
        string orderId "订单ID"
        string orderNo "订单号"
        string steamshipId "轮船ID"
        number totalAmount "订单总金额"
        string status "订单状态"
        string createTime "创建时间"
        array orderDetailList "订单明细"
    }
    
    OrderDetail {
        string drinkObjectId "饮品ID"
        string drinkObjectName "饮品名称"
        string drinkObjectDetail "饮品规格详情"
        number unitPrice "单价"
        number amount "数量"
        string pictureUrl "图片URL"
        boolean isScrap "是否为小料"
        number sumPrice "小计"
    }
```

## Mock数据结构

### 饮品分类Mock数据

| 字段名 | 类型 | 描述 | 示例值 |
|--------|------|------|--------|
| typeId | String | 分类唯一标识 | "type_001" |
| typeName | String | 分类展示名称 | "热饮" |
| sortOrder | Number | 排序权重 | 1 |
| isActive | Boolean | 是否启用 | true |

### 饮品商品Mock数据

| 字段名 | 类型 | 描述 | 示例值 |
|--------|------|------|--------|
| drinkId | String | 饮品唯一标识 | "drink_001" |
| drinkName | String | 饮品名称 | "美式咖啡" |
| pictureUrl | String | 商品图片地址 | "/static/mock/coffee.jpg" |
| lowestPrice | Number | 起售价格 | 15.00 |
| drinkTypeId | String | 所属分类ID | "type_001" |
| isActive | Boolean | 是否上架 | true |
| isScrap | Boolean | 是否为小料配菜 | false |
| propertyList | Array | 规格属性列表 | [温度选项, 甜度选项] |

### 饮品属性Mock数据

| 字段名 | 类型 | 描述 | 示例值 |
|--------|------|------|--------|
| propertyName | String | 属性类别名称 | "温度" |
| drinkObjectDetail | Array | 属性选项列表 | [常温, 热饮, 冰饮] |

### 属性选项Mock数据

| 字段名 | 类型 | 描述 | 示例值 |
|--------|------|------|--------|
| optionId | String | 选项唯一标识 | "temp_001" |
| optionName | String | 选项显示名称 | "热饮" |
| price | Number | 选项加价金额 | 0.00 |
| isDefault | Boolean | 是否为默认选项 | true |

## Mock服务架构

### HTTP拦截器设计

```mermaid
sequenceDiagram
    participant App as "前端应用"
    participant Interceptor as "请求拦截器"
    participant MockService as "Mock服务"
    participant Storage as "本地存储"
    participant API as "真实API"
    
    App->>Interceptor: 发起HTTP请求
    Interceptor->>Interceptor: 检查环境配置
    
    alt Mock模式开启
        Interceptor->>MockService: 转发到Mock服务
        MockService->>Storage: 读取Mock数据
        Storage-->>MockService: 返回Mock数据
        MockService-->>Interceptor: 返回模拟响应
        Interceptor-->>App: 返回Mock数据
    else 正常模式
        Interceptor->>API: 转发到真实API
        API-->>Interceptor: 返回真实数据
        Interceptor-->>App: 返回真实数据
    end
```

### Mock数据管理架构

```mermaid
graph TB
    subgraph "Mock数据层"
        A[MockConfig配置] --> B[数据生成器]
        B --> C[静态Mock数据]
        B --> D[动态Mock数据]
    end
    
    subgraph "服务层"
        E[MockService] --> F[数据验证器]
        E --> G[响应格式化器]
    end
    
    subgraph "拦截层"
        H[URLMatcher] --> I[RequestInterceptor]
        I --> J[ResponseBuilder]
    end
    
    C --> E
    D --> E
    E --> I
    F --> J
    G --> J
```

## 核心API Mock实现

### 获取饮品分类列表

**接口路径**: `/fishery/drink/drink-type-list`  
**请求方法**: GET  
**Mock响应结构**:

| 字段路径 | 类型 | 描述 |
|----------|------|------|
| code | Number | 响应状态码(200) |
| msg | String | 响应消息 |
| data | Array | 分类数据数组 |
| data[].typeId | String | 分类ID |
| data[].typeName | String | 分类名称 |

### 分页获取饮品列表

**接口路径**: `/fishery/drink/page-drink-list`  
**请求方法**: GET  
**请求参数**:

| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| pageNumber | Number | 是 | 页码 |
| pageSize | Number | 是 | 每页数量 |
| steamshipId | String | 是 | 轮船ID |
| drinkName | String | 否 | 饮品名称(搜索) |
| drinkTypeId | String | 否 | 分类ID |

**Mock响应结构**:

| 字段路径 | 类型 | 描述 |
|----------|------|------|
| code | Number | 响应状态码 |
| data.total | Number | 总记录数 |
| data.data | Array | 饮品列表 |
| data.data[].drinkId | String | 饮品ID |
| data.data[].drinkName | String | 饮品名称 |
| data.data[].lowestPrice | Number | 最低价格 |

### 获取饮品详情

**接口路径**: `/fishery/drink/get-drink-detail`  
**请求方法**: GET  
**请求参数**:

| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| drinkId | String | 是 | 饮品ID |

### 小料详情获取

**接口路径**: `/fishery/drink/scrap/get-drink-scrap-by-id`  
**请求方法**: GET

### 创建饮品订单

**接口路径**: `/fishery/order/add-drink-order`  
**请求方法**: POST  
**请求体结构**:

| 字段名 | 类型 | 描述 |
|--------|------|------|
| steamshipId | String | 轮船ID |
| orderDetailList | Array | 订单明细列表 |
| totalAmount | Number | 订单总金额 |

**Mock响应结构**:

| 字段路径 | 类型 | 描述 |
|----------|------|------|
| code | Number | 响应状态码 |
| data.orderId | String | 生成的订单ID |
| data.orderNo | String | 订单编号 |

### 微信支付预处理

**接口路径**: `/fishery/wechat/order/prepay`  
**请求方法**: POST

## Mock数据内容设计

### 饮品分类样例数据

```json
[
  {
    "typeId": "type_001",
    "typeName": "热饮",
    "sortOrder": 1,
    "isActive": true
  },
  {
    "typeId": "type_002", 
    "typeName": "冷饮",
    "sortOrder": 2,
    "isActive": true
  },
  {
    "typeId": "type_003",
    "typeName": "小料",
    "sortOrder": 3,
    "isActive": true
  }
]
```

### 饮品商品样例数据

```json
[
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
]
```

### 小料商品样例数据

```json
[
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
]
```

## 测试场景覆盖

### 功能测试场景

| 测试场景 | 覆盖功能 | 预期结果 |
|----------|----------|----------|
| 饮品分类加载 | 左侧分类菜单展示 | 显示热饮、冷饮、小料等分类 |
| 饮品列表分页 | 右侧商品列表展示 | 按分类显示对应饮品 |
| 搜索功能 | 关键词搜索饮品 | 根据饮品名称过滤结果 |
| 商品详情 | 点击商品查看详情 | 显示规格选择弹窗 |
| 规格选择 | 温度、甜度选项 | 价格动态计算更新 |
| 购物车管理 | 添加、删除、数量调整 | 购物车状态实时更新 |
| 订单提交 | 生成订单 | 返回订单ID和编号 |
| 支付流程 | 微信支付预处理 | 返回支付参数 |

### 边界测试场景

| 测试场景 | 输入条件 | 预期行为 |
|----------|----------|----------|
| 空列表处理 | 无饮品数据 | 显示"暂无数据"提示 |
| 网络异常模拟 | 请求超时 | 显示错误提示信息 |
| 数据格式异常 | 字段缺失 | 降级显示默认值 |
| 购物车为空 | 未选择商品 | 结算按钮置灰状态 |
| 价格计算异常 | 规格价格为空 | 显示起售价格 |

### 性能测试场景

| 测试指标 | 目标值 | Mock优势 |
|----------|--------|----------|
| 首屏加载时间 | <500ms | 无网络延迟 |
| 列表滚动流畅度 | 60fps | 本地数据响应 |
| 搜索响应时间 | <100ms | 即时过滤 |
| 购物车更新延迟 | <50ms | 本地存储操作 |

## 环境配置管理

### Mock开关配置

```mermaid
flowchart TD
    A[应用启动] --> B{检查环境变量}
    B --> |开发环境| C[启用Mock模式]
    B --> |测试环境| D{Mock配置开关}
    B --> |生产环境| E[禁用Mock模式]
    
    C --> F[加载Mock数据]
    D --> |开启| F
    D --> |关闭| G[使用真实API]
    E --> G
    
    F --> H[注册Mock拦截器]
    G --> I[使用标准HTTP请求]
```

### 配置参数表

| 配置项 | 类型 | 默认值 | 描述 |
|--------|------|--------|------|
| MOCK_ENABLED | Boolean | false | Mock模式总开关 |
| MOCK_DELAY | Number | 200 | 模拟网络延迟(ms) |
| MOCK_DATA_SOURCE | String | "local" | 数据来源(local/remote) |
| LOG_MOCK_REQUESTS | Boolean | true | 是否记录Mock请求日志 |

## 实施方案

### 第一阶段：基础Mock服务搭建

1. **环境配置模块**
   - 创建Mock配置文件
   - 实现环境检测逻辑
   - 配置开关控制机制

2. **请求拦截器实现**
   - 扩展现有request.js
   - 添加URL匹配规则  
   - 实现Mock响应构建

3. **基础Mock数据**
   - 饮品分类数据
   - 简单饮品列表数据
   - 基础响应格式

### 第二阶段：完整业务场景覆盖

1. **详细Mock数据**
   - 完整饮品属性数据
   - 小料商品数据
   - 订单相关数据

2. **高级功能Mock**
   - 搜索功能模拟
   - 分页数据模拟
   - 购物车状态模拟

3. **异常场景Mock**
   - 网络错误模拟
   - 数据异常模拟
   - 业务错误模拟

### 第三阶段：优化与扩展

1. **性能优化**
   - Mock数据懒加载
   - 响应缓存机制
   - 数据压缩优化

2. **开发体验提升**
   - Mock数据可视化管理
   - 实时数据编辑
   - 场景快速切换

3. **测试支持增强**
   - 自动化测试集成
   - 数据一致性校验
   - 回归测试支持

## 数据一致性保障

### 数据格式校验

```mermaid
flowchart LR
    A[Mock数据] --> B[JSON Schema校验]
    B --> C{格式正确?}
    C --> |是| D[数据加载成功]
    C --> |否| E[显示校验错误]
    E --> F[回退到默认数据]
    
    G[API响应] --> H[格式对比]
    H --> I{与Mock一致?}
    I --> |是| J[验证通过]
    I --> |否| K[记录差异日志]
```

### 版本同步机制

| 维护方式 | 触发时机 | 同步内容 |
|----------|----------|----------|
| 自动同步 | API变更时 | 字段结构、数据类型 |
| 手动更新 | 业务逻辑变更 | 业务规则、枚举值 |
| 定期检查 | 每周 | 数据完整性、格式一致性 |

通过建立完善的Mock数据体系，可以显著提升饮品订购模块的开发效率，降低对后端接口的依赖，同时为自动化测试和持续集成提供稳定的数据基础。






































































































































































