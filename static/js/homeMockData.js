/**
 * 活动模块静态数据
 * 包含新闻列表、活动详情、公告等信息
 * @author AI Assistant
 * @date 2025-01-16
 */

// 新闻活动列表数据
const newsList = [
  {
    newsId: "news_001",
    newsName: "宏东号豪华游轮首航庆典",
    newsContent: `
      <div style="line-height: 1.8; color: #333;">
        <h2 style="color: #00387f; text-align: center; margin-bottom: 30px;">宏东号豪华游轮首航庆典</h2>
        <p style="text-indent: 2em; margin-bottom: 20px;">经过精心筹备，宏东号豪华游轮将于本月正式首航！这艘全新的豪华游轮配备了最先进的设施，为游客提供无与伦比的海上体验。</p>
        <p style="text-indent: 2em; margin-bottom: 20px;">首航期间，我们将推出多项优惠活动：</p>
        <ul style="margin-left: 30px; margin-bottom: 20px;">
          <li>所有票种享受8折优惠</li>
          <li>免费提供精美纪念品</li>
          <li>免费享受VIP服务</li>
          <li>免费参加首航庆典活动</li>
        </ul>
        <p style="text-indent: 2em; margin-bottom: 20px;">欢迎广大游客前来体验，感受海上旅行的魅力！</p>
        <p style="text-align: right; color: #666; margin-top: 30px;">宏东号游轮公司<br/>2025年1月16日</p>
      </div>
    `,
    imgPath: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    videoPath: "",
    newsType: 1,
    status: 1,
    createTime: "2025-01-16 10:00:00",
    updateTime: "2025-01-16 10:00:00",
    viewCount: 1250,
    likeCount: 89,
    isTop: true,
    summary: "宏东号豪华游轮首航庆典，多项优惠活动等你来体验！"
  },
  {
    newsId: "news_002",
    newsName: "海上美食节盛大开幕",
    newsContent: `
      <div style="line-height: 1.8; color: #333;">
        <h2 style="color: #00387f; text-align: center; margin-bottom: 30px;">海上美食节盛大开幕</h2>
        <p style="text-indent: 2em; margin-bottom: 20px;">为庆祝宏东号游轮运营一周年，我们特别举办海上美食节活动，邀请知名大厨现场制作精美菜品。</p>
        <p style="text-indent: 2em; margin-bottom: 20px;">活动亮点：</p>
        <ul style="margin-left: 30px; margin-bottom: 20px;">
          <li>现场制作新鲜海鲜料理</li>
          <li>传统闽南菜系展示</li>
          <li>国际美食体验</li>
          <li>美食制作教学</li>
          <li>免费品尝活动</li>
        </ul>
        <p style="text-indent: 2em; margin-bottom: 20px;">活动时间：2025年1月20日-1月30日</p>
        <p style="text-indent: 2em; margin-bottom: 20px;">活动地点：宏东号游轮餐厅</p>
        <p style="text-align: right; color: #666; margin-top: 30px;">宏东号游轮公司<br/>2025年1月15日</p>
      </div>
    `,
    imgPath: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMGZvb2R8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    videoPath: "",
    newsType: 1,
    status: 1,
    createTime: "2025-01-15 14:30:00",
    updateTime: "2025-01-15 14:30:00",
    viewCount: 890,
    likeCount: 67,
    isTop: false,
    summary: "海上美食节盛大开幕，现场制作精美菜品，免费品尝等你来！"
  },
  {
    newsId: "news_003",
    newsName: "海上音乐会精彩回顾",
    newsContent: `
      <div style="line-height: 1.8; color: #333;">
        <h2 style="color: #00387f; text-align: center; margin-bottom: 30px;">海上音乐会精彩回顾</h2>
        <p style="text-indent: 2em; margin-bottom: 20px;">上周六晚，宏东号游轮举办了精彩的海上音乐会，邀请了知名音乐家现场演奏，为游客带来了一场视听盛宴。</p>
        <p style="text-indent: 2em; margin-bottom: 20px;">音乐会亮点：</p>
        <ul style="margin-left: 30px; margin-bottom: 20px;">
          <li>古典音乐与现代音乐结合</li>
          <li>现场互动环节</li>
          <li>海上夜景配合音乐</li>
          <li>游客参与表演</li>
        </ul>
        <p style="text-indent: 2em; margin-bottom: 20px;">感谢所有参与的音乐家和游客，期待下次音乐会的到来！</p>
        <p style="text-align: right; color: #666; margin-top: 30px;">宏东号游轮公司<br/>2025年1月14日</p>
      </div>
    `,
    imgPath: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwbXVzaWN8ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    videoPath: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwdmlkZW98ZW58MHx8fHwxNzE2OTI2NDM4fDA&ixlib=rb-4.0.3&q=80&w=400",
    newsType: 1,
    status: 1,
    createTime: "2025-01-14 16:20:00",
    updateTime: "2025-01-14 16:20:00",
    viewCount: 1560,
    likeCount: 124,
    isTop: false,
    summary: "海上音乐会精彩回顾，古典与现代音乐结合，为游客带来视听盛宴！"
  },
  {
    newsId: "news_004",
    newsName: "游轮安全须知",
    newsContent: `
      <div style="line-height: 1.8; color: #333;">
        <h2 style="color: #00387f; text-align: center; margin-bottom: 30px;">游轮安全须知</h2>
        <p style="text-indent: 2em; margin-bottom: 20px;">为了确保您的海上旅行安全愉快，请仔细阅读以下安全须知：</p>
        <h3 style="color: #00387f; margin: 20px 0 10px 0;">登船前准备</h3>
        <ul style="margin-left: 30px; margin-bottom: 20px;">
          <li>请携带有效身份证件</li>
          <li>建议穿着舒适的防滑鞋</li>
          <li>不要携带危险物品</li>
          <li>如有特殊需求请提前告知</li>
        </ul>
        <h3 style="color: #00387f; margin: 20px 0 10px 0;">船上安全</h3>
        <ul style="margin-left: 30px; margin-bottom: 20px;">
          <li>请听从工作人员指挥</li>
          <li>不要在甲板边缘逗留</li>
          <li>注意个人物品安全</li>
          <li>如遇紧急情况请保持冷静</li>
        </ul>
        <h3 style="color: #00387f; margin: 20px 0 10px 0;">紧急联系</h3>
        <p style="text-indent: 2em; margin-bottom: 20px;">紧急情况请拨打：400-888-8888</p>
        <p style="text-align: right; color: #666; margin-top: 30px;">宏东号游轮公司<br/>2025年1月13日</p>
      </div>
    `,
    imgPath: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzYWZldHklMjBndWlkZXxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    videoPath: "",
    newsType: 2,
    status: 1,
    createTime: "2025-01-13 09:15:00",
    updateTime: "2025-01-13 09:15:00",
    viewCount: 2100,
    likeCount: 45,
    isTop: true,
    summary: "游轮安全须知，确保您的海上旅行安全愉快！"
  },
  {
    newsId: "news_005",
    newsName: "春节特别活动预告",
    newsContent: `
      <div style="line-height: 1.8; color: #333;">
        <h2 style="color: #00387f; text-align: center; margin-bottom: 30px;">春节特别活动预告</h2>
        <p style="text-indent: 2em; margin-bottom: 20px;">为庆祝传统春节，宏东号游轮将举办一系列特别活动，让您在海上度过一个难忘的春节！</p>
        <h3 style="color: #00387f; margin: 20px 0 10px 0;">活动安排</h3>
        <ul style="margin-left: 30px; margin-bottom: 20px;">
          <li>除夕夜海上烟花表演</li>
          <li>春节传统文化展示</li>
          <li>特色年菜品尝</li>
          <li>舞龙舞狮表演</li>
          <li>春节联欢晚会</li>
        </ul>
        <h3 style="color: #00387f; margin: 20px 0 10px 0;">优惠活动</h3>
        <ul style="margin-left: 30px; margin-bottom: 20px;">
          <li>家庭套票享受7折优惠</li>
          <li>免费提供春节纪念品</li>
          <li>免费参加所有春节活动</li>
        </ul>
        <p style="text-indent: 2em; margin-bottom: 20px;">活动时间：2025年2月9日-2月17日</p>
        <p style="text-align: right; color: #666; margin-top: 30px;">宏东号游轮公司<br/>2025年1月12日</p>
      </div>
    `,
    imgPath: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1NzQ5NDd8MHwxfHNlYXJjaHwxfHxzcHJpbmclMjBmZXN0aXZhbHxlbnwwfHx8fDE3MTY5MjY0Mzh8MA&ixlib=rb-4.0.3&q=80&w=400",
    videoPath: "",
    newsType: 1,
    status: 1,
    createTime: "2025-01-12 11:45:00",
    updateTime: "2025-01-12 11:45:00",
    viewCount: 980,
    likeCount: 78,
    isTop: false,
    summary: "春节特别活动预告，海上烟花表演、传统文化展示等精彩活动等你来！"
  }
];

// 公告列表数据
const announcementList = [
  {
    announcementId: "ann_001",
    title: "游轮维护通知",
    content: "宏东号游轮将于1月20日进行例行维护，维护期间暂停运营，给您带来的不便敬请谅解。",
    type: 1,
    status: 1,
    createTime: "2025-01-16 08:00:00",
    isImportant: true
  },
  {
    announcementId: "ann_002",
    title: "天气预警",
    content: "根据气象部门预报，明日可能有雷雨天气，请游客注意安全，如有需要可联系客服改期。",
    type: 2,
    status: 1,
    createTime: "2025-01-15 16:30:00",
    isImportant: true
  },
  {
    announcementId: "ann_003",
    title: "服务时间调整",
    content: "春节期间（2月9日-2月17日），客服服务时间调整为9:00-18:00，感谢您的理解。",
    type: 1,
    status: 1,
    createTime: "2025-01-14 10:20:00",
    isImportant: false
  }
];

/**
 * 获取新闻列表
 * @param {Object} params - 查询参数
 * @param {number} params.pageNumber - 页码
 * @param {number} params.pageSize - 每页数量
 * @param {string} params.steamshipId - 船只ID
 * @param {string} params.newsType - 新闻类型
 * @returns {Promise<Object>} 返回新闻列表数据
 */
export const getNewsList = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 400));
    
    let filteredNews = [...newsList];
    
    // 根据类型过滤
    if (params.newsType) {
      filteredNews = filteredNews.filter(news => news.newsType === parseInt(params.newsType));
    }
    
    // 按置顶和创建时间排序
    filteredNews.sort((a, b) => {
      if (a.isTop && !b.isTop) return -1;
      if (!a.isTop && b.isTop) return 1;
      return new Date(b.createTime) - new Date(a.createTime);
    });
    
    // 分页处理
    const startIndex = (params.pageNumber - 1) * params.pageSize;
    const endIndex = startIndex + params.pageSize;
    const paginatedNews = filteredNews.slice(startIndex, endIndex);
    
    return {
      code: 200,
      data: {
        data: paginatedNews,
        total: filteredNews.length,
        pageNumber: params.pageNumber,
        pageSize: params.pageSize
      },
      message: "获取新闻列表成功"
    };
  } catch (error) {
    console.error("获取新闻列表失败:", error);
    return {
      code: 500,
      data: { data: [], total: 0 },
      message: "获取新闻列表失败"
    };
  }
};

/**
 * 获取新闻详情
 * @param {string} newsId - 新闻ID
 * @returns {Promise<Object>} 返回新闻详情数据
 */
export const getNewsDetail = async (newsId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const news = newsList.find(item => item.newsId === newsId);
    if (!news) {
      return {
        code: 404,
        data: null,
        message: "新闻不存在"
      };
    }
    
    // 模拟增加浏览量
    news.viewCount += 1;
    
    return {
      code: 200,
      data: news,
      message: "获取新闻详情成功"
    };
  } catch (error) {
    console.error("获取新闻详情失败:", error);
    return {
      code: 500,
      data: null,
      message: "获取新闻详情失败"
    };
  }
};

/**
 * 获取公告列表
 * @param {Object} params - 查询参数
 * @param {string} params.steamshipId - 船只ID
 * @param {number} params.type - 公告类型
 * @returns {Promise<Object>} 返回公告列表数据
 */
export const getAnnouncementList = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let filteredAnnouncements = [...announcementList];
    
    // 根据类型过滤
    if (params.type) {
      filteredAnnouncements = filteredAnnouncements.filter(ann => ann.type === params.type);
    }
    
    // 按重要性和创建时间排序
    filteredAnnouncements.sort((a, b) => {
      if (a.isImportant && !b.isImportant) return -1;
      if (!a.isImportant && b.isImportant) return 1;
      return new Date(b.createTime) - new Date(a.createTime);
    });
    
    return {
      code: 200,
      data: filteredAnnouncements,
      message: "获取公告列表成功"
    };
  } catch (error) {
    console.error("获取公告列表失败:", error);
    return {
      code: 500,
      data: [],
      message: "获取公告列表失败"
    };
  }
};

/**
 * 获取热门新闻
 * @param {string} steamshipId - 船只ID
 * @param {number} limit - 限制数量
 * @returns {Promise<Object>} 返回热门新闻数据
 */
export const getHotNews = async (steamshipId, limit = 5) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // 按浏览量排序，取前N条
    const hotNews = newsList
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, limit);
    
    return {
      code: 200,
      data: hotNews,
      message: "获取热门新闻成功"
    };
  } catch (error) {
    console.error("获取热门新闻失败:", error);
    return {
      code: 500,
      data: [],
      message: "获取热门新闻失败"
    };
  }
};

/**
 * 搜索新闻
 * @param {Object} params - 搜索参数
 * @param {string} params.keyword - 搜索关键词
 * @param {string} params.steamshipId - 船只ID
 * @returns {Promise<Object>} 返回搜索结果
 */
export const searchNews = async (params) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const keyword = params.keyword || '';
    const filteredNews = newsList.filter(news => 
      news.newsName.includes(keyword) || 
      news.summary.includes(keyword) ||
      news.newsContent.includes(keyword)
    );
    
    return {
      code: 200,
      data: {
        data: filteredNews,
        total: filteredNews.length
      },
      message: "搜索新闻成功"
    };
  } catch (error) {
    console.error("搜索新闻失败:", error);
    return {
      code: 500,
      data: { data: [], total: 0 },
      message: "搜索新闻失败"
    };
  }
};

/**
 * 点赞新闻
 * @param {string} newsId - 新闻ID
 * @returns {Promise<Object>} 返回点赞结果
 */
export const likeNews = async (newsId) => {
  try {
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const news = newsList.find(item => item.newsId === newsId);
    if (!news) {
      return {
        code: 404,
        data: null,
        message: "新闻不存在"
      };
    }
    
    // 模拟增加点赞数
    news.likeCount += 1;
    
    return {
      code: 200,
      data: {
        newsId: newsId,
        likeCount: news.likeCount
      },
      message: "点赞成功"
    };
  } catch (error) {
    console.error("点赞失败:", error);
    return {
      code: 500,
      data: null,
      message: "点赞失败"
    };
  }
};
