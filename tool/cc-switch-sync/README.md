# CC Switch Common Config Sync

解决 CC Switch 切换 provider 时丢失 Claude Code 插件配置的问题。

## 问题

CC Switch 切换模型/provider 时会覆盖 `~/.claude/settings.json`，导致以下配置丢失：

- `enabledPlugins` — 已安装的插件
- `hooks` — PreToolUse/PostToolUse hooks
- `extraKnownMarketplaces` — 插件市场源
- `theme`、`includeCoAuthoredBy` 等用户偏好

## 解决方案

自动将 Claude Code 的非 provider 配置同步到 CC Switch 的通用配置片段（SQLite 数据库）。

### 工作原理

```
任何修改 settings.json 的操作
（/plugin install、手动编辑、CC Switch 覆盖等）
    ↓
PostToolUse hook 触发 post-install-sync.sh
    ↓
比较 settings.json mtime 与上次同步时间戳
    ↓
文件有变化 → 调用 sync-cc-switch-common.ps1
    ↓
读取 ~/.claude/settings.json，去掉 env 字段
    ↓
写入 ~/.cc-switch/cc-switch.db 的 common_config_claude
    ↓
更新同步时间戳，避免重复同步
    ↓
CC Switch 切换 provider 时自动注入通用配置
```

**自动检测机制：** hook 在每次 Bash 工具调用后触发，通过比较 `settings.json` 的内容哈希（SHA-256）判断是否有真正变化。哈希值存储在 `~/.claude/scripts/.last-sync-hash`。只在文件内容实际变化时才同步，避免了文件时间戳被无意义更新（如 CC Switch 启动、Claude Code 内部读写）导致的冗余同步。

## 安装

### Windows（推荐）

```powershell
powershell -ExecutionPolicy Bypass -File setup.ps1
```

### macOS / Linux

```bash
bash setup.sh
```

安装后重启 Claude Code 生效。

### 依赖

- `sqlite3` — 数据库操作
  - Windows: `scoop install sqlite`
  - macOS: `brew install sqlite3`
  - Ubuntu: `sudo apt install sqlite3`
- CC Switch 已安装并至少启动过一次

## 使用方式

### 自动同步（推荐）

安装 hook 后，任何修改 `settings.json` 的操作都会自动触发同步：

- `/plugin install` / `/plugin remove` 等斜杠命令
- `npx skills add ...`
- 手动编辑 settings.json
- CC Switch 切换 provider 后的回写

### 手动同步

```powershell
# Windows
powershell -ExecutionPolicy Bypass -File ~/.claude/scripts/sync-cc-switch-common.ps1

# macOS / Linux
bash ~/.claude/scripts/sync-cc-switch-common.sh
```

### 监听模式（实时同步）

监听 settings.json 文件变化，任何修改后自动同步：

```powershell
powershell -ExecutionPolicy Bypass -File ~/.claude/scripts/sync-cc-switch-common.ps1 -Watch
```

适合在批量安装插件时开着，Ctrl+C 停止。

## 文件说明

| 文件 | 用途 |
|------|------|
| `scripts/sync-cc-switch-common.ps1` | 核心同步脚本（Windows PowerShell 版） |
| `scripts/sync-cc-switch-common.sh` | 核心同步脚本（macOS/Linux bash 版） |
| `scripts/post-install-sync.sh` | PostToolUse hook，通过 mtime 比较自动检测 settings.json 变化并触发同步 |
| `setup.ps1` | Windows 安装器 |
| `setup.sh` | macOS/Linux 安装器 |

## 卸载

```powershell
# 删除脚本
Remove-Item ~/.claude/scripts/sync-cc-switch-common.ps1
Remove-Item ~/.claude/scripts/sync-cc-switch-common.sh
Remove-Item ~/.claude/scripts/post-install-sync.sh

# 从 settings.json 移除 PostToolUse hook
# 手动编辑 ~/.claude/settings.json，删除 hooks.PostToolUse 中的 post-install-sync 条目
```

## 常见问题

**Q: 同步后 CC Switch 切换还是丢了配置？**
A: 确认 CC Switch 的「写入通用配置」选项已勾选。在 provider 编辑页面检查。

**Q: hook 没有触发？**
A: 确认已重启 Claude Code。运行 `/reload-plugins` 检查 hook 是否加载。

**Q: 手动改了 settings.json 怎么同步？**
A: 运行手动同步命令，或开启监听模式。
