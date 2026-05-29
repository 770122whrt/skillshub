#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
微信公众号每日爬取+AI总结脚本
============================

每天定时爬取多个公众号的最新文章，生成信息密集的一句话摘要，推送飞书。

用法：
    python daily_crawler.py

配置：
    accounts.txt - 公众号列表
    王浩宇 open_id: ou_ba9114f46b4c6d410e45fcd683d432a9
"""

import os
import sys
import csv
import json
import time
from datetime import datetime, timedelta
from pathlib import Path

# 添加路径
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from spider.wechat.run import WeChatSpiderRunner
from spider.log.utils import logger

# ========== 配置区 ==========
ACCOUNTS_FILE = "accounts.txt"  # 公众号列表文件
OUTPUT_DIR = "../output/daily"  # 输出目录
DAYS_RANGE = 3  # 爬取最近N天的文章列表（用于筛选）
TOP_ARTICLES = 3  # 每个公众号筛选出的最相关文章数
FETCH_CONTENT = True  # 是否爬取正文

# AI相关性关键词（用于筛选最相关的文章）
AI_KEYWORDS = [
    'AI', '人工智能', '大模型', 'LLM', 'GPT', 'ChatGPT', 'Claude', 'OpenAI', 'Anthropic',
    '机器学习', '深度学习', '神经网络', 'NLP', '自然语言处理',
    'AGI', '通用人工智能', '生成式AI', 'GenAI',
    'Agent', '智能体', '多模态', 'RAG',
    '芯片', 'GPU', 'NVIDIA', '算力', '推理',
    'Transformer', '模型训练', '微调', 'Prompt',
    'AI应用', 'AI落地', 'AI商业化', 'AI产品',
    '自动驾驶', '机器人', '具身智能',
    'AI监管', 'AI伦理', 'AI安全'
]

# 飞书推送配置
FEISHU_WEBHOOK = None  # 可选：飞书机器人webhook
USER_OPEN_ID = "ou_ba9114f46b4c6d410e45fcd683d432a9"  # 王浩宇


def load_accounts():
    """加载公众号列表"""
    accounts_file = Path(__file__).parent / ACCOUNTS_FILE
    if not accounts_file.exists():
        logger.error(f"公众号列表文件不存在: {accounts_file}")
        return []
    
    accounts = []
    with open(accounts_file, 'r', encoding='utf-8') as f:
        for line in f:
            name = line.strip()
            if name and not name.startswith('#'):
                accounts.append(name)
    
    logger.info(f"加载公众号列表: {len(accounts)} 个")
    return accounts


def score_ai_relevance(title):
    """计算文章标题的AI相关性分数"""
    score = 0
    title_lower = title.lower()
    
    for kw in AI_KEYWORDS:
        if kw.lower() in title_lower:
            # 高权重关键词
            if kw in ['AI', '大模型', 'LLM', 'GPT', 'AGI', 'Agent', 'OpenAI', 'Anthropic', 'Claude']:
                score += 10
            # 中权重关键词
            elif kw in ['机器学习', '深度学习', '神经网络', 'NLP', '多模态', 'RAG', 'Transformer']:
                score += 8
            # 一般关键词
            else:
                score += 5
    
    return score


def select_top_ai_articles(articles, top_n=3):
    """筛选最相关的AI文章"""
    scored = []
    for article in articles:
        score = score_ai_relevance(article['title'])
        if score > 0:  # 只保留有AI相关性的文章
            scored.append((score, article))
    
    # 按分数排序，取前N篇
    scored.sort(key=lambda x: x[0], reverse=True)
    selected = [item[1] for item in scored[:top_n]]
    
    return selected


def crawl_accounts(accounts):
    """批量爬取公众号文章（智能筛选AI相关）"""
    runner = WeChatSpiderRunner()
    
    # 创建输出目录
    output_dir = Path(__file__).parent / OUTPUT_DIR
    output_dir.mkdir(parents=True, exist_ok=True)
    
    # 日期标记
    date_tag = datetime.now().strftime("%Y-%m-%d")
    
    all_articles = []
    stats = {}  # 统计信息
    
    for account in accounts:
        logger.info(f"正在处理: {account}")
        
        try:
            # 方案：先获取全部文章列表（不爬正文），再筛选，再只爬筛选后的正文
            # 使用临时文件保存列表结果
            temp_file = output_dir / f"temp_{account}_{date_tag}.csv"
            
            # 步骤1: 先获取文章列表（不爬正文）
            result = runner.scrape_single_account(
                name=account,
                pages=5,  # 获取更多候选文章
                days=DAYS_RANGE,
                include_content=False,  # 先不爬正文
                output_file=str(temp_file)
            )
            
            # 步骤2: 从临时文件读取并筛选
            if temp_file.exists():
                all_candidates = read_articles_from_csv(temp_file)
                logger.info(f"{account}: 获取 {len(all_candidates)} 篇候选文章")
                
                # 步骤3: 智能筛选TOP AI相关文章
                selected = select_top_ai_articles(all_candidates, TOP_ARTICLES)
                
                if selected:
                    logger.info(f"{account}: 篩选出 {len(selected)} 篇AI相关文章")
                    
                    # 步骤4: 只爬取筛选后的文章正文
                    token = runner.login_manager.get_token()
                    headers = runner.login_manager.get_headers()
                    from spider.wechat.scraper import WeChatScraper
                    scraper = WeChatScraper(token, headers)
                    
                    for i, article in enumerate(selected):
                        logger.info(f"获取正文 {i+1}/{len(selected)}: {article['title'][:30]}...")
                        try:
                            content = scraper.get_article_content(article['url'])
                            article['content'] = content or ''
                            all_articles.append(article)
                        except Exception as e:
                            logger.warning(f"正文获取失败: {e}")
                            article['content'] = ''
                            all_articles.append(article)
                        time.sleep(10)  # 正文爬取间隔
                    
                    stats[account] = len(selected)
                else:
                    logger.warning(f"{account}: 未找到AI相关文章")
                    stats[account] = 0
                
                # 删除临时文件
                temp_file.unlink(missing_ok=True)
            else:
                logger.warning(f"{account}: 未获取到文章列表")
                stats[account] = 0
            
            # 间隔避免被封
            time.sleep(5)
            
        except Exception as e:
            logger.error(f"{account} 处理失败: {e}")
            stats[account] = 0
            continue
    
    # 保存最终结果
    if all_articles:
        output_file = output_dir / f"ai_daily_{date_tag}.csv"
        with open(output_file, 'w', encoding='utf-8-sig', newline='') as f:
            writer = csv.DictWriter(f, fieldnames=['account', 'title', 'time', 'url', 'content'])
            writer.writeheader()
            writer.writerows(all_articles)
        logger.success(f"结果已保存: {output_file}")
    
    return all_articles, stats


def read_articles_from_csv(csv_file):
    """读取CSV文件中的文章"""
    articles = []
    try:
        with open(csv_file, 'r', encoding='utf-8-sig') as f:
            reader = csv.DictReader(f)
            for row in reader:
                articles.append({
                    'account': row.get('公众号', ''),
                    'title': row.get('标题', ''),
                    'time': row.get('发布时间', ''),
                    'url': row.get('链接', ''),
                    'content': row.get('内容', '')
                })
    except Exception as e:
        logger.error(f"读取CSV失败: {e}")
    
    return articles


def generate_summary(articles, stats):
    """生成AI趋势跟踪摘要（信息密集）"""
    if not articles:
        return "今日未找到AI相关文章"
    
    # 按公众号分组
    grouped = {}
    for article in articles:
        account = article['account']
        if account not in grouped:
            grouped[account] = []
        grouped[account].append(article)
    
    # 构建摘要文本
    summary_lines = []
    summary_lines.append(f"🤖 **{datetime.now().strftime('%Y-%m-%d')} AI趋势日报**")
    summary_lines.append(f"📊 篩选出 {len(articles)} 篇AI相关文章，来自 {len(grouped)} 个公众号")
    summary_lines.append("")
    
    for account, account_articles in grouped.items():
        summary_lines.append(f"\n### 📰 {account}")
        
        for article in account_articles:
            # 提取关键信息生成一句话摘要
            title = article['title']
            content = article['content'][:300] if article['content'] else ''
            
            # 构建摘要行（标题 + 关键信息）
            keywords = extract_keywords(content) if content else ""
            score = score_ai_relevance(title)
            
            summary = f"- **{title}**"
            if keywords:
                summary += f" ｜ {keywords}"
            
            summary_lines.append(summary)
    
    # 统计信息
    summary_lines.append("\n---")
    summary_lines.append("📈 **筛选统计**")
    for account, count in stats.items():
        summary_lines.append(f"- {account}: {count}篇")
    
    return "\n".join(summary_lines)


def extract_keywords(content):
    """提取关键词"""
    found = []
    for kw in AI_KEYWORDS[:20]:  # 使用前20个高频关键词
        if kw in content:
            found.append(kw)
    return "、".join(found[:3]) if found else ""


def save_summary(summary, output_file):
    """保存摘要到文件"""
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(summary)
    logger.success(f"摘要已保存: {output_file}")


def send_to_feishu(summary):
    """推送飞书（通过标准输出，由cron --announce发送）"""
    # 输出格式化的摘要，供cron --announce读取
    print("\n" + "="*60)
    print(summary)
    print("="*60 + "\n")
    
    # 返回状态供cron使用
    return {
        "status": "success",
        "articles_count": summary.count("- **"),
        "timestamp": datetime.now().isoformat()
    }


def main():
    """主流程"""
    logger.info("="*60)
    logger.info("AI趋势跟踪 - 微信公众号每日爬取")
    logger.info("="*60)
    
    # 1. 加载公众号列表
    accounts = load_accounts()
    if not accounts:
        logger.error("没有找到公众号列表，请检查 accounts.txt")
        return
    
    # 2. 智能爬取（先获取列表，筛选AI相关，再爬正文）
    logger.info(f"开始处理 {len(accounts)} 个公众号，每个筛选TOP {TOP_ARTICLES} 篇AI相关文章...")
    articles, stats = crawl_accounts(accounts)
    
    if not articles:
        logger.warning("今日未找到AI相关文章")
        summary = "今日未找到AI相关文章"
    else:
        # 3. 生成摘要
        logger.info("生成AI趋势摘要...")
        summary = generate_summary(articles, stats)
    
    # 4. 保存摘要
    output_dir = Path(__file__).parent / OUTPUT_DIR
    date_tag = datetime.now().strftime("%Y-%m-%d")
    summary_file = output_dir / f"ai_summary_{date_tag}.md"
    save_summary(summary, summary_file)
    
    # 5. 推送飞书（通过标准输出）
    result = send_to_feishu(summary)
    
    logger.success("AI趋势跟踪任务完成！")
    logger.info(f"文章总数: {len(articles)}")
    logger.info(f"摘要文件: {summary_file}")
    
    return result


if __name__ == "__main__":
    main()