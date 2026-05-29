# OpenAWS 多层记忆系统 - 落地总结

## 📋 架构概览

采用**多层次、自动同步、自动提炼**的记忆架构：

| 层级 | 文件位置 | 用途 | 更新频率 |
|------|---------|------|---------|
| **短期/实时记忆** | `memory/daily/YYYY-MM-DD.md` | 完整记录当日所有对话 | 对话过程中自动追加 |
| **工作记忆** | `memory/working-buffer.md` | 上下文压缩后保留完整对话，用于会话恢复 | 上下文>60%自动记录 |
| **经验记忆** | `memory/lessons_learned.md` | 踩坑经验、下载镜像、配置技巧 | 发现新经验立即更新 + 每日提炼补充 |
| **项目记忆** | `memory/projects/` | 专项项目结构化笔记 | 手动/自动按项目整理 |
| **长期记忆** | `MEMORY.md` | 精选重要信息：决策记录、项目约定、用户偏好 | **每日 23:00 自动提炼** |

---

## 📁 最终目录结构

```
workspace/
├── MEMORY.md                          ← 长期精选记忆
└── memory/
    ├── daily/                         ← 每日全量记录
    │   ├── 2026-03-16.md
    │   ├── 2026-03-17.md
    │   └── ...
    ├── projects/                     ← 专项项目笔记（空目录待用）
    ├── lessons_learned.md           ← 经验教训库
    └── working-buffer.md            ← 工作缓冲区
```

---

## ⚙️ 核心配置（已适配 128k 上下文）

### 1. memorySearch（混合检索）

```json
{
  "enabled": true,
  "provider": "local",
  "fallback": "none",
  "sources": ["memory", "sessions"],
  "extraPaths": [
    "/Users/edy/.openclaw/workspace/memory",
    "/Users/edy/.openclaw/workspace/MEMORY.md",
    "/Users/edy/.openclaw/workspace/memory/lessons_learned.md",
    "/Users/edy/.openclaw/workspace/memory/projects"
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
}
```

**原理**：60% 向量相似度 + 40% 关键词匹配 → 混合排序 → 返回 top 8  
**向量模型**：`embeddinggemma-300m-qat-Q8_0.gguf` (313MB) → 已下载到 `~/.cache/openclaw/embeddings/`

### 2. contextPruning（上下文修剪）

```json
{
  "mode": "cache-ttl",
  "ttl": "20m",
  "keepLastAssistants": 4,
  "softTrimRatio": 0.6,
  "minPrunableToolChars": 4000
}
```

**原理**：工具输出 20 分钟后标记可修剪 → 上下文紧张时软修剪（保留头尾）→ 仍不够则硬清除

### 3. compaction + memoryFlush（自动持久化）

```json
{
  "mode": "safeguard",
  "reserveTokensFloor": 28000,
  "maxHistoryShare": 0.7,
  "memoryFlush": {
    "enabled": true,
    "softThresholdTokens": 100000,
    "prompt": "将当前对话中的重要内容整理并追加到 memory/daily/ 对应日期的文件中...",
    "systemPrompt": "你是辛巴，正在执行记忆持久化任务..."
  }
}
```

**触发条件**：上下文使用超过 **100k tokens**（128k 的 78%）→ 自动触发  
**预留空间**：始终保留 28k tokens 给新对话

### 4. 每日自动提炼（cron 任务）

```json
"cron": {
  "daily-memory-consolidation": {
    "schedule": "0 23 * * *",
    "enabled": true,
    "agentId": "main",
    "prompt": "请完成每日记忆整理任务：\n1. 读取今天的 daily 记忆文件：memory/daily/$(date +\"%Y-%m-%d\").md\n2. 从中提炼值得长期保存的重要信息：决策记录、经验教训、项目约定\n3. 将提炼后的内容追加到 MEMORY.md 的对应区域\n4. 更新 lessons_learned.md 如果有新的经验教训\n只提炼不可推导的重要信息，跳过可随时重新获取的内容。"
  }
}
```

**触发时间**：每天 **23:00**（GMT+8）自动运行

---

## 🔄 完整工作流程

### 正常对话

```
用户消息 
  ↓
Memory Search（自动检索相关记忆）
  ↓
生成回复
  ↓
立即追加到 memory/daily/YYYY-MM-DD.md
  ↓
上下文使用率 <60% → 继续
上下文使用率 >60% → 启动 Working Buffer
上下文使用率 >78% (100k) → 触发 Memory Flush
```

### Memory Flush

```
上下文达到 100k tokens
  ↓
系统插入 Memory Flush 提示
  ↓
Agent 整理重要信息 → 写入 memory/daily/
  ↓
Session Compact（压缩历史消息）
  ↓
上下文降至 ~80k
  ↓
恢复任务
```

### 每日自动提炼（23:00）

```
读取今日 daily 文件
  ↓
筛选提炼 → 只保留不可推导的重要信息
  ↓
追加到 MEMORY.md
  ↓
更新 lessons_learned.md（如有新经验）
```

---

## 💡 下载经验（记录在 lessons_learned.md）

- Hugging Face 模型国内下载镜像：**`https://hf-mirror.com/`**
- 文件名注意大小写：OpenClaw expects `embeddinggemma-300m-qat-Q8_0.gguf` (Q 大写)

---

## ✅ 已完成状态

| 项 | 状态 |
|------|------|
| 目录结构 | ✅ 创建完成，历史 daily 已移入 |
| memorySearch 配置 | ✅ 完成 |
| contextPruning 配置 | ✅ 完成 |
| compaction + memoryFlush | ✅ 完成，适配 128k |
| 每日自动提炼 cron | ✅ 配置完成 |
| 向量嵌入模型 | ✅ 下载完成（313MB）|
| 网关服务 | ✅ 正常运行 |
