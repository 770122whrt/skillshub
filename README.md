# SkillsHub

AI agent skill 整合仓库。收集、分类、管理各类 AI agent 的 skill、MCP、plugin 和文档。

## 分类体系

| 分类 | 目录 | 说明 |
|------|------|------|
| **fun** | `fun/` | 整活/好玩型 — 占卜、命理、玄学等 |
| **agent** | `agent/` | 大型智能体框架 — OpenClaw、Hermes 相关 skill 和文档 |
| **tool** | `tool/` | 实用工具 — Codex skill、Claude MCP/plugin、通用脚本 |

## 目录结构

```
skillshub/
├── README.md
│
├── fun/                                  # 整活类
│   ├── bazi/
│   └── qimen-divination/
│
├── agent/                                # 智能体框架类
│   ├── docs/                             # 非 skill 格式的参考文档
│   │   ├── OpenAWS-多层记忆系统-落地总结.md
│   │   └── OpenAWS-多层记忆系统-新手安装操作手册.md
│   └── workspace-organizer/
│
└── tool/                                 # Codex / Claude 工具类
    ├── awesome-ai-research-writing/
    ├── cc-switch-sync/
    ├── documentation-contract-audit/
    ├── fast-architecture-review/
    ├── first-principles/
    ├── metric-driven-iteration/
    ├── paper-review-cross-validation/
    ├── safe-codex-installation/
    ├── skill-vetter/
    ├── socratic-questioning/
    └── wechat-official-account-spider/
```

## Skill 目录

### fun — 整活类

| Skill | 描述 | 格式 |
|-------|------|------|
| [bazi](fun/bazi/) | 四柱八字命理分析，交互式收集出生信息，排出四柱并参照经典典籍分析 | SKILL.md + references |
| [qimen-divination](fun/qimen-divination/) | 奇门遁甲排盘与解盘，输出九宫、九星、八门、八神等完整盘面信息 | SKILL.md + references + scripts |

### agent — 智能体框架类

| Skill | 描述 | 格式 |
|-------|------|------|
| [workspace-organizer](agent/workspace-organizer/) | 审计和整理 OpenClaw 工作区文件（AGENTS.md、MEMORY.md、daily memory） | SKILL.md + references |
| [docs/](agent/docs/) | OpenClaw 多层记忆系统文档（落地总结 + 安装手册） | Markdown 文档 |

### tool — Codex / Claude 工具类

| Skill | 描述 | 格式 |
|-------|------|------|
| [awesome-ai-research-writing](tool/awesome-ai-research-writing/) | 学术论文写作 prompt 工作流 | SKILL.md + agents + references |
| [cc-switch-sync](tool/cc-switch-sync/) | CC Switch 切换 provider 时自动同步 Claude Code 插件配置 | README.md + scripts |
| [documentation-contract-audit](tool/documentation-contract-audit/) | 审计和修复文档与代码之间的契约漂移 | SKILL.md + agents |
| [fast-architecture-review](tool/fast-architecture-review/) | 快速阅读和评审陌生代码库的架构 | SKILL.md + agents |
| [first-principles](tool/first-principles/) | 用第一性原理拆解问题，识别隐含假设、追问底层逻辑 | SKILL.md |
| [metric-driven-iteration](tool/metric-driven-iteration/) | 目标和指标驱动的迭代工作流，结合 TDD 和假设驱动开发 | SKILL.md + agents + references |
| [paper-review-cross-validation](tool/paper-review-cross-validation/) | 学术论文交叉审校工作流 | SKILL.md + agents + references |
| [safe-codex-installation](tool/safe-codex-installation/) | Codex skill/plugin/MCP 安装安全协议 | SKILL.md + agents + references |
| [skill-vetter](tool/skill-vetter/) | AI agent skill 安全审查，检查红旗、权限范围和可疑模式 | SKILL.md |
| [socratic-questioning](tool/socratic-questioning/) | 苏格拉底式结构化追问，澄清概念、识别假设、检验证据、比较视角 | SKILL.md |
| [wechat-official-account-spider](tool/wechat-official-account-spider/) | 微信公众号文章批量爬取，支持搜索、日期筛选、CSV 导出 | SKILL.md + scripts + config |

## 标准 Skill 结构

每个 skill 以独立文件夹存在，目录名使用 **lowercase-kebab-case**。

```
<skill-name>/
├── SKILL.md              # [必需] skill 定义，YAML frontmatter + 正文
├── references/           # [可选] 参考文档、数据表、模板
├── scripts/              # [可选] 可执行脚本（shell、Python、JS 等）
└── agents/               # [可选] 平台特定配置（如 openai.yaml）
```

### SKILL.md frontmatter 规范

```yaml
---
name: skill-name              # 必需，与目录名一致
description: 一句话描述        # 必需，用于发现和注册
version: 1.0.0                # 可选
---
```

### 已知例外

- **cc-switch-sync** — 使用 README.md 而非 SKILL.md，因为它是 shell 脚本工具而非 prompt skill
- **agent/docs/** — 存放非 skill 格式的参考文档（Markdown）

## 命名规范

| 项目 | 规范 | 示例 |
|------|------|------|
| 目录名 | lowercase-kebab-case | `skill-vetter`, `first-principles` |
| SKILL.md | 固定文件名，全大写 | `SKILL.md` |
| frontmatter name | 与目录名一致 | `name: skill-vetter` |
| 参考文档 | kebab-case .md | `wuxing-tables.md`, `review-rubric.md` |
| 脚本 | kebab-case + 扩展名 | `qimen.js`, `setup.sh` |

## 添加新 Skill

1. 确定分类：`fun`（整活）/ `agent`（智能体）/ `tool`（工具）
2. 在对应分类目录下创建 lowercase-kebab-case 文件夹
3. 编写 `SKILL.md`（至少包含 `name` 和 `description` frontmatter）
4. 按需添加 `references/`、`scripts/`、`agents/` 目录
5. 更新本 README 的 Skill 目录表
