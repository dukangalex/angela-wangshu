# Wangshu

**A polished, lightweight, self-hosted website navigation and bookmarks panel.**

[简体中文](./README.md)

## About

Wangshu is a self-hosted personal start page: keep your everyday sites and saved pages on one page, grouped and one click away, with all data staying on your own server.

The name 望舒 (Wangshu) comes from the classical Chinese poem *Li Sao*: Wangshu is the charioteer who drives the moon and leads the way — a fitting namesake for a page that leads your daily browsing.

Runs natively on Docker, Linux, and OpenWrt, with a companion Chrome / Edge extension (MV3).

## ✨ Highlights

- **Navigation + bookmarks dual mode**: grid/card layouts, drag-and-drop sorting, move across groups, double-click to rename or edit in place, full-text search across title, URL, description, and notes.
- **Global network switching & multi-link items**: one site can carry several links (LAN, WAN, Tailscale, mirrors); switch the whole panel between lines from the top bar, or jump to any extra link from the context menu. Built for self-hosters juggling multiple routes.
- **Five-source icon system**: automatic site-icon detection, online icon search, local upload/external URL, and text icons. Chosen online icons are cached locally for offline reuse, with pixel-level adjustment.
- **Appearance & layout control**: global corner radius, opacity, wallpaper and blur, light/dark masks, top-bar text and clock styling, canvas width and spacing — all adjustable with live preview.
- **Light & dark themes**: follow system / light / dark, independent wallpaper masks per theme, login page follows theme and language, dedicated mobile polish.
- **Trilingual UI**: Simplified Chinese, Traditional Chinese, and English, switching instantly.
- **Backup & migration**: one-click full ZIP backup (icons, wallpapers, groups, appearance); import in append or overwrite mode with server-side transactional validation and rollback; browser bookmark HTML import supported.
- **Public space & private isolation**: mark groups public or private; signed-out visitors see only public navigation. Public access is off by default and enabled explicitly by the admin.
- **Asset management**: icons and wallpapers managed centrally, filterable by usage state; in-use assets are locked against accidental deletion, unused ones can be cleaned in one click.
- **In-panel hot upgrade**: on Linux / OpenWrt, check manually under Settings → About and upgrade in place (no automatic network checks; packages are checksum-verified).

## 🔐 Security notes

- **Forced password change on first sign-in**: the initial admin account (`admin` / `admin`) must set a new password at first login; all other APIs refuse access until then.
- **Public access off by default**: a fresh install exposes nothing to signed-out visitors until the admin enables it.
- **Online icon search can be disabled**: online search sends keywords through this server to third-party icon services. Set `icon_online_search=false` under `[base]` in `conf/conf.ini` to turn it off entirely; local icons and uploads are unaffected.
- Passwords are stored as salted bcrypt hashes; login and password change are rate-limited against brute force; the server ships SSRF protection, SVG sanitization, and a full set of security headers (CSP / COOP / CORP / X-Frame-Options / Permissions-Policy).
- No telemetry, no analytics: apart from online icon searches you trigger and manual update checks, the service sends nothing out.

## 🚀 Deployment

Default port `3005`. Open `http://[your-device-ip]:3005`, sign in with `admin` / `admin`, and set a new password when prompted.

| Platform | Environment | Architectures | Upgrade |
| :--- | :--- | :--- | :--- |
| **Docker** (recommended) | NAS / VPS / Synology / fnOS / ZSpace | `amd64` / `arm64` | Keep the `/data` volume, swap the image |
| **Linux native** | Ubuntu / Debian / CentOS / Alpine / Armbian / PVE | `amd64` / `arm64` / `armv7` / `386` / `riscv64` | In-panel hot upgrade |
| **OpenWrt router** | OpenWrt 21.02–25.x / ImmortalWrt / iStoreOS | `x86_64` / `aarch64` / `armv7` / `i386` / `riscv64` | In-panel hot upgrade |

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

`/root/wangshu-data` persists all data (`conf`, `database`, `uploads`, `runtime`); keep it across image upgrades. For a custom port, change the mapping (e.g. `-p 8080:3005`), or use `-e WANGSHU_PORT=8080` with `--network host`.

### Linux native

Download the single binary for your architecture from this repository's Releases (frontend embedded, zero dependencies), or build it yourself as below:

```bash
./wangshu            # listens on 3005 by default
./wangshu -port 8080 -host 127.0.0.1
```

### OpenWrt

Download the `.ipk` for your architecture from Releases (OpenWrt 21.02–24.10) or the single binary (25.x), and manage it under Services → Wangshu in LuCI. Flash-friendly: no bulky wallpaper seed by default, logs stay in memory.

### Configuration

Port precedence: `-port` flag > `WANGSHU_PORT` environment variable > `conf/conf.ini` (`http_port`) > default `3005`.

| Flag | Environment | Description | Default |
| :--- | :--- | :--- | :--- |
| `-port` | `WANGSHU_PORT` | HTTP listen port (1–65535) | `3005` |
| `-host` | `WANGSHU_HOST` | Bind address (e.g. `127.0.0.1`) | empty (all interfaces) |
| `-data-dir` | `WANGSHU_DATA_DIR` | Data root (`conf/`, `database/`, `uploads/`, `runtime/`) | current directory |
| `-web-dir` | `WANGSHU_WEB_DIR` | External frontend directory (overrides embedded UI) | auto-detect |
| `-log-file` | `WANGSHU_LOG_FILE` | Write rolling log file | `true` |

Legacy environment variable names (`ANGE_PORT`, `ANGE_HOST`, `ANGE_DATA_DIR`, `ANGE_WEB_DIR`, `ANGE_LOG_FILE`, etc.) are still read for compatibility, with the new names taking precedence; use `WANGSHU_*` for new deployments.

See `conf/conf.example.ini` for the rest (database driver, cache, trusted proxies, online icon search switch, etc.).

## 🧩 Browser extension

The companion Chrome / Edge extension (Manifest V3, source in `browser-extension/`) pairs with zero configuration once you open and sign in to your Wangshu panel. Save the current page with `Alt+S` or the context menu (automatic icon extraction, live duplicate detection), and sync browser bookmark folders. The extension talks directly to your panel — no relay server, no analytics.

Install: download the extension package from Settings → Browser Extension in the panel, unzip it, and load it unpacked from `chrome://extensions/` with developer mode on; or grab an `ext-v*` package from this repository's Releases.

## 💻 Development

Frontend (Vue 3 + Vite + TypeScript):

```bash
pnpm install
pnpm run build-only   # outputs to dist/
```

Backend (Go, embeds the frontend bundle):

```bash
go build -o wangshu ./main.go
./wangshu -port 3005
```

## ❤️ Acknowledgements

This project is a derivative work of the following open-source projects. Thanks to their authors:

- [Sun-Panel](https://github.com/hslr-s/sun-panel) — the original navigation panel implementation.
- [AnGe-Panel](https://github.com/liandu2024/AnGe-Panel) — the direct source, greatly enhanced from the above.

## 📄 License

[MIT](./LICENSE)
