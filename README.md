# dsh-theme-netease-red — DeepSeek Harness 网易云红主题 + Token 实时遥测插件

适配 **DeepSeek Harness `0.2.2-rc.1` 及以上版本**（覆盖未来预发布通道），专为 **Windows 11**（DSH Web 与 DSH Desktop 桌面端）优化。

## 核心特性

1. **网易云音乐标准红双模式主题 + 反重力风格输入框 + 全套音乐视觉元素**
   - **浅色「经典红白」 & 深色「黑胶暗红」**：标准网易云红 `#EC4141` / `#C20C0C` 品牌强调，跟随 DSH 浅/暗模式无缝切换；输入框采用与反重力一致的柔和灰底（`#FAFAFB` / 暗色 `#222228`）与 5px 立体外框渲染，聚焦时切换为柔和云村红光晕。
   - **插件图标 & 工作区黑胶唱片图标**：插件页专属 `icon.svg` 与侧栏折叠工作区统一采用「**竖向半露黑胶唱片 + 带褶皱牛皮纸袋**」，展开工作区切换为「**完整云村红黑胶唱片**」。
   - **音浪律动与播放器细节**：流式生成时在对话框正上方浮现**居中发散的 42 根云村红跳动频谱条**（5px 宽 × 26px 高），底栏黑胶自动加速旋转；发送/停止按钮替换为播放器 **▶ 播放 / ❚❚ 暂停** 键；运行状态「深度求索中」实时替换为「**正在演奏中 ♪**」；侧栏运行中会话带「正在播放」呼吸红条与迷你三柱音阶；流式输出时对话框上方浮现与输入框等宽的 **42 柱跳动音频频谱律动光条**；模型选择菜单文案融入音乐隐喻（**曲目 / 音质 / 启用乐队**）；工具调用卡片带音轨红边脉动、Markdown 引用块带乐评风双音符水印、代码块标题栏带音轨红线与唱片指示灯、新建会话带唱片光晕、模型选择器带 Hi-Res 音质微章、点赞按钮带云村红心弹跳动效。
   - **Windows 11 调优与零冲突设计**：`Segoe UI Variable Text` + `Microsoft YaHei UI` + `Cascadia Mono` 字体栈，全面支持 `prefers-reduced-motion` 系统降级；严禁占用 `body::before` / `[data-row-key]::after` 等伪元素，与壁纸及侧栏增强插件和平共存。

2. **全合一嵌入式底栏实时遥测胶囊**
   - **嵌入输入框下沿 + 单开关一键收纳**：通过「全合一胶囊：开/关」总开关（默认开启），自动隐藏并融合官方 3 枚底栏胶囊（上下文占用环、Token 用量、轮次步数/均速）以及 `dsh-plugin-save-token` 原生宽胶囊；关闭或卸载本插件时自动无损恢复全部原生胶囊。
   - **未点击即显 6 项核心指标**：单条呈现 `上下文% · 本轮速度 · 轮次步数 · 全会话均速 · 当前会话总用量 · 缓存命中率（保留 2 位小数如 99.13%）`（开启 Token Saver 时附带节省量）。
   - **520px 固定等宽实时遥测弹卡（与底栏胶囊严格同宽防抖动）（中英双语）**：悬停或点击固定查看**当前轮次**（独立流式 tok/s | 端到端 tok/s、TTFT | 流式 | 总计、本轮净增、流式实时更新的思考链 % vs 正文/工具 % 双色条、Token Saver 引擎）与官方同款**会话 Token 用量明细**（千分位总数、未缓存输入、缓存读取、输出、播放头上下文进度条与全会话均速）。
   - **按会话严格隔离 & 上下文窗口自动识别**：优先读取 `request/context` 真实 `contextWindow` 再按模型名自动推断；新建会话无用量时显示「等待首次用量」，绝不串显旧会话。

3. **左侧栏独立「律动统计」面板（同 `dsh-context` 入口） & 插件详情页设置**
   - **半年 / 一年统一口径归因**：四指标切换（**加权等效 | 总 Tokens | 净新消耗 | 调用次数**）× 六时间窗（**今日 | 7天 | 30天 | 90天 | 半年 | 一年**），4 张听歌报告风 KPI 卡片（加权律动 / 平均旋律复用率保留 2 位小数 / 创作天数 / 专辑收录范围）、标题旁带 `连续创作 X 天 ♪` 彩蛋徽章、右上角提供 **`?` 术语对照浮卡** 与 **`⚙` 跳转插件设置页** 快捷按钮，支持 **贡献热力网格**（半年 26 周 / 一年 53 周自动切换，可切近 14 日趋势图）与**横向三色堆叠模型条**实时联动筛选及 UTF-8 BOM CSV 导出。
   - **方案 A 级性能优化**：`/netease-red/live` 内置按 `(sessionId, seq)` 命中的 O(1) 增量缓存（流式期间零重扫历史）；`/netease-red/stats` 采用预聚合紧凑切片与 `~/.dsh/cache/ncm-red-fold-v2.json` 持久化磁盘索引（自动跳过超 366 天旧会话并清理崩溃残留 `.tmp` 文件，重启冷启动大幅提速）；`liveStreamMap` 自动按 5 分钟过期回收防内存增长；DOM 扫描器内置纯文本变动过滤与 400ms 节流下限。
   - **安全与自动更新检测**：全部本地 HTTP 路由接入 DSH `connection.requestRejection` 安全围栏，支持可开关的 GitHub Releases SemVer 预发布/正式版更新检测。

## Windows 11 安装与自动更新方法

### 方式一：通过 npm 包名安装（推荐，支持 DSH 原生一键自动更新）
打开 DeepSeek Harness Desktop，进入 **设置 → 插件 → 添加插件**，直接输入 npm 包名安装：

```text
dsh-theme-netease-red
```

或使用 DSH Web CLI 安装：

```powershell
dsh plugin --profile web add dsh-theme-netease-red
dsh web
```

> **为什么推荐 npm 安装**：只有通过 npm 包名安装（插件详情页「代码来源」显示为 `dsh-theme-netease-red@x.y.z`），DSH 插件管理器才支持在「版本」区域点击 **重新检查 → 更新** 一键自动更新到最新版。之前通过 `.tgz` 直链或本地文件安装的老用户，建议先卸载旧版，再输入 `dsh-theme-netease-red` 重装一次即可切入自动更新通道。

### 方式二：GitHub Release 离线包（备用，需手动更新）
如果无法访问 npm，也可粘贴 Release `.tgz` 直链或选择本地 `dsh-theme-netease-red-0.1.19.tgz` 安装：

```text
https://github.com/fsk2142/dsh-theme-netease-red/releases/latest/download/dsh-theme-netease-red.tgz
```

## 停用与卸载

- **临时还原原皮**：在 DSH「设置 → 插件」关闭 `dsh-theme-netease-red` 开关即可恢复官方界面。
- **DSH Desktop 卸载**：在「设置 → 插件」中找到本插件点击卸载。
- **DSH Web 卸载**：运行 `dsh plugin --profile web remove dsh-theme-netease-red`。

## 本地开发与校验

```powershell
npm run build   # 重新生成精简版 lib/index.js 与 lib/client.js
npm test        # 运行全量功能、DST、实时流式、安全围栏与双语渲染自动化校验
```
