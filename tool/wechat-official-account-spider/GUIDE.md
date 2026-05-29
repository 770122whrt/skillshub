# 微信公众号爬虫 使用指南

## 🎯 新手快速上手
### 第一步：安装依赖
打开scripts目录，执行：
```bash
pip install -r requirements.txt
```

### 第二步：扫码登录
- 方法1：双击根目录的「快速启动.bat」，选选项1
- 方法2：命令行执行：`python main.py wechat login`
- 用**有公众号管理/运营权限的微信**扫码，登录成功后会自动缓存状态24小时

### 第三步：开始爬取
- 方法1：双击「快速启动.bat」，选选项2/3，按提示输入公众号名称即可
- 方法2：命令行自定义参数：
```bash
# 爬取"机器之心"最近20页文章（含正文）
python main.py wechat single "机器之心" -p 20 -c -o ../output/机器之心_全文.csv

# 仅爬取URL和标题（速度更快）
python main.py wechat single "机器之心" -p 20 -o ../output/机器之心_URL.csv
```

---

## 📦 迁移指南（30秒完成迁移）
### 完整迁移（保留登录状态）：
1. 复制整个`wechat-official-account-spider`目录到目标机器
2. 目标机器执行：`cd scripts && pip install -r requirements.txt`
3. 直接使用，无需重新扫码登录（缓存已保存在config目录）

### 极简迁移（不含登录状态，仅1MB大小）：
只需要复制以下核心文件即可运行：
```
wechat-official-account-spider/
├── config/
│   └── config.example.yml（可选，自定义配置用）
└── scripts/
    ├── main.py
    ├── requirements.txt
    └── spider/（保留整个目录）
```
迁移后重新登录一次即可正常使用。

---

## ❓ 常见问题
### Q1: 登录提示"无法提取token"
A: 说明扫码的微信没有公众号管理/运营权限，请用对应公众号的管理员/运营者账号扫码。

### Q2: 爬取速度慢怎么办？
A: 可以修改`config.yml`中的`request_interval`参数，降低到5-8秒（不建议低于3秒，避免被封）。

### Q3: 输出的CSV打开乱码
A: Excel打开时选择「数据→自文本/CSV」，编码选「UTF-8」即可正常显示。

### Q4: 怎么批量爬取多个公众号？
A: 在scripts目录创建`accounts.txt`，每行写一个公众号名称，执行：
```bash
python main.py wechat batch accounts.txt -p 10 -o ../output/批量爬取结果
```

### Q5: 登录缓存失效了怎么办？
A: 删除`config/wechat_cache.json`，重新扫码登录即可。

---

## ⚡ 性能说明
- 爬取速度：默认每页10-15篇文章，每页耗时约3秒，单篇正文爬取耗时约10秒
- 100篇文章（含正文）：约15分钟完成
- 仅爬取URL：100篇约1分钟完成
