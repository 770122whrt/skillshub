# OpenAWS 多层记忆系统 - 新手安装操作手册

> 写给新手同学：每一步都照着做，就能成功搞定 ✅

---

## 📋 前置检查

你需要已经安装好 OpenClaw 才能继续。如果没装，先去 https://openclaw.ai 安装。

---

## 第一步：创建目录结构

打开终端，执行以下命令：

```bash
# 进入工作区
cd ~/.openclaw/workspace

# 创建目录
mkdir -p memory/daily memory/projects

# 创建基础文件
touch memory/lessons_learned.md
touch memory/working-buffer.md
```

---

## 第二步：写入基础文件内容

### 2.1 lessons_learned.md（经验教训库）

```bash
cat > ~/.openclaw/workspace/memory/lessons_learned.md << 'EOF'
# 经验教训库

记录犯错、踩坑、学到的新知识、经验总结。

---
EOF
```

### 2.2 working-buffer.md（工作缓冲区）

```bash
cat > ~/.openclaw/workspace/memory/working-buffer.md << 'EOF'
# Working Buffer 工作缓冲区

上下文压缩后的对话记录，用于会话恢复。

---
EOF
```

---

## 第三步：下载向量嵌入模型

**重要**：国内必须用镜像，否则下载很慢或失败。

```bash
# 创建缓存目录
mkdir -p ~/.cache/openclaw/embeddings
cd ~/.cache/openclaw/embeddings

# 下载模型（使用 hf-mirror 镜像）
curl -L -o embeddinggemma-300m-qat-Q8_0.gguf https://hf-mirror.com/ggml-org/embeddinggemma-300m-qat-q8_0-GGUF/resolve/main/embeddinggemma-300m-qat-Q8_0.gguf
```

⚠️ **注意文件名大小写**：必须是 `Q8_0`（Q大写），不能是 `q8_0`，否则 OpenClaw 找不到。

---

## 第四步：修改 OpenClaw 配置文件

配置文件位置：`~/.openclaw/openclaw.json`

### 需要添加/修改以下几个部分：

#### 4.1 找到 `agents.defaults` 节点，添加以下配置：

```json
{
  "agents": {
    "defaults": {
      // ... 这里已有其他配置，保持不变 ...

      // ↓ 添加下面这一整块
      "memorySearch": {
        "enabled": true,
        "provider": "local",
        "fallback": "none",
        "sources": ["memory", "sessions"],
        "extraPaths": [
          "/Users/你的用户名/.openclaw/workspace/memory",
          "/Users/你的用户名/.openclaw/workspace/MEMORY.md",
          "/Users/你的用户名/.openclaw/workspace/memory/lessons_learned.md",
          "/Users/你的用户名/.openclaw/workspace/memory/projects"
        ],
        "sync": {
          "onSessionStart": true,
          "onSearch": true,
          "watch": true,
          "intervalMinutes": 30
        },
        "query": {
          "maxResults": 8,
          "minScore": 0.25,
          "hybrid": {
            "enabled": true,
            "vectorWeight": 0.6,
            "textWeight": 0.4,
            "candidateMultiplier": 3
          }
        },
        "cache": {
          "maxEntries": 200
        }
      },
      "contextPruning": {
        "mode": "cache-ttl",
        "ttl": "20m",
        "keepLastAssistants": 4,
        "softTrimRatio": 0.6,
        "minPrunableToolChars": 4000
      },
      "compaction": {
        "mode": "safeguard",
        "reserveTokensFloor": 28000,
        "maxHistoryShare": 0.7,
        "memoryFlush": {
          "enabled": true,
          "softThresholdTokens": 100000,
          "prompt": "将当前对话中的重要内容整理并追加到 memory/daily/ 对应日期的文件中，记录：\n1. 用户的指示和决策\n2. 执行的操作及结果\n3. 遇到的问题和解决方案\n4. 新学到的经验教训\n只记录关键信息，保持简洁。",
          "systemPrompt": "你是AI助手，正在执行记忆持久化任务，请整理关键信息写入文件。"
        }
      }

      // ... 这里已有其他配置，保持不变 ...
    }
  }
```

⚠️ **一定要改路径**：把上面的 `/Users/你的用户名/` 改成你自己电脑的用户名路径。

#### 4.2 添加每日自动提炼 cron 任务

找到 `cron` 节点，如果原来为空 `{}`，改成：

```json
  "cron": {
    "daily-memory-consolidation": {
      "schedule": "0 23 * * *",
      "enabled": true,
      "agentId": "main",
      "prompt": "请完成每日记忆整理任务：\n1. 读取今天的 daily 记忆文件：memory/daily/$(date +\"%Y-%m-%d\").md\n2. 从中提炼值得长期保存的重要信息：决策记录、经验教训、项目约定\n3. 将提炼后的内容追加到 MEMORY.md 的对应区域\n4. 更新 lessons_learned.md 如果有新的经验教训\n只提炼不可推导的重要信息，跳过可随时重新获取的内容。"
    }
  },
```

---

## 第五步：移动旧的 daily 文件

如果你原来已经有 daily 文件在 `memory/` 根目录，把它们移到 `daily/` 子目录：

```bash
mv ~/.openclaw/workspace/memory/2026-*.md ~/.openclaw/workspace/memory/daily/
```

---

## 第六步：重启 OpenClaw Gateway 生效

```bash
openclaw gateway restart
```

---

## 第七步：验证是否成功

### 7.1 检查 Gateway 状态

```bash
openclaw status
```

输出里看到 `Gateway ... running` 就是成功了。

### 7.2 触发一次搜索，验证向量模型可用

在对话里让 AI：`帮我搜索一下记忆系统相关内容`

如果不报错，就是成功了。**第一次搜索会加载模型，需要几秒钟**。

---

## 🎯 完成！

现在你已经拥有了完整的多层记忆系统：

| 功能 | 说明 |
|------|------|
| ✅ 自动记忆 | 上下文满了自动刷写到文件 |
| ✅ 混合检索 | 向量+关键词找历史记忆 |
| ✅ 上下文压缩 | 自动维护上下文容量 |
| ✅ 每日提炼 | 每天晚上自动整理长期记忆 |
| ✅ 分层存储 | 短期→长期自动流转 |

---

## ❓ 常见问题

### Q: 向量模型下载失败怎么办？
A: 检查网络，确保使用 `https://hf-mirror.com/` 镜像，确认文件名大小写正确（Q8_0 大写 Q）。

### Q: 配置错了网关起不来怎么办？
A: 运行 `openclaw doctor --fix` 自动修复，对照本文检查配置哪里错了。

### Q: 怎么知道每日提炼会不会运行？
A: 每天 23:00 自动运行，运行完会自动追加到 MEMORY.md，不用你管。

### Q: 我的上下文是 256k，阈值要改吗？
A: 改 `compaction.memoryFlush.softThresholdTokens` 为 `200000`，`reserveTokensFloor` 改为 `56000` 就行。

---

**下载镜像备忘**：`https://hf-mirror.com/` 这个镜像很好用，记住它！
