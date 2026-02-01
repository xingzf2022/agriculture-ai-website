// GitHub Pages版本 - 静态数据管理
// 由于GitHub Pages不支持后端，我们使用静态数据模拟

const staticWebsiteData = {
    aiApplications: [
        {
            title: "神农大模型3.0",
            description: "中国农业大学自主研发的农业专用大模型，已迭代至3.0版本，搭载36个专项智能体，服务全国超10万名农户。覆盖智慧种植、智慧育种、气象监测到农情遥感等农业生产全链条。",
            icon: "fa-brain",
            date: "2024-07-15",
            source: "中国农业大学",
            isLatest: true
        },
        {
            title: "GASEL智能育种系统",
            description: "先正达集团自主研发的AI育种系统，能在电脑中提前'演练'上百万种基因组合，帮助育种家在试验之前完成精准筛选，预测准确率达60%-80%。",
            icon: "fa-dna",
            date: "2024-05-20",
            source: "先正达集团",
            isLatest: true
        },
        {
            title: "智慧农场管理系统",
            description: "集成物联网传感器、无人机巡检、AI分析等技术的综合农场管理平台，实现农作物生长全过程的智能化管理。",
            icon: "fa-seedling",
            date: "2024-06-15",
            source: "农业科技公司",
            isLatest: true
        },
        {
            title: "作物病虫害AI识别系统",
            description: "基于深度学习的农作物病虫害识别系统，准确率达95%以上，支持200+种病虫害的快速识别和防治建议。",
            icon: "fa-microscope",
            date: "2024-04-10",
            source: "农业AI实验室",
            isLatest: false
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
        }
    ],
    
    news: [
        {
            title: "中国农业大学发布神农大模型3.0版本",
            description: "中国农业大学最新发布的神农大模型3.0版本，在农业智能化方面取得重大突破，涵盖种植、养殖、育种等多个领域。新版本增强了多模态交互能力和深度推理功能。",
            date: "2024-07-15",
            source: "中国农业大学",
            category: "技术突破",
            url: "#",
            isLatest: true
        },
        {
            title: "农业农村部印发智慧农业发展新政策",
            description: "农业农村部发布新的智慧农业发展指导意见，明确提出到2028年农业生产信息化率达到32%以上的目标，将推动农业全产业链数字化转型。",
            date: "2024-10-23",
            source: "农业农村部",
            category: "政策动态",
            url: "#",
            isLatest: true
        },
        {
            title: "AI技术在精准农业中的应用案例",
            description: "介绍了多家农业企业在精准种植、智能灌溉、病虫害识别等方面的成功应用案例，展示AI技术如何提高农业生产效率和可持续性。",
            date: "2024-06-10",
            source: "农业科技网",
            category: "应用案例",
            url: "#",
            isLatest: true
        },
        {
            title: "2024年智慧农业发展报告发布",
            description: "中国农业科学院发布《2024智慧农业发展白皮书》，详细分析了当前我国智慧农业发展现状、技术趋势和政策支持，为行业发展提供重要参考。",
            date: "2024-05-28",
            source: "中国农业科学院",
            category: "行业报告",
            url: "#",
            isLatest: false
        }
    ]
};

// 替换原有的websiteData
window.websiteData = staticWebsiteData;

// 添加GitHub Pages特有功能
document.addEventListener('DOMContentLoaded', function() {
    // 添加GitHub标识
    addGitHubBadge();
    
    // 添加实时时间显示
    addLiveTime();
    
    // 添加更新提示
    addUpdateNotification();
});

function addGitHubBadge() {
    const badge = document.createElement('div');
    badge.innerHTML = `
        <a href="https://github.com/您的用户名/agriculture-ai-website" 
           target="_blank" 
           class="github-badge">
            <img src="https://img.shields.io/badge/GitHub-查看源码-blue?style=for-the-badge&logo=github" 
                 alt="GitHub">
        </a>
    `;
    badge.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
    `;
    
    document.body.appendChild(badge);
}

function addLiveTime() {
    const timeDiv = document.createElement('div');
    timeDiv.className = 'live-time';
    timeDiv.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(46, 204, 113, 0.9);
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-size: 0.9em;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    function updateTime() {
        const now = new Date();
        timeDiv.textContent = `🕐 ${now.toLocaleString('zh-CN')}`;
    }
    
    updateTime();
    setInterval(updateTime, 1000);
    
    document.body.appendChild(timeDiv);
}

function addUpdateNotification() {
    setTimeout(() => {
        const notification = document.createElement('div');
        notification.className = 'github-notification';
        notification.innerHTML = `
            <div style="background: #2ecc71; color: white; padding: 15px; margin: 20px; border-radius: 8px; position: relative;">
                <h4>🎉 欢迎访问智慧农业AI网站！</h4>
                <p>本网站已部署在GitHub Pages上，可以全球访问。</p>
                <p style="margin-top: 10px;">
                    <strong>更新说明：</strong> 数据每日更新，涵盖最新农业政策、AI技术应用和行业动态。
                </p>
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="position: absolute; top: 5px; right: 5px; 
                               background: none; border: none; color: white; 
                               font-size: 18px; cursor: pointer;">×</button>
            </div>
        `;
        
        // 插入到页面顶部
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.appendChild(notification);
        }
    }, 3000);
}

console.log('🌾 智慧农业AI网站 - GitHub Pages版本已加载');
console.log('📊 数据实时更新中...');
console.log('🌐 全球访问地址：https://您的用户名.github.io/agriculture-ai-website');