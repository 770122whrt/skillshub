---
name: wechat-official-account-spider
description: 微信公众号历史文章URL+正文批量爬取工具，开箱即用。支持公众号搜索、批量爬取、日期筛选、CSV导出、正文Markdown转换。触发词：微信公众号爬虫、公众号文章爬取、公众号URL获取、微信文章导出
---

# 微信公众号爬虫 Skill

## 🎯 核心特性
- ✅ **开箱即用**：3步完成配置，无需修改代码
- ✅ **登录持久化**：扫码一次，缓存24小时有效，迁移可带走
- ✅ **完整爬取**：同时获取文章URL、标题、发布时间、完整正文
- ✅ **自动格式化**：正文自动转为精简Markdown，去除广告/二维码/冗余样式
- ✅ **灵活筛选**：支持按页数/日期范围筛选文章
- ✅ **易迁移**：所有配置和缓存集中管理，复制目录即可使用

## 🚀 快速开始（3分钟上手）
```bash
# 1. 安装依赖
cd scripts
pip install -r requirements.txt

# 2. 扫码登录（管理员/运营者微信扫码）
python main.py wechat login

# 3. 爬取公众号文章（默认包含正文）
python main.py wechat single "机器之心" -p 10 -o ../output/result.csv
```

## 📂 目录结构（一目了然）
```
wechat-official-account-spider/
├── SKILL.md          # 本说明文档（核心）
├── GUIDE.md          # 详细使用指导（面向用户）
├── config/           # 配置+缓存目录（迁移时只需复制这个目录即可保留配置和登录状态）
│   ├── config.example.yml  # 配置模板
│   ├── config.yml          # 生效配置（用户自行创建）
│   └── wechat_cache.json    # 登录缓存（自动生成）
├── output/           # 爬取结果输出目录（自动生成）
└── scripts/          # 核心代码目录
    ├── main.py       # 主程序入口
    ├── requirements.txt  # 依赖清单
    └── spider/       # 爬虫核心代码（无需修改）
        ├── log/      # 日志模块
        └── wechat/   # 微信爬虫核心
```

## 📖 功能说明
### 1. 账号登录
```bash
python main.py wechat login
```
- 自动打开Chrome浏览器，扫码后自动缓存登录状态，有效期24小时
- 缓存文件保存在`config/wechat_cache.json`，迁移时复制此文件即可免重新登录

### 2. 搜索公众号
```bash
python main.py wechat search "公众号名称" -o ../output/search_result.json
```
- 搜索匹配的公众号列表，返回名称和唯一标识fakeid

### 3. 爬取单个公众号
```bash
# 基础用法（默认爬取正文，输出CSV）
python main.py wechat single "公众号名称" -p 20 -o ../output/articles.csv

# 仅爬取最近7天文章
python main.py wechat single "公众号名称" -d 7 -o ../output/week_articles.csv

# 不爬取正文，仅获取URL和标题
python main.py wechat single "公众号名称" -p 20 --no-content -o ../output/urls_only.csv
```

### 4. 批量爬取多个公众号
```bash
# 创建accounts.txt，每行一个公众号名称
python main.py wechat batch accounts.txt -p 10 -o ../output/batch_result
```

## 📦 迁移指南（零配置迁移）
### 迁移步骤：
1. **复制整个Skill目录**到目标机器
2. 在目标机器执行：`cd scripts && pip install -r requirements.txt`
3. **如果要保留登录状态**：迁移前确保`config/wechat_cache.json`存在，一起复制过去即可免扫码登录
4. 直接使用，所有配置和缓存自动生效

### 最小迁移包（仅必要文件，<1MB）：
```
# 保留以下文件即可正常运行，其余可删除
wechat-official-account-spider/
├── config/
│   ├── config.yml
│   └── wechat_cache.json（可选，保留登录状态）
└── scripts/
    ├── main.py
    ├── requirements.txt
    └── spider/  # 保留整个目录
```

## ⚙️ 配置说明
复制`config/config.example.yml`为`config/config.yml`即可自定义配置：
| 参数 | 说明 | 默认值 |
|------|------|--------|
| cache_expire_hours | 登录缓存有效期 | 24小时 |
| default_pages | 默认爬取页数 | 10 |
| request_interval | 请求间隔（秒） | 10 |
| fetch_content | 默认是否爬取正文 | true |
| output_dir | 默认输出目录 | ../output |

## 📌 输出CSV字段
| 字段 | 说明 |
|------|------|
| 公众号 | 公众号名称 |
| 标题 | 文章标题 |
| 发布时间 | YYYY-MM-DD HH:MM:SS格式 |
| 链接 | 文章永久URL，可直接访问 |
| 内容 | Markdown格式的完整正文（开启`-c`参数时存在） |
