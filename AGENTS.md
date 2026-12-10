# AGENTS.md

## 项目是什么

望舒（Wangshu）是自托管的网站导航与网页收藏面板：Go 后端（Gin + Gorm，SQLite 默认、MySQL 可选）+ Vue 3 前端，单二进制内嵌前端产物，配套 Chrome / Edge 浏览器扩展（`browser-extension/`，Manifest V3）。支持 Docker、Linux 原生、OpenWrt 三种部署形态。

本项目是开源项目的二次开发，来源与致谢见 README「致谢」与 NOTICE；许可证 MIT（见 LICENSE），保留原文。

## 构建命令

前端（仓库根目录，pnpm）：

```bash
pnpm install
pnpm run build-only   # 产物输出到 dist/，随仓库提交并被后端内嵌
pnpm run type-check
```

后端（Go 1.22+，module 名 `wangshu`）：

```bash
go build -o wangshu ./main.go
go test ./...
```

浏览器扩展（`browser-extension/`）：

```bash
pnpm install
pnpm type-check
pnpm test
pnpm pack:zip         # 产物 wangshu-extension.zip 同步到 public/ 与 dist/
```

注意：`dist/` 是提交进仓库的前端产物，Docker 与 Release 打包直接用它。改了 `src/` 必须重建 `dist/` 并一并提交；改了扩展源码要重新 `pack:zip`。

## 目录要点

- 后端源码在仓库根：`main.go`、`api/`（接口处理）、`router/`（路由注册）、`initialize/`（启动与运行时参数）、`models/`、`lib/`、`global/`、`structs/`。
- 前端在 `src/`（Vue 3 + Vite + TypeScript + Pinia + Naive UI），`public/` 为静态资源，构建产物 `dist/`。
- 运行时数据：`conf/`、`database/`、`uploads/`、`runtime/`；Docker 映射到 `/data`。`seed/` 是首次启动种子（数据库与预置素材），改动需谨慎。
- 部署：`Dockerfile`、`docker-compose.yml`、`scripts/install-linux.sh`、`scripts/install-openwrt.sh`、`deploy/`（systemd 单元、OpenWrt ipk 与 LuCI）。
- 发版：`.github/workflows/release.yml`（`v*` 标签，多架构二进制 + ipk + SHA256SUMS）、`extension-release.yml`（`ext-v*` 标签）、`docker-publish.yml`（ghcr 镜像）。版本号在 `assets/version`，更新日志写 `UPDATELOG.md`（`## vX.Y` 分节，Release 说明与站内更新提示都读它）。
- 环境变量统一 `WANGSHU_*` 前缀（旧名 `ANGE_*` 兼容读取、新名优先，见 `lib/cmn` 的 `GetenvFirst`）。

## 改动纪律

- 不引入遥测、统计与任何推广/返利链接；应用内与文档都不许有。
- 第三方项目名只出现在 README 致谢、NOTICE 与许可证法定署名中，正文不提。
- 安全默认值不放松：首登强制改密、防爆破限流、SSRF 防护、安全响应头、热升级的域名白名单与校验和、自动升级默认关——改动这些先想清威胁模型。
- 在线图标搜索（igoutu / Iconify）是设计内的外发：设置里明示、可关，不新增其他外发。
- 保持深浅双主题与跟随系统；界面改动兼顾美观与实用，两头都验。
- 不提交密钥、本地数据库、运行日志与用户上传内容。
- 改动尽量小而准，不顺手重排无关代码；行为变更补测试，`go test ./...` 与前端 type-check 全绿再交付。
