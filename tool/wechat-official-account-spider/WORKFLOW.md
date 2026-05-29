# 微信公众号每日爬取+总结 Workflow

## 任务目标
每天定时爬取多个公众号的最新文章（带正文），生成信息密集的一句话摘要，推送飞书。

## 执行步骤

### 1. 进入脚本目录
```bash
cd C:\Users\14704\.openclaw\workspace-skills-tester\skills\wechat-official-account-spider\scripts
```

### 2. 执行每日爬取脚本
```bash
python daily_crawler.py
```

脚本会自动完成：
- 读取 accounts.txt 里的公众号列表
- 爬取每个公众号最近1天的文章（带正文）
- 生成一句话摘要（信息密集）
- 推送结果到飞书（王浩宇）

### 3. 输出结果
- 爬取的文章CSV：output/daily/{公众号}_{日期}.csv
- 每日摘要：output/daily/daily_summary_{日期}.md
- 飞书推送：自动发送给王浩宇

## 配置说明
- 公众号列表：accounts.txt（8个公众号）
- 爬取范围：最近1天
- 正文爬取：开启
- 推送目标：王浩宇（ou_ba9114f46b4c6d410e45fcd683d432a9）

## 异常处理
- 登录缓存失效：重新扫码登录（缓存有效期24小时）
- 爬取失败：跳过该公众号，继续其他公众号
- 无新文章：推送"今日无新文章"通知