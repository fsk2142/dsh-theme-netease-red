# dsh-theme-netease-red — DeepSeek Harness 网易云红主题 + Token 统计插件

适配 **DeepSeek Harness `0.2.2-rc.1` 及以上版本**（已声明兼容 `0.2.2-rc.1` ~ `0.2.3-alpha.3` 及后续版本），专为 **Windows 11**（DSH Web 与 DSH Desktop 桌面端）优化。

## 核心特性

1. **网易云音乐标准红双模式主题**
   - **浅色「经典红白」**：标准网易云红 `#EC4141` / `#C20C0C` 品牌强调、顶部 2px 渐变红条（独立 DOM 节点，不占用 `body::before`，与壁纸插件 100% 共存）、洁净纯白画布、经典浅灰侧栏 + 红竖标激活态。
   - **深色「黑胶暗红」**：黑胶深炭画布 `#19191C` + 网易云红高对比强调色，跟随 DSH 浅/深色外观无缝切换。
   - **Windows 11 专属调优**：`Segoe UI Variable Text` + `Microsoft YaHei UI` + `Cascadia Mono` DirectWrite 清晰字体栈、中文输入法（IME）预编辑防抖加固、`[data-windows-titlebar]` 标题栏轻红边点缀。
   - **多插件防冲突与防崩溃**：宿主与客户端采用 Cordis 子作用域解耦，全链路独立命名空间，卸载或关闭开关即可热还原官方原皮。

2. **内置「反重力船板补丁」风格 Token 统计（高性能版）**
   - **右下角迷你遥测胶囊**：常驻显示**上下文占用 SVG 圆环**（绿/橙/红三色预警）、今日 Token 消耗与缓存命中率；点击展开悬浮详情卡，展示当前活跃会话模型、上下文进度条、今日输入/输出与请求数。
   - **设置页深度看板（「设置 → 网易云红 · Token 统计」）**：
     - 切换时间窗（今日 / 近 7 日 / 近 30 日 / 全部）查看 6 项核心 KPI；
     - **近 14 日堆叠趋势图**（未命中输入 / 缓存命中 / 输出三色堆叠柱状图，支持悬停查看单日明细）；
     - **按模型统计表**、**多时间窗明细表**与**高频会话排行**（自动区分主会话与子代理消耗）；
     - 支持一键切换胶囊显隐、启停统计、调整上下文基准（64K / 128K / 200K / 1M）以及导出 Windows Excel 无乱码 CSV（UTF-8 BOM）与 JSON。
   - **加载速度优化**：宿主历史快照增量缓存 + 6 路并发扫描 + 启动后台预热 + 单飞去重 + ETag/304；客户端 `localStorage` 秒开水合 + 窗口后台自动暂停轮询 + DOM 差分门禁。

## Windows 11 安装方法

### 方式一：DSH Desktop 官方桌面端（推荐）
打开 DeepSeek Harness Desktop，进入 **设置 → 插件**，粘贴 Release 直链即可一键安装：

```text
https://github.com/fsk2142/dsh-theme-netease-red/releases/latest/download/dsh-theme-netease-red.tgz
```

（若尚未触发 Release，也可直接选择本地打包好的 `dsh-theme-netease-red-0.1.0.tgz` 安装。）安装后重启 DSH Desktop 生效。

### 方式二：DSH Web（CLI / 浏览器模式）
直接从 GitHub 仓库安装（仓库已提交预构建 `lib/`，无需编译）：

```powershell
dsh plugin --profile web add github:fsk2142/dsh-theme-netease-red
dsh web
```

或使用本地脚本安装：

```powershell
powershell -ExecutionPolicy Bypass -File .\install-win11.ps1
```

安装完成后重启 `dsh web`，并在浏览器中按 `Ctrl + Shift + R` 强制刷新。

## 停用与卸载

- **临时还原原皮**：在 DSH「设置 → 插件」关闭 `dsh-theme-netease-red` 开关即可恢复官方界面。
- **DSH Desktop 卸载**：在「设置 → 插件」中找到本插件点击卸载。
- **DSH Web 卸载**：运行 `dsh plugin --profile web remove dsh-theme-netease-red`。

## 本地开发与校验

```powershell
npm run build   # 重新生成精简版 lib/index.js 与 lib/client.js
npm test        # 运行防冲突、缓存性能、ETag/304 与客户端加载自动化校验
```
