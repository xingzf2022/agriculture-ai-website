// 动态数据加载脚本 - 连接自动更新后端
// 将此文件的内容合并到原有的script.js中

// 后端API配置
const API_BASE_URL = 'http://localhost:5000/api';

// 动态数据管理器
class DynamicDataManager {
    constructor() {
        this.backendAvailable = false;
        this.checkBackendStatus();
    }
    
    async checkBackendStatus() {
        try {
            const response = await fetch(`${API_BASE_URL}/status`);
            if (response.ok) {
                this.backendAvailable = true;
                console.log('✅ 后端服务连接成功');
                this.loadDynamicContent();
            }
        } catch (error) {
            console.log('📴 后端服务未连接，使用静态数据');
            this.backendAvailable = false;
        }
    }
    
    async loadDynamicContent() {
        if (!this.backendAvailable) return;
        
        try {
            // 加载动态新闻
            await this.loadDynamicNews();
            // 加载动态AI应用
            await this.loadDynamicAIApplications();
            
            // 添加实时更新按钮
            this.addRealTimeControls();
            
        } catch (error) {
            console.error('加载动态内容失败:', error);
        }
    }
    
    async loadDynamicNews() {
        try {
            const response = await fetch(`${API_BASE_URL}/news?limit=20`);
            const data = await response.json();
            
            if (data.success && data.data.length > 0) {
                // 更新新闻显示
                this.updateNewsDisplay(data.data);
                console.log(`📰 加载了 ${data.data.length} 条动态新闻`);
            }
        } catch (error) {
            console.error('加载动态新闻失败:', error);
        }
    }
    
    async loadDynamicAIApplications() {
        try {
            const response = await fetch(`${API_BASE_URL}/ai-applications`);
            const data = await response.json();
            
            if (data.success && data.data.length > 0) {
                // 更新AI应用显示
                this.updateAIApplicationsDisplay(data.data);
                console.log(`🤖 加载了 ${data.data.length} 个AI应用`);
            }
        } catch (error) {
            console.error('加载动态AI应用失败:', error);
        }
    }
    
    updateNewsDisplay(newsData) {
        const container = document.getElementById('news-container');
        if (!container) return;
        
        // 清空现有内容
        container.innerHTML = '';
        
        // 生成新闻卡片
        const newsCards = newsData.map(news => `
            <article class="news-card dynamic-content">
                <div class="news-image">
                    <i class="fas fa-newspaper"></i>
                    <span class="dynamic-badge">🔄 实时</span>
                </div>
                <div class="news-content">
                    <div class="news-meta">
                        <span class="category">${news.category}</span>
                        <span class="date">${this.formatDate(news.date)}</span>
                    </div>
                    <h3>${news.title}</h3>
                    <p>${news.description}</p>
                    <div class="news-footer">
                        <span class="source"><i class="fas fa-newspaper"></i> ${news.source}</span>
                        <a href="${news.url}" class="read-more" target="_blank">
                            阅读更多 <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </article>
        `).join('');
        
        container.innerHTML = newsCards;
        
        // 添加动态内容样式
        this.addDynamicContentStyles();
    }
    
    updateAIApplicationsDisplay(appsData) {
        const grid = document.getElementById('ai-applications-grid');
        if (!grid) return;
        
        // 生成AI应用卡片
        const appCards = appsData.map(app => `
            <div class="card dynamic-content">
                <div class="card-icon">
                    <i class="fas ${app.icon}"></i>
                    <span class="dynamic-badge">🔄 实时</span>
                </div>
                <h3>${app.title}</h3>
                <p>${app.description}</p>
                <div class="card-meta">
                    <span class="date"><i class="far fa-calendar"></i> ${this.formatDate(app.date)}</span>
                    <span class="source"><i class="far fa-building"></i> ${app.source}</span>
                </div>
            </div>
        `).join('');
        
        grid.innerHTML = appCards;
    }
    
    addDynamicContentStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .dynamic-content {
                border-left: 3px solid #2ecc71;
                background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
            }
            
            .dynamic-badge {
                background: #2ecc71;
                color: white;
                padding: 2px 6px;
                border-radius: 10px;
                font-size: 0.7em;
                margin-left: 5px;
                animation: pulse 2s infinite;
            }
            
            @keyframes pulse {
                0% { opacity: 1; }
                50% { opacity: 0.7; }
                100% { opacity: 1; }
            }
            
            .card-icon .dynamic-badge {
                position: absolute;
                top: 5px;
                right: 5px;
                font-size: 0.6em;
            }
        `;
        
        if (!document.querySelector('style[data-dynamic]')) {
            style.setAttribute('data-dynamic', 'true');
            document.head.appendChild(style);
        }
    }
    
    addRealTimeControls() {
        // 在页面顶部添加控制面板
        const controlPanel = document.createElement('div');
        controlPanel.className = 'real-time-controls';
        controlPanel.innerHTML = `
            <div class="container">
                <div class="control-info">
                    <span class="status-indicator">🟢 后端已连接</span>
                    <span class="update-time">最后更新: <span id="last-update">--</span></span>
                </div>
                <div class="control-buttons">
                    <button onclick="dynamicDataManager.refreshContent()" class="btn btn-small">
                        🔄 刷新内容
                    </button>
                    <button onclick="dynamicDataManager.triggerUpdate()" class="btn btn-small">
                        🚀 强制更新
                    </button>
                    <a href="http://localhost:5000/admin" target="_blank" class="btn btn-small">
                        📊 管理面板
                    </a>
                </div>
            </div>
        `;
        
        // 插入到页面顶部
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.after(controlPanel);
        }
        
        // 添加控制面板样式
        this.addControlPanelStyles();
        
        // 更新时间
        this.updateLastUpdateTime();
    }
    
    addControlPanelStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .real-time-controls {
                background: #2c3e50;
                color: white;
                padding: 10px 0;
                position: sticky;
                top: 70px;
                z-index: 900;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            
            .real-time-controls .container {
                display: flex;
                justify-content: space-between;
                align-items: center;
                max-width: 1200px;
                margin: 0 auto;
                padding: 0 20px;
            }
            
            .control-info {
                display: flex;
                align-items: center;
                gap: 20px;
            }
            
            .status-indicator {
                background: #27ae60;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 0.9em;
            }
            
            .control-buttons {
                display: flex;
                gap: 10px;
            }
            
            .btn-small {
                padding: 6px 12px;
                font-size: 0.9em;
                background: #3498db;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                text-decoration: none;
                display: inline-block;
                transition: all 0.3s ease;
            }
            
            .btn-small:hover {
                background: #2980b9;
                transform: translateY(-1px);
            }
            
            @media (max-width: 768px) {
                .real-time-controls .container {
                    flex-direction: column;
                    gap: 10px;
                }
                
                .control-buttons {
                    flex-wrap: wrap;
                    justify-content: center;
                }
            }
        `;
        
        if (!document.querySelector('style[data-controls]')) {
            style.setAttribute('data-controls', 'true');
            document.head.appendChild(style);
        }
    }
    
    async refreshContent() {
        console.log('🔄 刷新内容...');
        await this.loadDynamicContent();
        this.updateLastUpdateTime();
        
        // 显示刷新提示
        this.showNotification('内容已刷新', 'success');
    }
    
    async triggerUpdate() {
        console.log('🚀 触发后端更新...');
        
        try {
            const response = await fetch(`${API_BASE_URL}/update`, {
                method: 'POST'
            });
            const data = await response.json();
            
            if (data.success) {
                this.showNotification(data.message, 'success');
                // 30秒后刷新内容
                setTimeout(() => this.refreshContent(), 30000);
            } else {
                this.showNotification('更新失败: ' + data.error, 'error');
            }
        } catch (error) {
            this.showNotification('更新失败: ' + error.message, 'error');
        }
    }
    
    showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">×</button>
        `;
        
        // 添加通知样式
        if (!document.querySelector('style[data-notification]')) {
            const style = document.createElement('style');
            style.setAttribute('data-notification', 'true');
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
                    color: white;
                    padding: 15px 20px;
                    border-radius: 8px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.2);
                    z-index: 10000;
                    max-width: 300px;
                    animation: slideIn 0.3s ease;
                }
                
                .notification button {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 18px;
                    margin-left: 10px;
                    cursor: pointer;
                }
                
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // 5秒后自动移除
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
    
    updateLastUpdateTime() {
        const lastUpdateElement = document.getElementById('last-update');
        if (lastUpdateElement) {
            const now = new Date();
            lastUpdateElement.textContent = now.toLocaleTimeString('zh-CN');
        }
    }
    
    formatDate(dateString) {
        if (!dateString) return '';
        
        // 处理不同格式的日期
        const date = new Date(dateString);
        if (isNaN(date.getTime())) {
            return dateString; // 如果无法解析，返回原字符串
        }
        
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }
}

// 创建动态数据管理器实例
const dynamicDataManager = new DynamicDataManager();

// 在页面加载完成后检查后端状态
document.addEventListener('DOMContentLoaded', function() {
    // 延迟5秒后检查，确保页面完全加载
    setTimeout(() => {
        dynamicDataManager.checkBackendStatus();
    }, 5000);
});

// 导出给全局使用
window.dynamicDataManager = dynamicDataManager;