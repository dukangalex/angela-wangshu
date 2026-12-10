# 望舒 Wangshu

**高颜值、轻量级、开箱即用的自托管网站导航与网页收藏面板。**

[English](./README_EN.md)

## 关于本项目

望舒是一个自托管的个人导航页：把常用网站与网页收藏收进一页，分组管理、一键直达，数据完全留在自己的服务器上。

「望舒」出自《楚辞·离骚》「前望舒使先驱兮」——望舒是驾月车引路的月御，与导航页为日常上网引路的性质相合，故取此名。

原生支持 Docker · Linux · OpenWrt 三大平台，配套 Chrome / Edge 浏览器扩展（MV3）。

## ✨ 核心能力

- **网站导航 + 网页收藏双模式**：宫格/卡片双布局、拖拽排序、跨组移动、双击原位改名与编辑、全文检索（标题/网址/描述/备注）。
- **全局网络切换与多链接**：同一站点可挂内网、外网、Tailscale 等多条链接，顶栏一键全站切换并记忆；右键菜单直达任意附加链接、级联移动分组。适合同时维护多条线路的自托管场景。
- **五源图标生态**：站点图标自动探测、在线图标搜索、本地上传/外链、文字图标；选中的在线图标自动落盘本地、离线复用，支持像素级微调。
- **外观与版面定制**：全局圆角、透明度、壁纸与模糊、亮暗遮罩、顶栏文字与时钟样式、画布宽度与间距等参数所见即所得调节。
- **亮暗双主题**：跟随系统 / 亮色 / 暗色三态，亮暗壁纸遮罩独立可调，登录页同步主题与语言；移动端专属打磨。
- **三语界面**：简体中文、繁體中文、English，切换即时生效。
- **备份与迁移**：一键导出包含图标、壁纸、分组与外观的完整 ZIP 备份，导入支持追加/覆盖双模式（服务端事务校验、异常整批回滚）；支持导入浏览器收藏夹 HTML。
- **公开空间与私密隔离**：可按分组标记公开/私密，未登录访客只看公开导航；公开访问默认关闭，由管理员显式开启。
- **素材资产管理**：图标与壁纸集中管理，按使用状态筛选，引用中的素材锁定防误删，未使用素材可一键清理。
- **站内热升级**：Linux / OpenWrt 形态可在「系统设置 → 关于」手动检查并一键原地升级（不自动联网检查，升级包带校验和验证）。

## 🔐 安全说明

- **首登强制改密**：初始管理员账号（`admin` / `admin`）首次登录后必须修改密码，改密前其余接口一律拒绝访问。
- **公开访问默认关闭**：全新安装不对外公开任何分组，需要时在设置中显式开启。
- **在线图标搜索可关**：在线搜索会把关键词经服务器发送给第三方图标服务；介意的话在 `conf/conf.ini` 的 `[base]` 段设置 `icon_online_search=false` 即可完全关闭，本地图标与上传不受影响。
- 密码以 bcrypt 加盐哈希存储；登录与改密带失败限流防爆破；服务端带 SSRF 内网防护、SVG 净化与完备的安全响应头（CSP / COOP / CORP / X-Frame-Options / Permissions-Policy）。
- 无遥测、无统计上报：除你主动触发的在线图标搜索与手动检查更新外，服务不向外发送数据。

## 🚀 部署

默认端口 `3005`，访问地址 `http://[部署设备的IP]:3005`，首次登录 `admin` / `admin` 并按提示修改密码。

| 部署平台 | 适用环境 | 支持架构 | 升级方式 |
| :--- | :--- | :--- | :--- |
| **Docker**（推荐） | NAS / 云服务器 / 群晖 / 飞牛 / 极空间 | `amd64` / `arm64` | 保留 `/data` 卷换新镜像 |
| **Linux 原生** | Ubuntu / Debian / CentOS / Alpine / Armbian / PVE | `amd64` / `arm64` / `armv7` / `386` / `riscv64` | 站内一键热升级 |
| **OpenWrt 路由器** | OpenWrt 21.02–25.x / ImmortalWrt / iStoreOS | `x86_64` / `aarch64` / `armv7` / `i386` / `riscv64` | 站内一键热升级 |

### Docker

```bash
git clone https://github.com/dukangalex/angela-wangshu.git
cd angela-wangshu
docker build -t wangshu .
docker run -d --name wangshu --restart=unless-stopped \
  -p 3005:3005 \
  -v /root/wangshu-data:/data \
  wangshu
```

`/root/wangshu-data` 持久化 `conf`、`database`、`uploads`、`runtime` 全部数据，升级时保留该目录换镜像即可。自定义端口改映射（如 `-p 8080:3005`），或 `--network host` 模式下用 `-e WANGSHU_PORT=8080`。

### Linux 原生

从本仓库 Release 下载对应架构的单二进制（内嵌前端，零依赖），或按下文自行构建：

```bash
./wangshu            # 默认监听 3005
./wangshu -port 8080 -host 127.0.0.1
```

### OpenWrt

从本仓库 Release 下载对应架构的 `.ipk`（OpenWrt 21.02–24.10）或单二进制（25.x），配合 LuCI 界面在「服务 → 望舒」中开关与改端口。闪存友好：默认不打包大体积壁纸种子、日志走内存。

### 配置

监听端口优先级：`-port` 参数 > `WANGSHU_PORT` 环境变量 > `conf/conf.ini`（`http_port`）> 默认 `3005`。

| 参数 | 环境变量 | 说明 | 默认 |
| :--- | :--- | :--- | :--- |
| `-port` | `WANGSHU_PORT` | HTTP 监听端口（1–65535） | `3005` |
| `-host` | `WANGSHU_HOST` | 绑定地址（如 `127.0.0.1`） | 空（全部网卡） |
| `-data-dir` | `WANGSHU_DATA_DIR` | 数据根目录（`conf/`、`database/`、`uploads/`、`runtime/`） | 当前目录 |
| `-web-dir` | `WANGSHU_WEB_DIR` | 外部前端目录（存在时覆盖内嵌前端） | 自动探测 |
| `-log-file` | `WANGSHU_LOG_FILE` | 是否写滚动日志文件 | `true` |

旧版环境变量名（`ANGE_PORT`、`ANGE_HOST`、`ANGE_DATA_DIR`、`ANGE_WEB_DIR`、`ANGE_LOG_FILE` 等）仍可兼容读取，新名优先；新部署请用 `WANGSHU_*`。

其余配置见 `conf/conf.example.ini`（数据库驱动、缓存、可信反代、在线图标搜索开关等）。

## 🧩 浏览器扩展

配套 Chrome / Edge 扩展（Manifest V3，源码在 `browser-extension/`）：打开并登录你的望舒面板即可零配置配对，`Alt+S` 或右键一键收藏当前网页（自动提取图标、实时去重提醒），并可按目录同步浏览器书签。扩展与自建面板直连通信，无中转服务器、无统计。

安装：面板「系统设置 → 浏览器插件」下载扩展包解压，在 `chrome://extensions/` 开启开发者模式后「加载已解压的扩展程序」；或从本仓库 Release 下载 `ext-v*` 扩展包。

## 💻 开发构建

前端（Vue 3 + Vite + TypeScript）：

```bash
pnpm install
pnpm run build-only   # 产物输出到 dist/
```

后端（Go，内嵌前端产物）：

```bash
go build -o wangshu ./main.go
./wangshu -port 3005
```

## ❤️ 致谢

本项目是以下开源项目的二次开发，感谢原作者的工作：

- [Sun-Panel](https://github.com/hslr-s/sun-panel) —— 导航面板的原始实现。
- [AnGe-Panel](https://github.com/liandu2024/AnGe-Panel) —— 在其基础上大幅增强的直接来源。

## 📄 开源协议

[MIT](./LICENSE)
