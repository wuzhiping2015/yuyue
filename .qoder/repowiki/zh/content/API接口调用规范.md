# API接口调用规范

<cite>
**本文档引用文件**  
- [request.js](file://common/request.js)
- [env.js](file://common/env.js)
- [main.js](file://main.js)
- [drink/index.vue](file://pages_drink/drink/index.vue)
- [foodIndex/index.vue](file://pages_food/foodIndex/index.vue)
- [shopIndex/index.vue](file://pages_shop/shopIndex/index.vue)
- [roomTicketIndex/index.vue](file://pages_room/roomTicketIndex/index.vue)
- [doorTicketIndex/reserve.vue](file://pages_door/doorTicketIndex/reserve.vue)
</cite>

## 目录
1. [简介](#简介)
2. [项目结构](#项目结构)
3. [核心组件](#核心组件)
4. [架构概述](#架构概述)
5. [详细组件分析](#详细组件分析)
6. [依赖分析](#依赖分析)
7. [性能考虑](#性能考虑)
8. [故障排除指南](#故障排除指南)
9. [结论](#结论)

## 简介
本规范文档旨在全面说明智慧渔业小程序中API接口的调用机制、实现细节、集成模式及最佳实践。文档涵盖请求封装、环境配置、认证处理、错误管理等关键方面，并提供实际使用示例和常见问题解决方案，帮助开发者高效、规范地进行接口调用开发。

## 项目结构
项目采用模块化分层结构，主要分为公共模块、页面模块和组件模块。API调用相关逻辑集中在`common`目录下，通过统一的请求封装实现跨页面复用。

```mermaid
graph TB
subgraph "公共模块"
A[common]
A --> B[env.js]
A --> C[request.js]
end
subgraph "页面模块"
D[pages_drink]
E[pages_food]
F[pages_shop]
G[pages_room]
H[pages_door]
end
subgraph "主入口"
I[main.js]
J[App.vue]
end
I --> A
D --> I
E --> I
F --> I
G --> I
H --> I
```

**图示来源**
- [env.js](file://common/env.js)
- [request.js](file://common/request.js)
- [main.js](file://main.js)

**本节来源**
- [env.js](file://common/env.js)
- [request.js](file://common/request.js)

## 核心组件
API调用的核心组件包括环境配置模块(`env.js`)和请求封装模块(`request.js`)。环境配置定义了基础URL，请求封装模块实现了统一的请求处理逻辑，包括自动添加认证头、请求超时设置、响应处理和错误提示。

**本节来源**
- [env.js](file://common/env.js#L0-L9)
- [request.js](file://common/request.js#L0-L94)

## 架构概述
系统采用统一的API调用架构，通过Vue原型链将请求方法挂载到全局，实现跨组件调用。所有HTTP请求均通过封装的`$http`方法发起，确保了一致的请求处理和错误处理机制。

```mermaid
sequenceDiagram
participant 页面 as 页面组件
participant Vue as Vue实例
participant Request as request.js
participant Uni as uni.request
participant Server as 后端服务器
页面->>Vue : 调用this.$http()
Vue->>Request : 执行request函数
Request->>Request : 添加token头
Request->>Request : 设置BASE_URL
Request->>Request : 确定请求方法
Request->>Uni : 发起uni.request
Uni->>Server : 发送HTTP请求
Server-->>Uni : 返回响应
Uni-->>Request : 返回[error, response]
Request->>Request : 处理响应结果
alt 请求成功且code=200
Request-->>Vue : 返回response.data
Vue-->>页面 : 返回数据
else 请求失败
Request->>Request : 显示错误提示
Request-->>Vue : Promise.reject
Vue-->>页面 : 返回错误
end
```

**图示来源**
- [request.js](file://common/request.js#L0-L94)
- [main.js](file://main.js#L25-L30)

## 详细组件分析

### 请求封装组件分析
`request.js`模块实现了完整的请求生命周期管理，包括请求前处理、请求发送、响应处理和错误处理。

#### 请求参数处理
```mermaid
flowchart TD
Start([开始]) --> CheckToken{是否存在token}
CheckToken --> |是| AddHeader["添加Authorization头"]
CheckToken --> |否| NoHeader["不添加认证头"]
AddHeader --> SetURL["设置完整URL = BASE_URL + data.url"]
NoHeader --> SetURL
SetURL --> DetermineMethod{是否指定method}
DetermineMethod --> |是| UseCustom["使用data.method"]
DetermineMethod --> |否| CheckURL{URL末尾3字符是否为get}
CheckURL --> |是| UseGET["设置method为GET"]
CheckURL --> |否| UsePOST["设置method为POST"]
UseCustom --> SetMethod
UseGET --> SetMethod
UsePOST --> SetMethod
SetMethod --> SetTimeout["设置超时时间为2000ms"]
SetTimeout --> SetData["设置请求数据data.data"]
SetData --> SendRequest["发起uni.request请求"]
```

**图示来源**
- [request.js](file://common/request.js#L5-L30)

#### 响应处理流程
```mermaid
flowchart TD
ReceiveResponse([接收到响应]) --> CheckError{是否存在error}
CheckError --> |是| HandleError["显示错误提示"]
CheckError --> |否| CheckCode{response.data.code是否为200}
HandleError --> RejectPromise["返回Promise.reject('error')"]
CheckCode --> |是| ReturnData["返回response.data"]
CheckCode --> |否| CheckAuth{code是否为401}
CheckAuth --> |是| HandleAuth["显示登录失效提示<br>跳转到登录页"]
CheckAuth --> |否| CheckHideError{是否隐藏错误提示}
CheckHideError --> |否| ShowError["显示错误信息"]
CheckHideError --> |是| NoShowError["不显示错误"]
ShowError --> RejectResponse["返回Promise.reject(response)"]
NoShowError --> RejectResponse
```

**图示来源**
- [request.js](file://common/request.js#L54-L93)

### 环境配置组件分析
`env.js`模块定义了应用的基础URL配置，支持多环境切换。

```mermaid
classDiagram
class EnvConfig {
+string BASE_URL
}
note right of EnvConfig
当前启用的BASE_URL :
https : //justme070.mynatapp.cc
其他可选环境 :
- 192.168.10.154 : 8080 (开发)
- 192.168.10.50 : 8080 (测试)
- https : //12531hi077.oicp.vip (生产)
end
```

**图示来源**
- [env.js](file://common/env.js#L0-L9)

### 页面集成模式分析
各业务模块通过统一的方式集成API调用，以下以饮品模块为例说明集成模式。

```mermaid
sequenceDiagram
participant IndexPage as drink/index.vue
participant Request as request.js
participant Server as 后端服务器
IndexPage->>Request : $http({url : '/fishery/drink/page-drink-list', method : 'get', data : {...}})
Request->>Request : 添加token头
Request->>Request : 拼接完整URL
Request->>Server : 发送GET请求
Server-->>Request : 返回饮品列表数据
Request->>Request : 验证code=200
Request-->>IndexPage : 返回数据
IndexPage->>IndexPage : 更新页面数据
```

**图示来源**
- [drink/index.vue](file://pages_drink/drink/index.vue#L327-L371)
- [request.js](file://common/request.js)

**本节来源**
- [drink/index.vue](file://pages_drink/drink/index.vue)
- [foodIndex/index.vue](file://pages_food/foodIndex/index.vue)
- [shopIndex/index.vue](file://pages_shop/shopIndex/index.vue)

## 依赖分析
API调用模块依赖于uni-app的`uni.request` API和本地存储系统，同时被所有业务页面模块所依赖。

```mermaid
graph LR
A[uni.request] --> B[request.js]
C[uni.getStorageSync] --> B
B --> D[drink模块]
B --> E[food模块]
B --> F[shop模块]
B --> G[room模块]
B --> H[door模块]
I[env.js] --> B
J[main.js] --> B
style A fill:#f9f,stroke:#333
style C fill:#f9f,stroke:#333
style I fill:#bbf,stroke:#333
style J fill:#bbf,stroke:#333
style B fill:#f96,stroke:#333
style D fill:#9f9,stroke:#333
style E fill:#9f9,stroke:#333
style F fill:#9f9,stroke:#333
style G fill:#9f9,stroke:#333
style H fill:#9f9,stroke:#333
```

**图示来源**
- [request.js](file://common/request.js)
- [main.js](file://main.js)
- [env.js](file://common/env.js)

**本节来源**
- [request.js](file://common/request.js)
- [main.js](file://main.js)

## 性能考虑
API调用设计考虑了性能优化，包括：
- 设置2秒请求超时，避免长时间等待
- 统一的错误处理机制，减少重复代码
- 自动token注入，减少手动处理开销
- 响应时间统计（已注释），可用于性能监控

## 故障排除指南
### 常见问题及解决方案
1. **请求失败显示网络错误**
   - 检查网络连接
   - 确认BASE_URL配置正确
   - 检查服务器是否正常运行

2. **401错误（登录失效）**
   - 系统会自动提示并跳转到登录页
   - 用户重新登录即可恢复

3. **接口返回非200状态码**
   - 检查请求参数是否正确
   - 查看后端返回的具体错误信息
   - 确认接口文档要求

4. **跨域问题**
   - 确保服务器已配置正确的CORS策略
   - 检查请求头是否符合要求

**本节来源**
- [request.js](file://common/request.js#L70-L93)
- [main.js](file://main.js)

## 结论
本API接口调用规范提供了一套完整、统一的HTTP请求处理方案，通过封装降低了开发复杂度，提高了代码复用性和维护性。建议所有新开发的页面都遵循此规范进行API调用，确保系统的一致性和稳定性。