# 作者信息弹窗组件 (author-info)

<cite>
**本文档引用文件**  
- [author-info.vue](file://components/author-info/author-info.vue) - *组件核心实现*
- [uni.scss](file://uni.scss) - *全局样式定义*
- [personal.vue](file://pages/personal/personal.vue) - *个人中心页面调用示例*
- [customer.vue](file://pages/customer/customer.vue) - *客服页面调用示例*
- [index.vue](file://pages/index/index.vue) - *首页调用示例*
- [order.vue](file://pages/order/order.vue) - *订单页调用示例*
</cite>

## 目录
1. [功能定位](#功能定位)
2. [触发机制](#触发机制)
3. [内容结构](#内容结构)
4. [交互行为](#交互行为)
5. [调用示例](#调用示例)
6. [样式继承机制](#样式继承机制)
7. [微信小程序层级问题及解决方案](#微信小程序层级问题及解决方案)

## 功能定位

`author-info` 组件是一个用于展示开发者或内容作者信息的模态弹窗组件。该组件的主要功能是通过统一的交互方式向用户展示作者相关信息，包括头像、姓名、简介和联系方式等。在当前项目中，该组件被复用于用户信息授权与登录提醒场景，通过模态弹窗形式引导用户完成微信昵称与头像的授权，并跳转至登录页面以完善身份信息。

该组件基于 `u-modal` 实现，属于 `uView UI` 框架的一部分，具备良好的跨平台兼容性，适用于微信小程序等多端场景。

**Section sources**
- [author-info.vue](file://components/author-info/author-info.vue#L1-L60)

## 触发机制

`author-info` 组件的显示由其内部数据 `userInfo.show` 和 `loginInfo.show` 控制，这两个布尔值分别控制“信息授权提醒”和“用户登录提醒”两个模态框的显示状态。组件通过 `init()` 方法在父页面的 `onShow` 生命周期中被调用，检查本地存储中是否存在 `userInfo` 和 `token`。

若任一条件不满足（即用户未授权或未登录），则对应模态框将被激活并显示。该机制确保了用户在进入关键页面时能够及时完成身份授权与登录流程。

```mermaid
flowchart TD
Start([组件初始化]) --> CheckUserInfo["检查是否存在 userInfo"]
CheckUserInfo --> |不存在| ShowUserInfoModal["显示信息授权弹窗"]
CheckUserInfo --> |存在| CheckToken["检查是否存在 token"]
CheckToken --> |不存在| ShowLoginModal["显示登录提醒弹窗"]
CheckToken --> |存在| End([流程结束])
```

**Diagram sources**
- [author-info.vue](file://components/author-info/author-info.vue#L25-L38)
- [personal.vue](file://pages/personal/personal.vue#L50-L58)

**Section sources**
- [author-info.vue](file://components/author-info/author-info.vue#L25-L38)
- [personal.vue](file://pages/personal/personal.vue#L50-L58)

## 内容结构

该组件包含两个独立的模态弹窗，每个弹窗具有以下结构：

- **标题 (title)**：显示弹窗的主题，如“信息授权提醒”或“用户登录提醒”。
- **内容 (content)**：描述当前请求的目的，如“微信申请获取您的昵称与头像”或“请授权登录，以获得更好的体验”。
- **按钮组**：包含“取消”和“确定”按钮，其中“确定”按钮文本可自定义（如“去登录”）。

弹窗内容结构清晰，语义明确，符合微信小程序的用户交互规范。

**Section sources**
- [author-info.vue](file://components/author-info/author-info.vue#L1-L24)

## 交互行为

用户与 `author-info` 组件的交互主要体现在以下两个流程：

1. **信息授权流程**：
   - 用户点击“确定”后，触发 `handleUserConfirm()` 方法。
   - 调用 `uni.getUserProfile()` 接口获取用户昵称与头像，并将结果存入本地缓存 `userInfo`。
   - 随后自动触发登录提醒弹窗。

2. **登录引导流程**：
   - 用户点击“去登录”后，触发 `handleLoginConfirm()` 方法。
   - 调用 `uni.navigateTo()` 跳转至 `/pages/login/login` 登录页面。

点击遮罩或“取消”按钮均可关闭当前弹窗，符合用户对模态框的常规操作预期。

```mermaid
sequenceDiagram
participant 用户
participant author-info
participant 微信API
participant 登录页
用户->>author-info : 页面onShow触发init()
author-info->>author-info : 检查userInfo/token
alt 未授权
author-info->>用户 : 显示信息授权弹窗
用户->>author-info : 点击“确定”
author-info->>微信API : 调用getUserProfile()
微信API-->>author-info : 返回用户信息
author-info->>本地存储 : 存储userInfo
author-info->>用户 : 显示登录提醒弹窗
end
用户->>author-info : 点击“去登录”
author-info->>登录页 : 跳转至登录页
```

**Diagram sources**
- [author-info.vue](file://components/author-info/author-info.vue#L40-L60)

**Section sources**
- [author-info.vue](file://components/author-info/author-info.vue#L40-L60)

## 调用示例

在多个页面中（如个人中心页、客户页、首页、订单页），通过以下方式调用 `author-info` 组件：

1. **注册组件引用**：在页面模板中使用 `<author-info ref="userInfo"></author-info>` 注册组件实例。
2. **触发初始化**：在页面的 `onShow` 生命周期中调用 `this.$refs.userInfo.init()` 方法，启动授权检查流程。

例如，在“个人中心”页面中，当页面显示时即检查用户状态并可能弹出授权提示。

```mermaid
flowchart LR
A[个人中心页面] --> B[onShow生命周期]
B --> C[调用$refs.userInfo.init()]
C --> D[author-info检查用户状态]
D --> E[显示对应弹窗]
```

**Diagram sources**
- [personal.vue](file://pages/personal/personal.vue#L44)
- [author-info.vue](file://components/author-info/author-info.vue#L25-L38)

**Section sources**
- [personal.vue](file://pages/personal/personal.vue#L44-L58)
- [customer.vue](file://pages/customer/customer.vue#L25)
- [index.vue](file://pages/index/index.vue#L87)
- [order.vue](file://pages/order/order.vue#L593)

## 样式继承机制

`author-info` 组件本身未定义独立样式，其视觉表现主要依赖于全局样式文件 `uni.scss` 中定义的变量与类。例如：

- 弹窗的遮罩层颜色由 `$uni-bg-color-mask` 变量控制（值为 `rgba(0, 0, 0, 0.4)`）。
- 文字颜色、字体大小等由 `$uni-text-color`、`$uni-font-size-base` 等变量统一定义。
- 模态框的整体样式（如最大高度、滚动行为）通过 `.u-modal` 类进行约束。

通过继承 `uni.scss` 中的全局变量，确保了组件在不同页面中保持一致的视觉风格，符合项目整体设计规范。

**Section sources**
- [uni.scss](file://uni.scss#L1-L145)

## 微信小程序层级问题及解决方案

在微信小程序中，原生组件（如 `map`、`video`、`canvas` 等）的渲染层级高于页面中的普通视图组件，可能导致 `author-info` 这类基于 `view` 的模态框被遮挡。虽然 `author-info` 使用的是 `u-modal`（基于 `view`），但在某些复杂布局中仍可能受 `z-index` 层级影响。

**解决方案**：
1. **避免在原生组件上方放置模态框**：调整页面布局，确保模态框触发区域远离原生组件。
2. **使用微信原生弹窗替代**：对于关键提示，可考虑使用微信原生的 `wx.showModal` 或 `wx.showToast`，它们不受层级限制。
3. **升级uView版本**：确保使用的 `uView UI` 版本已针对小程序层级问题进行优化，部分版本提供了 `z-index` 自动提升机制。

目前项目中未报告此类问题，但建议在涉及地图或视频的页面中特别注意该潜在风险。

**Section sources**
- [author-info.vue](file://components/author-info/author-info.vue)
- [uni.scss](file://uni.scss)