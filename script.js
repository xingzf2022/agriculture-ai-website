// 网站主要内容数据
const websiteData = {
    aiApplications: [
        {
            title: "神农大模型3.0",
            description: "中国农业大学自主研发的农业专用大模型，已迭代至3.0版本，搭载36个专项智能体，服务全国超10万名农户。覆盖智慧种植、智慧育种、气象监测到农情遥感等农业生产全链条。",
            icon: "fa-brain",
            date: "2026-01-27",
            source: "中国农业大学"
        },
        {
            title: "GASEL智能育种系统",
            description: "先正达集团自主研发的AI育种系统，能在电脑中提前'演练'上百万种基因组合，帮助育种家在试验之前完成精准筛选，预测准确率达60%-80%。",
            icon: "fa-dna",
            date: "2025-11-07",
            source: "科技日报"
        },
        {
            title: "iMAP农业种植综合大模型",
            description: "行业首款覆盖作物全生育周期的农业种植综合大模型，首创'作物机理×大模型×智能体'融合架构，支持种植者全流程科学决策，已在全国100万亩耕地完成验证应用。",
            icon: "fa-seedling",
            date: "2025-11-07",
            source: "中化农业"
        },
        {
            title: "神农·固芯育种大模型",
            description: "结合多源高维数据推理分析，优化育种流程，减少盲目性与随机性，为种子筛选与适应性评估提供科学依据，保障国家粮食安全。",
            icon: "fa-microscope",
            date: "2024-07-15",
            source: "中国农业大学"
        },
        {
            title: "神农·筑基种植大模型",
            description: "涵盖水肥管控、病虫害识别、作物生长建模等功能，结合物联网技术，实现种植环境的智能化监测与精准调控，提升农业种植效率。",
            icon: "fa-leaf",
            date: "2024-07-15",
            source: "中国农业大学"
        },
        {
            title: "神农·强牧养殖大模型",
            description: "提供养殖环境监测、疫病干预及合理喂养方案，推动养殖业向智能化、科学化转型，实现精准饲喂和智能健康管理。",
            icon: "fa-horse",
            date: "2024-07-15",
            source: "中国农业大学"
        }
    ],
    
    agriculturalPlanning: [
        {
            title: "智慧农场规划",
            description: "利用AI大模型进行农场布局优化、作物轮作规划、资源配置等，实现农场生产效率最大化和可持续发展。",
            icon: "fa-map",
            features: ["土地资源优化配置", "作物种植结构优化", "农业机械设备调度", "劳动力需求预测"]
        },
        {
            title: "精准农业规划",
            description: "基于GPS、GIS和AI技术，实现农田精细化管理，包括精准施肥、精准灌溉、精准植保等。",
            icon: "fa-crosshairs",
            features: ["土壤数据分析", "气象条件预测", "病虫害预警", "产量预测建模"]
        },
        {
            title: "农业产业链规划",
            description: "AI大模型在农业全产业链中的应用，从生产、加工、物流到销售的全链条智能化规划。",
            icon: "fa-link",
            features: ["供应链优化", "市场需求预测", "价格趋势分析", "质量追溯体系"]
        },
        {
            title: "农业区域发展规划",
            description: "基于区域特点和资源禀赋，利用AI技术制定农业发展总体规划，促进区域农业协调发展。",
            icon: "fa-globe",
            features: ["区域资源评估", "产业布局优化", "生态保护规划", "乡村振兴战略"]
        }
    ],
    
    policies: [
        {
            title: "《全国智慧农业行动计划（2024—2028年）》",
            description: "农业农村部印发的智慧农业发展五年行动计划，明确未来五年智慧农业发展的总体思路、重点任务和具体目标。",
            date: "2024-10-23",
            department: "农业农村部",
            highlights: [
                "到2026年农业生产信息化率达到30%以上",
                "到2028年农业生产信息化率达到32%以上",
                "实施智慧农业公共服务能力提升、重点领域应用拓展、示范带动3大行动",
                "培育一批智慧农场、智慧牧场、智慧渔场"
            ]
        },
        {
            title: "《农业农村部关于大力发展智慧农业的指导意见》",
            description: "全方位提升智慧农业应用水平的指导性文件，包括7项重点任务和具体保障措施。",
            date: "2024-10-23",
            department: "农业农村部",
            highlights: [
                "推进主要作物种植精准化",
                "推进设施种植数字化",
                "推进畜牧养殖智慧化",
                "推进渔业生产智能化"
            ]
        },
        {
            title: "智慧农业引领区建设政策",
            description: "支持有条件地区建设智慧农业引领区，探索可复制可推广的经验模式。",
            date: "2024-10-25",
            department: "农业农村部",
            highlights: [
                "支持浙江先行先试",
                "探索推广'伏羲农场'等未来应用场景",
                "建设智慧农业示范区",
                "推动全产业链数字化改造"
            ]
        }
    ],
    
    news: [
        {
            title: "深度求索发布DeepSeek-R1推理模型，震动全球AI市场",
            description: "中国AI初创公司DeepSeek发布了开源推理模型DeepSeek-R1，宣称其性能与OpenAI的o1模型相当，但训练成本仅为约600万美元，远低于OpenAI GPT-4约1亿美元的训练成本。",
            date: "2025-01-20",
            source: "36氪",
            category: "AI技术突破",
            url: "#"
        },
        {
            title: "科大讯飞发布首个基于全国产算力的深度推理大模型X1",
            description: "讯飞星火X1中文数学能力国内第一，并已率先在教育、医疗等刚需场景应用。该模型基于全国产算力平台训练，攻克了训练推理强交互、高吞吐推理优化等系列难题。",
            date: "2025-01-15",
            source: "新浪财经",
            category: "国内AI发展",
            url: "#"
        },
        {
            title: "特朗普宣布Stargate项目，5000亿美元投资AI基础设施",
            description: "美国总统特朗普宣布了名为'Stargate'的AI基础设施投资计划。该项目由OpenAI、软银和甲骨文联合发起，计划在四年内投资高达5000亿美元，用于在美国建设AI数据中心。",
            date: "2025-01-21",
            source: "新华网",
            category: "国际AI动态",
            url: "#"
        },
        {
            title: "谷歌发布Gemini 2.5，引入'思考'能力",
            description: "谷歌发布了其最智能的AI模型Gemini 2.5，这是谷歌首款具备'思考'能力的模型，能够在回答前进行推理过程，在数学、科学、编程等领域的基准测试中达到最先进水平。",
            date: "2025-03-25",
            source: "智源社区",
            category: "AI技术突破",
            url: "#"
        },
        {
            title: "Meta发布Llama 4系列模型，首次采用MoE架构",
            description: "Meta发布了全新的Llama 4模型系列，这是Llama系列首次采用混合专家（MoE）架构和原生多模态设计，在STEM基准测试中超越了GPT-4。",
            date: "2025-04-05",
            source: "智源社区",
            category: "AI技术突破",
            url: "#"
        },
        {
            title: "Anthropic完成35亿美元融资，估值达615亿美元",
            description: "Anthropic宣布完成35亿美元融资，投后估值达到615亿美元。本轮融资由Lightspeed Venture Partners领投，其Claude AI助手已成为ChatGPT和Google Gemini的主要竞争对手。",
            date: "2025-03-03",
            source: "智源社区",
            category: "产业投资",
            url: "#"
        }
    ]
};

// DOM元素加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    loadAIApplications();
    loadAgriculturalPlanning();
    loadPolicies();
    loadNews();
    initSmoothScrolling();
    initLoadMore();
});

// 导航功能
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// 平滑滚动
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 加载AI应用内容
function loadAIApplications() {
    const grid = document.getElementById('ai-applications-grid');
    if (!grid) return;

    const cards = websiteData.aiApplications.map(app => `
        <div class="card">
            <div class="card-icon">
                <i class="fas ${app.icon}"></i>
            </div>
            <h3>${app.title}</h3>
            <p>${app.description}</p>
            <div class="card-meta">
                <span class="date"><i class="far fa-calendar"></i> ${formatDate(app.date)}</span>
                <span class="source"><i class="far fa-building"></i> ${app.source}</span>
            </div>
        </div>
    `).join('');

    grid.innerHTML = cards;
}

// 加载农业规划内容
function loadAgriculturalPlanning() {
    const grid = document.getElementById('planning-grid');
    if (!grid) return;

    const cards = websiteData.agriculturalPlanning.map(plan => `
        <div class="card">
            <div class="card-icon">
                <i class="fas ${plan.icon}"></i>
            </div>
            <h3>${plan.title}</h3>
            <p>${plan.description}</p>
            <ul class="feature-list">
                ${plan.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
            </ul>
        </div>
    `).join('');

    grid.innerHTML = cards;
}

// 加载政策内容
function loadPolicies() {
    const timeline = document.getElementById('policy-timeline');
    if (!timeline) return;

    const items = websiteData.policies.map(policy => `
        <div class="timeline-item">
            <div class="timeline-content">
                <h3>${policy.title}</h3>
                <p>${policy.description}</p>
                <div class="policy-highlights">
                    <h4>主要亮点：</h4>
                    <ul>
                        ${policy.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                    </ul>
                </div>
                <div class="policy-meta">
                    <span class="date"><i class="far fa-calendar"></i> ${formatDate(policy.date)}</span>
                    <span class="department"><i class="far fa-building"></i> ${policy.department}</span>
                </div>
            </div>
            <div class="timeline-date">${formatDate(policy.date)}</div>
        </div>
    `).join('');

    timeline.innerHTML = items;
}

// 加载新闻内容
let currentNewsIndex = 0;
const newsPerPage = 6;

function loadNews() {
    const container = document.getElementById('news-container');
    if (!container) return;

    const newsToShow = websiteData.news.slice(currentNewsIndex, currentNewsIndex + newsPerPage);
    
    const newsCards = newsToShow.map(news => `
        <article class="news-card">
            <div class="news-image">
                <i class="fas fa-newspaper"></i>
            </div>
            <div class="news-content">
                <div class="news-meta">
                    <span class="category">${news.category}</span>
                    <span class="date">${formatDate(news.date)}</span>
                </div>
                <h3>${news.title}</h3>
                <p>${news.description}</p>
                <div class="news-footer">
                    <span class="source"><i class="far fa-newspaper"></i> ${news.source}</span>
                    <a href="${news.url}" class="read-more">
                        阅读更多 <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </article>
    `).join('');

    if (currentNewsIndex === 0) {
        container.innerHTML = newsCards;
    } else {
        container.innerHTML += newsCards;
    }
    
    currentNewsIndex += newsPerPage;
    updateLoadMoreButton();
}

// 加载更多新闻
function initLoadMore() {
    const loadMoreBtn = document.getElementById('load-more-news');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadNews);
    }
}

// 更新加载更多按钮状态
function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('load-more-news');
    if (loadMoreBtn) {
        if (currentNewsIndex >= websiteData.news.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-block';
        }
    }
}

// 日期格式化
function formatDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 滚动动画
function animateOnScroll() {
    const elements = document.querySelectorAll('.card, .timeline-item, .news-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate-in');
        }
    });
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    .card, .timeline-item, .news-card {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// 监听滚动事件
window.addEventListener('scroll', animateOnScroll);

// 页面加载完成后执行一次动画检查
window.addEventListener('load', function() {
    animateOnScroll();
    handleResponsive();
});

// 响应式处理
function handleResponsive() {
    const windowWidth = window.innerWidth;
    const timeline = document.querySelector('.timeline');
    
    if (timeline && windowWidth <= 768) {
        // 移动端时间线特殊处理
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            if (index % 2 === 1) {
                item.style.flexDirection = 'column';
            }
        });
    }
}

// 监听窗口大小变化
window.addEventListener('resize', handleResponsive);

// 搜索功能（可选）
function initSearch() {
    // 可以在这里添加搜索功能
    // 例如搜索AI应用、新闻等内容
}

// 分享功能
function shareContent(title, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        });
    } else {
        // 降级方案：复制链接到剪贴板
        navigator.clipboard.writeText(url).then(() => {
            alert('链接已复制到剪贴板');
        });
    }
}

// 错误处理
window.addEventListener('error', function(e) {
    console.error('网站发生错误:', e.error);
    // 可以在这里添加错误上报逻辑
});

// 性能优化
function optimizeImages() {
    // 图片懒加载等优化
}

// 初始化所有功能
function init() {
    handleResponsive();
    optimizeImages();
    // 可以添加更多初始化功能
}

// 页面完全加载后初始化
window.addEventListener('DOMContentLoaded', init);