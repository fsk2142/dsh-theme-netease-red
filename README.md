# dsh-theme-netease-red — DeepSeek Harness 网易云红主题 + Token 实时遥测插件

适配 **DeepSeek Harness `0.2.2-rc.1` 及以上版本**（覆盖未来预发布通道），专为 **Windows 11**（DSH Web 与 DSH Desktop 桌面端）优化。

## 核心特性

1. **网易云音乐标准红双模式主题与音乐视觉元素**
   - **浅色「经典红白」**：标准网易云红 `#EC4141` / `#C20C0C` 品牌强调、顶部 2px 霓虹微光红条（独立 DOM 节点，不占用 `body::before`）、洁净纯白画布、经典浅灰侧栏 + 左侧 `inset` 红竖标激活态。
   - **深色「黑胶暗红」**：黑胶深炭画布 `#19191C` + 网易云红高对比强调色，跟随 DSH 浅/深色外观无缝切换。
   - **网易云音乐专属图标与轻动效**：旋转黑胶唱片图标（底栏胶囊、实时遥测卡与看板标题）、动态跳动音律柱、网易云红耳机图标与播放器进度圆点（Playhead），全面遵循 `prefers-reduced-motion` 系统偏好。
   - **Windows 11 调优与零冲突设计**：`Segoe UI Variable Text` + `Microsoft YaHei UI` + `Cascadia Mono` DirectWrite 清晰字体栈、中文输入法（IME）预编辑防抖加固；严禁占用 `body::before` / `[data-row-key]::after` 等伪元素，与壁纸及侧栏增强插件和平共存。

2. **输入框底栏内联实时遥测胶囊（1:1 船板风格）**
   - **官方 `conversation.composer.dock` 原生内联挂载**：与 DSH 底部状态栏同行并排，不遮挡系统输入法与弹窗。
   - **流式实时遥测弹出卡（中英双语）**：悬停或点击固定即可查看当前会话的实时指标——**当前轮次（第 N 轮 · 总 M 步 · 共耗时）**、**生成速度（独立流式 tok/s | 端到端 tok/s）**、**响应耗时（TTFT | 流式 | 总计）**、**本轮净增 + 缓存率**、**输出比例（思考链 % vs 正文/工具 % 双色条）**、**会话总计（轮数/调用数）**，以及**播放器风格上下文进度条 + 全轮次平均缓存**。
   - **上下文窗口自动识别**：优先读取 DSH 日志 `request/context` 事件中的真实 `contextWindow` 字段，再按模型名自动推断（无需手工设置上下文基准）。
   - **按会话严格隔离**：新建会话尚未产生用量时显示「等待首次用量」，绝不串显旧会话数据；生成中通过轻量 `/netease-red/live` 端点高频刷新。

3. **设置页「Token 消耗分析」深度看板 & Token Saver 无侵入收纳**
   - **半年 / 一年统一口径归因**：四指标切换（**加权等效 | 总 Tokens | 净新消耗 | 调用次数**）× 六时间窗（**今日 | 7天 | 30天 | 90天 | 半年 | 一年**），4 张核心 KPI 卡片，支持点击 **贡献热力网格**（半年 26 周 / 一年 53 周自动切换，并可切换近 14 日趋势图）与**横向三色堆叠模型条**实时联动筛选，并支持导出 UTF-8 BOM CSV。
   - **一键收纳 `dsh-plugin-save-token` 原生宽胶囊**：提供可热切换的「收纳 Token Saver：开/关」开关（默认开启），精准隐藏其底栏 `.st-strip` 并将节省 Token 与压缩次数融合展示在本插件胶囊与弹出卡中；若隐藏本插件胶囊或卸载本插件，原胶囊自动无损恢复。
   - **安全与自动更新检测**：全部本地 HTTP 路由接入 DSH `connection.requestRejection` 安全围栏，支持可开关的 GitHub Releases SemVer 预发布/正式版更新检测。

## Windows 11 安装方法

### 方式一：DSH Desktop 官方桌面端（推荐）
打开 DeepSeek Harness Desktop，进入 **设置 → 插件**，粘贴 Release 直链即可一键安装：

```text
https://github.com/fsk2142/dsh-theme-netease-red/releases/latest/download/dsh-theme-netease-red.tgz
```

也可直接选择本地打包好的 `dsh-theme-netease-red-0.1.10.tgz` 安装，重启 DSH Desktop 生效。

### 方式二：DSH Web（CLI / 浏览器模式）
```powershell
dsh plugin --profile web add github:fsk2142/dsh-theme-netease-red
dsh web
```

或使用本地脚本安装：

```powershell
powershell -ExecutionPolicy Bypass -File .\install-win11.ps1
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
