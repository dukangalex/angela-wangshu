var Fe = Object.defineProperty;
var Ge = (e, n, t) => n in e ? Fe(e, n, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[n] = t;
var D = (e, n, t) => Ge(e, typeof n != "symbol" ? n + "" : n, t);
const q = {
  "zh-CN": {
    brand: "Wangshu",
    brandSlogan: "颜值+体验，双天花板书签",
    themeLabel: "主题",
    themeSystem: "跟随系统",
    themeLight: "浅色模式",
    themeDark: "深色模式",
    langLabel: "语言",
    langSystem: "跟随系统",
    settingsLabel: "连接设置",
    openPanel: "打开 Wangshu 面板",
    disconnect: "断开当前连接",
    connectedAs: "已连接 · {user}",
    roleAdmin: "管理",
    roleRegular: "普通",
    // 连接设置与插件更新
    settingsTitle: "连接设置",
    extensionVersionLabel: "插件版本",
    reloadExtensionTip: "重载插件（覆盖新版文件后点击即可生效）",
    pendingReloadBanner: "检测到新版本 {version}",
    reloadNowBtn: "立即刷新",
    reloadNowTip: "立即重载使新版本生效；关闭弹窗后也会自动静默刷新",
    checkUpdateBtn: "检查更新",
    checkingUpdateBtn: "检查中...",
    alreadyLatestBtn: "已是最新",
    checkUpdateFailedBtn: "检查失败",
    updateAvailablePrefix: "有新版",
    downloadUpdateBtn: "下载",
    settingsHasUpdateTip: "连接设置 · 有新版 {version}",
    currentConnection: "当前连接",
    setBrowserPrefix: "设置为 {browser}",
    setBrowserHomeTip: "复制当前面板地址并打开 {browser} {target}设置",
    copiedAndOpeningSettings: "已复制当前面板地址，请在打开的设置页粘贴",
    notConnectedStatus: "尚未连接任何 Wangshu 站点",
    disconnectShort: "断开",
    openShort: "打开",
    newTabOpenLabel: "新建页签打开",
    resetDefaultBtn: "恢复默认",
    resetDefaultNewTabTip: "带入当前面板地址",
    errInvalidNewTabUrl: "请输入有效的网址（以 http:// 或 https:// 开头）",
    detectedPanelsTitle: "已打开的面板",
    detectRefresh: "重新检测",
    detectingPanels: "正在检测已打开的标签页...",
    noDetectedPanels: "未检测到已登录的 Wangshu 标签页",
    switchToPanel: "切换连接",
    currentBadge: "当前",
    manualPanelUrlLabel: "手动配置站点 / Wangshu地址：",
    panelUrlPlaceholder: "https://panel.example.com",
    accountLabel: "账号",
    accountPlaceholder: "输入登录账号",
    passwordLabel: "密码",
    passwordPlaceholder: "输入登录密码",
    captchaLabel: "验证码",
    captchaPlaceholder: "输入图中验证码",
    captchaRefreshTip: "点击刷新验证码",
    connectSaveBtn: "连接并保存",
    connectingBtn: "正在连接...",
    errInvalidPanelUrl: "请输入有效的面板地址（以 http:// 或 https:// 开头）",
    errCredentialsRequired: "请输入账号和密码",
    errCaptchaRequired: "该站点已开启登录验证，请输入图中验证码",
    errCaptchaFailed: "验证码错误，请重新输入",
    errLoginFailed: "账号或密码错误，请检查后重试",
    // 快捷添加
    currentPage: "当前网页",
    syncBookmarksLink: "同步收藏夹",
    unsupportedPage: "当前页面不支持快捷添加",
    switchToFullUrl: "点击切换为完整地址",
    switchToRootUrl: "点击精简为站点根地址",
    addTo: "添加到",
    websiteNav: "网站导航",
    webpageFav: "网页收藏",
    iconLabel: "图标",
    iconHint: "默认取网站图标，可在面板修改",
    iconSkippedHint: "检测到重复，未提取图标",
    titleLabel: "标题",
    titlePlaceholder: "输入名称",
    titleSkippedPlaceholder: "当前地址已存在，无需重复添加",
    extractTitle: "提取标题",
    extractPrefix: "域名前缀",
    extractDomain: "域名",
    fetchingTitle: "提取中...",
    groupLabel: "分组",
    noGroups: "暂无分组",
    addToWebsiteBtn: "添加到「网站导航」",
    addToWebpageBtn: "添加到「网页收藏」",
    submitting: "正在保存...",
    duplicateInGroup: "已在「{group}」中重复（{title}）",
    duplicateInTypeGroup: "已在「{type} · {group}」中重复（{title}）",
    savedSuccess: "已添加到「{group}」",
    titleRequired: "请输入标题",
    groupRequired: "请选择分组",
    // 同步收藏夹
    syncTitle: "同步收藏夹",
    refreshBookmarks: "重新读取书签",
    sourceBookmarksBar: "书签栏",
    sourceOther: "其他书签",
    sourceMobile: "移动设备",
    rootLooseBookmarksBar: "书签栏（根目录）",
    rootLooseOther: "其他书签（根目录）",
    rootLooseMobile: "移动设备（根目录）",
    rootLooseSubtitle: "未分类散落书签",
    syncTargetLabel: "同步到：",
    dedupByUrl: "按链接去重",
    dedupByDomain: "按域名去重",
    selectBookmarkGroupChrome: "选择需要同步的 Chrome 书签组：",
    selectBookmarkGroupEdge: "选择需要同步的 Edge 书签组：",
    selectBookmarkGroupNamed: "选择需要同步的 {browser} 书签组：",
    selectBookmarkGroupGeneric: "选择需要同步的浏览器书签组：",
    selectAllShort: "全选",
    invertSelectShort: "反选",
    clearSelectShort: "取消",
    expandSubfolders: "展开全部子目录",
    collapseSubfolders: "收起全部子目录",
    noSubfolders: "当前书签组暂无子目录",
    selectedCount: "已选 {count} 项",
    selectedWithDup: "已选 {count} 项 · {dup} 重复",
    folderCountOnly: "{count} 项",
    folderCountMerged: "{count} 项 · 合并 {sub} 子目录",
    folderAllDuplicate: "全部已存在",
    itemDuplicateBadge: "已存在",
    emptySource: "该来源下暂无可同步的书签",
    syncBtnWebsite: "同步到「网站导航」",
    syncBtnWebpage: "同步到「网页收藏」",
    syncBtnEmpty: "请选择要同步的记录",
    syncingIcons: "正在提取站点图标并同步...",
    syncDoneTitle: "同步完成",
    syncDoneDetail: "新增 {items} 项（涉及 {groups} 个分组），自动跳过 {skipped} 项重复",
    backToQuickAdd: "返回快捷添加",
    // 等待自动连接
    awaitTitle: "尚未连接 Wangshu",
    awaitDesc: "在浏览器中打开并登录你的 Wangshu 面板，插件将自动检测并完成连接，无需手动配置。",
    awaitStep1: "打开并登录你的 Wangshu 网页",
    awaitStep2: "保持页面开启片刻，插件自动完成配对",
    openLastPanel: "打开上次连接的面板",
    waitingDetect: "正在等待检测 Wangshu 页面...",
    recheckNow: "重新检测",
    // 右键菜单与报错
    ctxRoot: "添加到 Wangshu",
    ctxWebsite: "添加到「网站导航」",
    ctxWebpage: "添加到「网页收藏」",
    errSessionExpired: "面板登录状态已失效，请打开面板重新登录",
    errNetwork: "无法连接到 Wangshu，请确认服务可访问",
    errUnknown: "操作失败，请稍后重试"
  },
  "zh-TW": {
    brand: "Wangshu",
    brandSlogan: "顏值+體驗，雙天花板書籤",
    themeLabel: "主題",
    themeSystem: "跟隨系統",
    themeLight: "淺色模式",
    themeDark: "深色模式",
    langLabel: "語言",
    langSystem: "跟隨系統",
    settingsLabel: "連線設定",
    openPanel: "開啟 Wangshu 面板",
    disconnect: "中斷目前連線",
    connectedAs: "已連線 · {user}",
    roleAdmin: "管理員",
    roleRegular: "一般",
    settingsTitle: "連線設定",
    extensionVersionLabel: "擴充版本",
    reloadExtensionTip: "重新載入擴充功能（覆蓋新版檔案後點擊即可生效）",
    pendingReloadBanner: "偵測到新版本 {version}",
    reloadNowBtn: "立即重新整理",
    reloadNowTip: "立即重新載入使新版本生效；關閉彈窗後也會自動靜默重新整理",
    checkUpdateBtn: "檢查更新",
    checkingUpdateBtn: "檢查中...",
    alreadyLatestBtn: "已是最新",
    checkUpdateFailedBtn: "檢查失敗",
    updateAvailablePrefix: "有新版",
    downloadUpdateBtn: "下載",
    settingsHasUpdateTip: "連線設定 · 有新版 {version}",
    currentConnection: "目前連線",
    setBrowserPrefix: "設為 {browser}",
    setBrowserHomeTip: "複製目前面板網址並開啟 {browser} {target}設定",
    copiedAndOpeningSettings: "已複製目前面板網址，請在開啟的設定頁貼上",
    notConnectedStatus: "尚未連線任何 Wangshu 站台",
    disconnectShort: "中斷",
    openShort: "開啟",
    newTabOpenLabel: "新分頁開啟",
    resetDefaultBtn: "恢復預設",
    resetDefaultNewTabTip: "帶入目前面板網址",
    errInvalidNewTabUrl: "請輸入有效的網址（以 http:// 或 https:// 開頭）",
    detectedPanelsTitle: "已開啟的面板",
    detectRefresh: "重新偵測",
    detectingPanels: "正在偵測已開啟的分頁...",
    noDetectedPanels: "未偵測到已登入的 Wangshu 分頁",
    switchToPanel: "切換連線",
    currentBadge: "目前",
    manualPanelUrlLabel: "手動設定站台 / Wangshu網址：",
    panelUrlPlaceholder: "https://panel.example.com",
    accountLabel: "帳號",
    accountPlaceholder: "輸入登入帳號",
    passwordLabel: "密碼",
    passwordPlaceholder: "輸入登入密碼",
    captchaLabel: "驗證碼",
    captchaPlaceholder: "輸入圖中驗證碼",
    captchaRefreshTip: "點擊重新整理驗證碼",
    connectSaveBtn: "連線並儲存",
    connectingBtn: "正在連線...",
    errInvalidPanelUrl: "請輸入有效的面板網址（以 http:// 或 https:// 開頭）",
    errCredentialsRequired: "請輸入帳號和密碼",
    errCaptchaRequired: "該站台已開啟登入驗證，請輸入圖中驗證碼",
    errCaptchaFailed: "驗證碼錯誤，請重新輸入",
    errLoginFailed: "帳號或密碼錯誤，請檢查後重試",
    currentPage: "目前網頁",
    syncBookmarksLink: "同步書籤",
    unsupportedPage: "目前頁面不支援快捷新增",
    switchToFullUrl: "點擊切換為完整網址",
    switchToRootUrl: "點擊精簡為網站根網址",
    addTo: "新增至",
    websiteNav: "網站導覽",
    webpageFav: "網頁收藏",
    iconLabel: "圖示",
    iconHint: "預設取網站圖示，可在面板修改",
    iconSkippedHint: "偵測到重複，未擷取圖示",
    titleLabel: "標題",
    titlePlaceholder: "輸入名稱",
    titleSkippedPlaceholder: "目前網址已存在，無需重複新增",
    extractTitle: "擷取標題",
    extractPrefix: "網域前綴",
    extractDomain: "網域",
    fetchingTitle: "擷取中...",
    groupLabel: "分組",
    noGroups: "尚無分組",
    addToWebsiteBtn: "新增至「網站導覽」",
    addToWebpageBtn: "新增至「網頁收藏」",
    submitting: "正在儲存...",
    duplicateInGroup: "已在「{group}」中重複（{title}）",
    duplicateInTypeGroup: "已在「{type} · {group}」中重複（{title}）",
    savedSuccess: "已新增至「{group}」",
    titleRequired: "請輸入標題",
    groupRequired: "請選擇分組",
    syncTitle: "同步書籤",
    refreshBookmarks: "重新讀取書籤",
    sourceBookmarksBar: "書籤列",
    sourceOther: "其他書籤",
    sourceMobile: "行動裝置",
    rootLooseBookmarksBar: "書籤列（根目錄）",
    rootLooseOther: "其他書籤（根目錄）",
    rootLooseMobile: "行動裝置（根目錄）",
    rootLooseSubtitle: "未分類散落書籤",
    syncTargetLabel: "同步至：",
    dedupByUrl: "按連結去重",
    dedupByDomain: "按網域去重",
    selectBookmarkGroupChrome: "選擇需要同步的 Chrome 書籤組：",
    selectBookmarkGroupEdge: "選擇需要同步的 Edge 書籤組：",
    selectBookmarkGroupNamed: "選擇需要同步的 {browser} 書籤組：",
    selectBookmarkGroupGeneric: "選擇需要同步的瀏覽器書籤組：",
    selectAllShort: "全選",
    invertSelectShort: "反選",
    clearSelectShort: "取消",
    expandSubfolders: "展開全部子目錄",
    collapseSubfolders: "收合全部子目錄",
    noSubfolders: "目前書籤組尚無子目錄",
    selectedCount: "已選 {count} 項",
    selectedWithDup: "已選 {count} 項 · {dup} 重複",
    folderCountOnly: "{count} 項",
    folderCountMerged: "{count} 項 · 合併 {sub} 子目錄",
    folderAllDuplicate: "全部已存在",
    itemDuplicateBadge: "已存在",
    emptySource: "此來源下尚無可同步的書籤",
    syncBtnWebsite: "同步至「網站導覽」",
    syncBtnWebpage: "同步至「網頁收藏」",
    syncBtnEmpty: "請選擇要同步的記錄",
    syncingIcons: "正在擷取網站圖示並同步...",
    syncDoneTitle: "同步完成",
    syncDoneDetail: "新增 {items} 項（涉及 {groups} 個分組），自動略過 {skipped} 項重複",
    backToQuickAdd: "返回快捷新增",
    awaitTitle: "尚未連線 Wangshu",
    awaitDesc: "在瀏覽器中開啟並登入你的 Wangshu 面板，擴充功能將自動偵測並完成連線，無需手動設定。",
    awaitStep1: "開啟並登入你的 Wangshu 網頁",
    awaitStep2: "保持頁面開啟片刻，擴充功能自動完成配對",
    openLastPanel: "開啟上次連線的面板",
    waitingDetect: "正在等待偵測 Wangshu 頁面...",
    recheckNow: "重新偵測",
    ctxRoot: "新增至 Wangshu",
    ctxWebsite: "新增至「網站導覽」",
    ctxWebpage: "新增至「網頁收藏」",
    errSessionExpired: "面板登入狀態已失效，請開啟面板重新登入",
    errNetwork: "無法連線至 Wangshu，請確認服務可存取",
    errUnknown: "操作失敗，請稍後重試"
  },
  "en-US": {
    brand: "Wangshu",
    brandSlogan: "Design & UX Perfected",
    themeLabel: "Theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    langLabel: "Language",
    langSystem: "System",
    settingsLabel: "Settings",
    openPanel: "Open Wangshu",
    disconnect: "Disconnect",
    connectedAs: "Connected · {user}",
    roleAdmin: "Admin",
    roleRegular: "Regular",
    settingsTitle: "Settings",
    extensionVersionLabel: "Version",
    reloadExtensionTip: "Reload extension (click after replacing with new files)",
    pendingReloadBanner: "New version {version} ready",
    reloadNowBtn: "Reload",
    reloadNowTip: "Reload now to apply the new version, or close popup to auto-reload silently",
    checkUpdateBtn: "Check Update",
    checkingUpdateBtn: "Checking...",
    alreadyLatestBtn: "Up to date",
    checkUpdateFailedBtn: "Check failed",
    updateAvailablePrefix: "New version",
    downloadUpdateBtn: "Download",
    settingsHasUpdateTip: "Settings · New {version}",
    currentConnection: "Current Connection",
    setBrowserPrefix: "Set {browser}",
    setBrowserHomeTip: "Copy panel URL and open {browser} {target} settings",
    copiedAndOpeningSettings: "Panel URL copied — paste it in the opened settings page",
    notConnectedStatus: "Not connected to any Wangshu site",
    disconnectShort: "Disconnect",
    openShort: "Open",
    newTabOpenLabel: "Open on New Tab",
    resetDefaultBtn: "Reset",
    resetDefaultNewTabTip: "Fill current panel URL",
    errInvalidNewTabUrl: "Please enter a valid http:// or https:// URL",
    detectedPanelsTitle: "Open Panel Tabs",
    detectRefresh: "Scan",
    detectingPanels: "Scanning open browser tabs...",
    noDetectedPanels: "No signed-in Wangshu tabs detected",
    switchToPanel: "Connect",
    currentBadge: "Active",
    manualPanelUrlLabel: "Manual Setup / Wangshu URL:",
    panelUrlPlaceholder: "https://panel.example.com",
    accountLabel: "Username",
    accountPlaceholder: "Enter username",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter password",
    captchaLabel: "Verification Code",
    captchaPlaceholder: "Enter characters shown",
    captchaRefreshTip: "Click to refresh captcha",
    connectSaveBtn: "Connect & Save",
    connectingBtn: "Connecting...",
    errInvalidPanelUrl: "Please enter a valid http:// or https:// panel URL",
    errCredentialsRequired: "Please enter username and password",
    errCaptchaRequired: "Please enter the verification code shown",
    errCaptchaFailed: "Incorrect verification code, please try again",
    errLoginFailed: "Invalid username or password",
    currentPage: "Current Page",
    syncBookmarksLink: "Sync Bookmarks",
    unsupportedPage: "This internal browser page cannot be saved",
    switchToFullUrl: "Click to use full URL",
    switchToRootUrl: "Click to simplify to root URL",
    addTo: "Add To",
    websiteNav: "Website Nav",
    webpageFav: "Webpages",
    iconLabel: "Icon",
    iconHint: "Uses site icon by default, editable in panel",
    iconSkippedHint: "Duplicate detected, icon not fetched",
    titleLabel: "Title",
    titlePlaceholder: "Enter title",
    titleSkippedPlaceholder: "URL already exists in panel",
    extractTitle: "Title",
    extractPrefix: "Prefix",
    extractDomain: "Domain",
    fetchingTitle: "Loading...",
    groupLabel: "Group",
    noGroups: "No groups yet",
    addToWebsiteBtn: "Add to Website Nav",
    addToWebpageBtn: "Add to Webpages",
    submitting: "Saving...",
    duplicateInGroup: 'Duplicate in "{group}" ({title})',
    duplicateInTypeGroup: 'Duplicate in "{type} · {group}" ({title})',
    savedSuccess: 'Saved to "{group}"',
    titleRequired: "Please enter a title",
    groupRequired: "Please select a group",
    syncTitle: "Sync Bookmarks",
    refreshBookmarks: "Rescan bookmarks",
    sourceBookmarksBar: "Bookmarks Bar",
    sourceOther: "Other",
    sourceMobile: "Mobile",
    rootLooseBookmarksBar: "Bookmarks Bar (Root)",
    rootLooseOther: "Other Bookmarks (Root)",
    rootLooseMobile: "Mobile Bookmarks (Root)",
    rootLooseSubtitle: "Uncategorized root bookmarks",
    syncTargetLabel: "Sync to:",
    dedupByUrl: "By URL",
    dedupByDomain: "By Domain",
    selectBookmarkGroupChrome: "Select Chrome bookmarks to sync:",
    selectBookmarkGroupEdge: "Select Edge bookmarks to sync:",
    selectBookmarkGroupNamed: "Select {browser} bookmarks to sync:",
    selectBookmarkGroupGeneric: "Select browser bookmarks to sync:",
    selectAllShort: "All",
    invertSelectShort: "Invert",
    clearSelectShort: "Clear",
    expandSubfolders: "Expand all subfolders",
    collapseSubfolders: "Collapse all subfolders",
    noSubfolders: "No subfolders in this bookmark group",
    selectedCount: "{count} selected",
    selectedWithDup: "{count} selected · {dup} existing",
    folderCountOnly: "{count} items",
    folderCountMerged: "{count} items · {sub} subfolders",
    folderAllDuplicate: "All exist",
    itemDuplicateBadge: "Exists",
    emptySource: "No bookmarks found under this source",
    syncBtnWebsite: "Sync to Website Nav",
    syncBtnWebpage: "Sync to Webpages",
    syncBtnEmpty: "Select bookmarks to sync",
    syncingIcons: "Fetching site icons & syncing...",
    syncDoneTitle: "Sync Complete",
    syncDoneDetail: "Added {items} items across {groups} groups, skipped {skipped} duplicates",
    backToQuickAdd: "Back to Quick Add",
    awaitTitle: "Not Connected to Wangshu",
    awaitDesc: "Open and sign in to your Wangshu in this browser. The extension connects automatically with zero manual setup.",
    awaitStep1: "Open and sign in to your Wangshu web page",
    awaitStep2: "Keep the tab open briefly for automatic pairing",
    openLastPanel: "Open Last Connected Panel",
    waitingDetect: "Waiting to detect Wangshu tab...",
    recheckNow: "Scan Now",
    ctxRoot: "Add to Wangshu",
    ctxWebsite: "Add to Website Nav",
    ctxWebpage: "Add to Webpages",
    errSessionExpired: "Panel session expired, please sign in again in Wangshu",
    errNetwork: "Cannot reach Wangshu, please check server connectivity",
    errUnknown: "Operation failed, please try again"
  }
};
function T(e, n = typeof navigator < "u" ? navigator.language : "zh-CN") {
  if (e !== "system")
    return e;
  const t = (n || "zh-CN").toLowerCase();
  return t.startsWith("zh-tw") || t.startsWith("zh-hk") || t.startsWith("zh-hant") ? "zh-TW" : t.startsWith("zh") ? "zh-CN" : "en-US";
}
function X(e, n, t) {
  return (q[e] || q["zh-CN"])[n] || q["zh-CN"][n] || n;
}
const G = "wangshu_session", F = "wangshu_last_origin", J = "wangshu_preferences", $ = "wangshu_groups_cache", z = "wangshu_update_cache", N = "wangshu_auto_reloaded_version", $e = {
  theme: "system",
  lang: "system",
  globalRadiusEnabled: !0,
  globalRadiusPx: 16,
  extensionSlogan: "",
  lastTargetType: "website",
  lastWebsiteGroupId: null,
  lastWebpageGroupId: null,
  lastBookmarkSource: "bookmarks-bar",
  newTabEnabled: !1,
  newTabUrl: ""
};
async function b() {
  const n = (await chrome.storage.local.get(G))[G];
  return !n || !n.origin || !n.token ? null : n;
}
async function H(e) {
  await chrome.storage.local.set({
    [G]: e,
    [F]: e.origin
  });
}
async function P() {
  await chrome.storage.local.remove([G, $]);
}
async function E() {
  const e = await chrome.storage.local.get(F);
  return typeof e[F] == "string" ? e[F] : "";
}
async function m() {
  const e = await chrome.storage.local.get(J);
  return {
    ...$e,
    ...e[J]
  };
}
async function C(e) {
  const n = {
    ...await m(),
    ...e
  };
  return await chrome.storage.local.set({ [J]: n }), n;
}
async function ue(e) {
  const t = (await chrome.storage.local.get($))[$];
  return !t || t.origin !== e ? null : t;
}
async function ze(e) {
  await chrome.storage.local.set({ [$]: e });
}
async function He() {
  const n = (await chrome.storage.local.get(z))[z];
  return !n || !n.currentVersion || !n.latestVersion ? null : n;
}
async function Ve(e) {
  await chrome.storage.local.set({ [z]: e });
}
async function je() {
  await chrome.storage.local.remove(z);
}
async function Ke() {
  const e = await chrome.storage.local.get(N);
  return typeof e[N] == "string" ? e[N] : "";
}
async function qe(e) {
  await chrome.storage.local.set({ [N]: e });
}
async function Xe() {
  await chrome.storage.local.remove(N);
}
const Ye = /* @__PURE__ */ new Set([
  "com.cn",
  "net.cn",
  "org.cn",
  "gov.cn",
  "edu.cn",
  "ac.cn",
  "co.uk",
  "org.uk",
  "ac.uk",
  "gov.uk",
  "co.jp",
  "ne.jp",
  "or.jp",
  "com.hk",
  "com.tw",
  "com.au",
  "com.sg",
  "com.br",
  "co.kr"
]);
function de(e) {
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
}
function O(e) {
  const n = (e || "").trim();
  if (!n)
    return "";
  const t = n.replace(/[\u0000-\u0020\u007F]+/g, "");
  return t ? /^https?:\/\//i.test(t) ? t : t.startsWith("//") ? `https:${t}` : t : "";
}
function I(e) {
  const n = O(e);
  if (!n)
    return !1;
  try {
    const t = new URL(n);
    return (t.protocol === "http:" || t.protocol === "https:") && !!t.host;
  } catch {
    return !1;
  }
}
function Qe(e) {
  const n = O(e);
  if (!n || !/^https?:\/\//i.test(n))
    return "";
  try {
    const t = new URL(n);
    return t.protocol !== "http:" && t.protocol !== "https:" || !t.host ? "" : t.origin;
  } catch {
    return "";
  }
}
function ke(e) {
  const n = O(e);
  if (!n || n.startsWith("/"))
    return { prefix: "", domain: "" };
  let t = "";
  try {
    t = new URL(n).hostname.toLowerCase();
  } catch {
    return { prefix: "", domain: "" };
  }
  if (t = t.replace(/^\[|\]$/g, "").replace(/\.+$/, ""), !t || /^(\d{1,3}\.){3}\d{1,3}$/.test(t) || t.includes(":"))
    return { prefix: "", domain: "" };
  const o = t.split(".").filter(Boolean);
  if (o.length === 0)
    return { prefix: "", domain: "" };
  if (o.length === 1)
    return { prefix: "", domain: o[0] };
  let r = 1;
  if (o.length >= 3) {
    const s = `${o[o.length - 2]}.${o[o.length - 1]}`;
    Ye.has(s) && (r = 2);
  }
  const a = o.length - r - 1;
  if (a < 0)
    return { prefix: "", domain: o[0] };
  const i = o[a], c = o.slice(0, a);
  for (; c.length > 0 && c[0] === "www"; )
    c.shift();
  return { prefix: c[0] || "", domain: i };
}
function pe(e) {
  const { prefix: n, domain: t } = ke(e);
  if (n)
    return de(n);
  if (t)
    return de(t);
  try {
    return new URL(O(e)).hostname;
  } catch {
    return "";
  }
}
function _(e) {
  let n = (e || "").trim();
  if (!n)
    return "";
  if (n.startsWith("//"))
    n = `https:${n}`;
  else if (!n.includes("://")) {
    if (n.startsWith("/"))
      return "";
    n = `https://${n}`;
  }
  let t;
  try {
    t = new URL(n);
  } catch {
    return "";
  }
  const o = t.hostname.toLowerCase().replace(/\.+$/, "");
  if (!o)
    return "";
  const r = t.port.trim(), a = t.protocol.toLowerCase();
  return !r || a === "http:" && r === "80" || a === "https:" && r === "443" ? o : o.includes(":") ? `[${o}]:${r}` : `${o}:${r}`;
}
function Ze(e) {
  const n = (e || "").trim();
  if (!n || /\s/.test(n) || /^[a-z][a-z0-9+.-]*:\/\//i.test(n) && !/^https?:\/\//i.test(n) || /^(?:javascript|data|vbscript|about|mailto|tel|blob):/i.test(n))
    return "";
  let t = n;
  /^https?:\/\//i.test(n) || (t = `${/^(?:localhost(?::\d+)?(?:\/|$)|(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?(?:\/|$))/i.test(n) ? "http" : "https"}://${n}`);
  try {
    const o = new URL(t);
    if (o.protocol !== "http:" && o.protocol !== "https:")
      return "";
    const r = o.hostname.toLowerCase();
    return !r || !(r === "localhost" || r.includes(".") || r.includes(":")) ? "" : o.origin;
  } catch {
    return "";
  }
}
const Se = "dukangalex/angela-wangshu", Je = `https://api.github.com/repos/${Se}/releases?per_page=100`, Te = `https://github.com/${Se}/releases`, xe = ["ext-v", "extension-v", "ext-", "extension-"];
function S(e) {
  let n = (e || "").trim();
  n = n.replace(/^[vV]/, "");
  const t = n.search(/[-+]/);
  return t > 0 && (n = n.slice(0, t)), n.trim();
}
function he(e) {
  const n = S(e);
  return n ? n.split(".").map((t) => {
    const o = t.trim().match(/^\d+/);
    if (!o)
      return 0;
    const r = Number.parseInt(o[0], 10);
    return Number.isFinite(r) ? r : 0;
  }) : [];
}
function v(e, n) {
  const t = he(e), o = he(n), r = Math.max(t.length, o.length);
  for (let a = 0; a < r; a++) {
    const i = t[a] ?? 0, c = o[a] ?? 0;
    if (i < c)
      return -1;
    if (i > c)
      return 1;
  }
  return 0;
}
function W(e) {
  try {
    const n = new URL((e || "").trim());
    if (n.protocol !== "https:")
      return !1;
    const t = n.hostname.toLowerCase();
    return t === "github.com" || t === "objects.githubusercontent.com" || t.endsWith(".githubusercontent.com");
  } catch {
    return !1;
  }
}
function oe(e) {
  const n = (e || "").trim().toLowerCase();
  return xe.some((t) => n.startsWith(t));
}
function et(e) {
  const n = (e || "").trim().toLowerCase();
  return n.startsWith("wangshu-extension") && n.endsWith(".zip");
}
function Pe(e, n) {
  const t = (e || "").trim(), o = t.toLowerCase();
  for (const s of xe)
    if (o.startsWith(s)) {
      const l = S(t.slice(s.length));
      if (l && /^\d+(\.\d+)*$/.test(l))
        return l;
    }
  const r = S(t), a = (n || "").trim(), i = a.toLowerCase();
  let c = "";
  return i.startsWith("wangshu-extension-v") && i.endsWith(".zip") ? c = S(a.slice(19, -4)) : i.startsWith("wangshu-extension_") && i.endsWith(".zip") && (c = S(a.slice(18, -4))), c && /^\d+(\.\d+)*$/.test(c) ? r && /^\d+(\.\d+)*$/.test(r) && v(c, r) === 0 ? "" : c : "";
}
function tt(e, n) {
  for (const t of [e, n]) {
    const o = (t || "").trim();
    if (!o)
      continue;
    const r = Date.parse(o);
    if (Number.isFinite(r))
      return r;
  }
  return 0;
}
function nt(e, n, t = Date.now()) {
  const o = S(n);
  let r = null, a = null;
  const i = (s, l) => {
    if (!s)
      return l;
    const d = v(l.version, s.version);
    return d > 0 || d === 0 && l.timestamp > s.timestamp ? l : s;
  };
  for (const s of e) {
    if (!s || s.draft || s.prerelease)
      continue;
    const l = Array.isArray(s.assets) ? s.assets : [];
    let d = null;
    for (const w of l)
      if (!(!(w != null && w.name) || !(w != null && w.browser_download_url)) && et(w.name) && W(w.browser_download_url)) {
        if (w.name.trim().toLowerCase() === "wangshu-extension.zip") {
          d = w;
          break;
        }
        d || (d = w);
      }
    if (!d || !d.name || !d.browser_download_url)
      continue;
    const f = (s.tag_name || "").trim(), u = Pe(f, d.name);
    if (!u)
      continue;
    const h = (s.html_url || "").trim(), y = W(h) ? h : Te, g = tt(s.published_at, s.created_at), k = {
      version: u,
      tagName: f,
      assetName: d.name.trim(),
      downloadUrl: d.browser_download_url.trim(),
      releaseUrl: y,
      timestamp: g
    };
    oe(f) ? r = i(r, k) : a = i(a, k);
  }
  const c = r || a;
  return c ? {
    currentVersion: o,
    latestVersion: c.version,
    hasUpdate: !!o && v(c.version, o) > 0,
    tagName: c.tagName,
    assetName: c.assetName,
    downloadUrl: c.downloadUrl,
    releaseUrl: c.releaseUrl,
    checkedAt: t,
    source: "github_api"
  } : null;
}
function ot(e, n, t = Date.now()) {
  if (!e || e.source === "fallback")
    return null;
  const o = (e.tagName || "").trim(), r = (e.assetName || "").trim(), a = (e.downloadUrl || "").trim();
  if (!a || !W(a))
    return null;
  const c = Pe(o, r) || (oe(o) ? S(e.version || "") : "");
  if (!c)
    return null;
  const s = S(n), l = (e.releaseUrl || "").trim(), d = W(l) ? l : Te;
  return {
    currentVersion: s,
    latestVersion: c,
    hasUpdate: !!s && v(c, s) > 0,
    tagName: o,
    assetName: r || "wangshu-extension.zip",
    downloadUrl: a,
    releaseUrl: d,
    checkedAt: t,
    source: "panel_api"
  };
}
const rt = [
  "chrome://settings/",
  "edge://settings/",
  "brave://settings/",
  "vivaldi://settings/",
  "opera://settings/",
  "browser://settings/"
];
function Y(e) {
  const n = (e || "").trim().toLowerCase();
  return n ? rt.some((t) => n.startsWith(t)) : !1;
}
const at = /* @__PURE__ */ new Set([
  "chrome://newtab",
  "chrome://newtab/",
  "chrome://new-tab-page",
  "chrome://new-tab-page/",
  "edge://newtab",
  "edge://newtab/",
  "brave://newtab",
  "brave://newtab/",
  "vivaldi://newtab",
  "vivaldi://newtab/",
  "opera://startpage",
  "opera://startpage/",
  "about:newtab"
]);
function it(e) {
  const n = (e || "").trim().toLowerCase();
  return n ? at.has(n) : !1;
}
function Q(e) {
  const n = (e || "").trim();
  if (!n || /\s/.test(n) || /^[a-z][a-z0-9+.-]*:\/\//i.test(n) && !/^https?:\/\//i.test(n) || /^(?:javascript|data|vbscript|about|mailto|tel|blob):/i.test(n))
    return "";
  let t = n;
  /^https?:\/\//i.test(n) || (t = `${/^(?:localhost(?::\d+)?(?:\/|$)|(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?(?:\/|$))/i.test(n) ? "http" : "https"}://${n}`);
  try {
    const o = new URL(t);
    if (o.protocol !== "http:" && o.protocol !== "https:")
      return "";
    const r = o.hostname.toLowerCase();
    return !r || !(r === "localhost" || r.includes(".") || r.includes(":")) ? "" : o.pathname === "/" && !o.search && !o.hash ? o.origin : o.toString();
  } catch {
    return "";
  }
}
function st(e) {
  if (!e.enabled)
    return "";
  const n = Q(e.customUrl);
  if (n)
    return n;
  const t = Q(e.sessionOrigin);
  return t || Q(e.lastPanelOrigin);
}
function ct(e) {
  if (typeof e.id != "number")
    return !1;
  const n = (e.pendingUrl || e.url || "").trim();
  return it(n);
}
const lt = "wangshu-popup-lifecycle";
function ut(e, n) {
  const t = S(e), o = S(n);
  return !t || !o || v(o, t) === 0 ? "" : o;
}
function dt(e) {
  const n = ut(e.runtimeVersion, e.pendingVersion);
  if (!n)
    return !1;
  const t = S(e.lastAutoReloadedVersion);
  return !(t && v(t, n) === 0);
}
const ge = 40;
function Ee(e) {
  if (typeof e != "string" || !e)
    return "";
  const n = e.replace(/[\r\n\t]+/g, " ").replace(/[\x00-\x1F\x7F]+/g, "").trim();
  if (!n)
    return "";
  const t = Array.from(n);
  return t.length > ge ? t.slice(0, ge).join("").trim() : n;
}
class p extends Error {
  constructor(t, o, r, a) {
    super(o);
    D(this, "kind");
    D(this, "code");
    D(this, "data");
    this.name = "PanelApiError", this.kind = t, this.code = r, this.data = a;
  }
}
const re = /* @__PURE__ */ new Set([1e3, 1001, 1004]);
function ae(e) {
  return e.replace(/\/+$/, "");
}
async function x(e, n, t = {}) {
  const o = `${ae(e)}${n}`, r = new AbortController(), a = setTimeout(() => r.abort(), t.timeoutMs ?? 15e3), i = {
    "Content-Type": "application/json",
    Accept: "application/json"
  };
  t.token && (i.token = t.token), t.lang && (i.lang = t.lang);
  let c;
  try {
    c = await fetch(o, {
      method: "POST",
      headers: i,
      body: t.body !== void 0 ? JSON.stringify(t.body) : "{}",
      signal: r.signal
    });
  } catch (l) {
    throw new p("network", l instanceof Error ? l.message : "Network error");
  } finally {
    clearTimeout(a);
  }
  if (!c.ok)
    throw c.status === 401 || c.status === 403 ? new p("auth", `HTTP ${c.status}`, c.status) : new p("network", `HTTP ${c.status}`, c.status);
  let s;
  try {
    s = await c.json();
  } catch {
    throw new p("network", "Invalid JSON response");
  }
  if (typeof (s == null ? void 0 : s.code) != "number")
    throw new p("network", "Unexpected API payload");
  if (s.code !== 0)
    throw re.has(s.code) ? new p("auth", s.msg || "Session expired", s.code, s.data) : new p("business", s.msg || `API Error (${s.code})`, s.code, s.data);
  return s.data;
}
async function ie(e) {
  const n = await x(
    e,
    "/api/about",
    { timeoutMs: 8e3 }
  );
  if (!!!(n && (n.appName === "Wangshu" || typeof n.versionName == "string" && n.versionName.trim().length > 0)))
    throw new p("business", "Target host is not a valid Wangshu instance");
  return {
    appName: n.appName || "Wangshu",
    versionName: n.versionName || "",
    extensionSlogan: Ee(n.extensionSlogan)
  };
}
async function pt(e) {
  try {
    return (await ie(e)).extensionSlogan;
  } catch {
    return null;
  }
}
async function ht(e, n, t) {
  const o = await x(e, "/api/login", {
    lang: t,
    body: {
      username: n.username.trim(),
      password: n.password,
      ...n.verificationId ? { verificationId: n.verificationId } : {},
      ...n.vcode ? { vcode: n.vcode.trim() } : {}
    },
    timeoutMs: 12e3
  }), r = typeof (o == null ? void 0 : o.token) == "string" ? o.token.trim() : "", a = Number((o == null ? void 0 : o.userId) ?? (o == null ? void 0 : o.id) ?? 0);
  if (!r || !a)
    throw new p("auth", "Invalid login response");
  return {
    token: r,
    userId: a,
    username: String((o == null ? void 0 : o.name) || (o == null ? void 0 : o.username) || n.username.trim()),
    role: typeof (o == null ? void 0 : o.role) == "number" && Number.isFinite(o.role) ? o.role : void 0
  };
}
async function Ue(e, n) {
  const t = await x(
    e,
    "/api/user/getInfo",
    { token: n, timeoutMs: 8e3 }
  ), o = Number((t == null ? void 0 : t.userId) ?? (t == null ? void 0 : t.id) ?? 0);
  if (!o)
    throw new p("auth", "Invalid user session");
  return {
    userId: o,
    username: String((t == null ? void 0 : t.name) || (t == null ? void 0 : t.username) || `User #${o}`),
    role: typeof (t == null ? void 0 : t.role) == "number" && Number.isFinite(t.role) ? t.role : void 0
  };
}
async function gt(e, n) {
  try {
    return await x(
      e.origin,
      "/api/system/extension/latest",
      {
        token: e.token,
        lang: n,
        timeoutMs: 6e3
      }
    );
  } catch {
    return null;
  }
}
async function ft(e, n, t) {
  const o = await x(
    e.origin,
    "/api/panel/itemIcon/getListWithGroups",
    {
      token: e.token,
      lang: t,
      body: { groupType: n }
    }
  );
  return (Array.isArray(o == null ? void 0 : o.list) ? o.list : []).map((a) => ({
    ...a,
    groupType: a.groupType === "webpage" ? "webpage" : "website",
    items: Array.isArray(a.items) ? a.items : []
  }));
}
async function Ce(e, n, t) {
  return x(e.origin, "/api/panel/itemIcon/edit", {
    token: e.token,
    lang: t,
    body: {
      id: n.id ?? 0,
      title: n.title.trim().slice(0, 200),
      url: n.url,
      itemIconGroupId: n.itemIconGroupId,
      icon: n.icon,
      openMethod: n.openMethod ?? 2,
      description: n.description ?? "",
      note: n.note ?? "",
      lanUrl: n.lanUrl ?? "",
      pinned: n.pinned ?? !1,
      sort: n.sort ?? 0
    }
  });
}
async function mt(e, n, t, o = "domain") {
  const i = [];
  let c = [], s = 0;
  for (const u of n)
    c.length > 0 && (c.length >= 180 || s + u.items.length > 4e3) && (i.push(c), c = [], s = 0), c.push(u), s += u.items.length;
  c.length > 0 && i.push(c);
  let l = 0, d = 0, f = 0;
  for (const u of i) {
    const h = await x(
      e.origin,
      "/api/panel/itemIcon/importAppend",
      {
        token: e.token,
        lang: t,
        body: { groups: u, dedupMode: o },
        timeoutMs: 3e4
      }
    );
    l += Number((h == null ? void 0 : h.groups) ?? 0), d += Number((h == null ? void 0 : h.items) ?? 0), f += Number((h == null ? void 0 : h.skippedItems) ?? 0);
  }
  return {
    groups: l,
    items: d,
    skippedItems: f
  };
}
async function wt(e, n) {
  try {
    const t = await x(e.origin, "/api/panel/userConfig/get", {
      token: e.token,
      lang: n,
      timeoutMs: 6e3
    }), o = t == null ? void 0 : t.panel;
    if (!o || typeof o != "object")
      return null;
    const r = typeof o.globalRadiusEnabled == "boolean" ? o.globalRadiusEnabled : !0, a = Number(o.globalRadiusPx), i = Number.isFinite(a) ? Math.max(0, Math.min(30, Math.round(a))) : 16;
    return { globalRadiusEnabled: r, globalRadiusPx: i };
  } catch (t) {
    if (t instanceof p && t.kind === "auth")
      throw t;
    return null;
  }
}
async function ve(e, n, t) {
  try {
    const o = await x(
      e.origin,
      "/api/panel/itemIcon/getSiteFavicon",
      {
        token: e.token,
        lang: t,
        body: { url: n },
        timeoutMs: 6e3
      }
    );
    return o != null && o.iconUrl ? {
      iconUrl: o.iconUrl,
      pageTitle: o.pageTitle || ""
    } : null;
  } catch (o) {
    if (o instanceof p && o.kind === "auth")
      throw o;
    return null;
  }
}
async function fe(e, n, t, o) {
  var c;
  const r = new FormData();
  r.append("imgfile", n, t);
  const a = new AbortController(), i = setTimeout(() => a.abort(), 1e4);
  try {
    const s = await fetch(
      `${ae(e.origin)}/api/file/uploadImg?fileType=icon`,
      {
        method: "POST",
        headers: {
          token: e.token,
          lang: o
        },
        body: r,
        signal: a.signal
      }
    );
    if (!s.ok)
      return null;
    const l = await s.json();
    if (l.code === 0 && ((c = l.data) != null && c.imageUrl))
      return l.data.imageUrl;
    if (re.has(l.code))
      throw new p("auth", l.msg || "Session expired", l.code);
    return null;
  } catch (s) {
    if (s instanceof p && s.kind === "auth")
      throw s;
    return null;
  } finally {
    clearTimeout(i);
  }
}
async function bt(e, n, t) {
  var a;
  const o = /* @__PURE__ */ new Map(), r = 20;
  for (let i = 0; i < n.length; i += r) {
    const c = n.slice(i, i + r), s = new FormData(), l = /* @__PURE__ */ new Map();
    for (const u of c)
      s.append("files[]", u.blob, u.filename), l.set(u.filename, u.key);
    const d = new AbortController(), f = setTimeout(() => d.abort(), 15e3);
    try {
      const u = await fetch(
        `${ae(e.origin)}/api/file/uploadFiles?fileType=icon`,
        {
          method: "POST",
          headers: {
            token: e.token,
            lang: t
          },
          body: s,
          signal: d.signal
        }
      );
      if (!u.ok)
        continue;
      const h = await u.json();
      if (re.has(h.code))
        throw new p("auth", h.msg || "Session expired", h.code);
      if (h.code === 0 && ((a = h.data) != null && a.succMap))
        for (const [y, g] of Object.entries(h.data.succMap)) {
          const k = l.get(y);
          k && g && o.set(k, g);
        }
    } catch (u) {
      if (u instanceof p && u.kind === "auth")
        throw u;
    } finally {
      clearTimeout(f);
    }
  }
  return o;
}
const me = [
  "#1E40AF",
  // Architectural Deep Teal
  "#1E3A5F",
  // Slate Navy
  "#334155",
  // Charcoal Slate
  "#0369A1",
  // Deep Cerulean
  "#3F6212",
  // Moss Olive
  "#B45309",
  // Warm Ochre
  "#9F1239",
  // Muted Crimson
  "#475569"
  // Cool Graphite
];
function yt(e) {
  let n = 2166136261;
  for (let t = 0; t < e.length; t++)
    n ^= e.charCodeAt(t), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function kt(e, n = "") {
  const t = _(e) || n.trim().toLowerCase() || "wangshu", o = yt(t) % me.length;
  return me[o];
}
function St(e, n) {
  const t = (e || "").trim().replace(/^[\s\-_|·•【】\[\]()（）《》"'“”‘’]+/, ""), o = t.match(/[\u4E00-\u9FFF\u3400-\u4DBF]{1,2}/);
  if (o && t.indexOf(o[0]) === 0)
    return o[0];
  const r = t.match(/[A-Za-z0-9]+/g);
  if (r && r.length > 0) {
    const l = r[0];
    return l.length >= 2 ? l.slice(0, 2).toUpperCase() : r.length >= 2 ? `${l[0]}${r[1][0]}`.toUpperCase() : l.toUpperCase();
  }
  if (o)
    return o[0];
  const { prefix: a, domain: i } = ke(n);
  return ((i || a || _(n) || "AP").replace(/[^A-Za-z0-9]/g, "").slice(0, 2) || "AP").toUpperCase();
}
function Le(e, n) {
  return {
    itemType: 1,
    src: "",
    text: St(e, n),
    backgroundColor: kt(n, e)
  };
}
const Tt = "https://invalid.wangshu-sentinel.test/";
let M = null;
async function xt(e) {
  const n = await crypto.subtle.digest("SHA-256", e);
  return Array.from(new Uint8Array(n)).map((t) => t.toString(16).padStart(2, "0")).join("");
}
function Pt(e) {
  return new Promise((n, t) => {
    const o = new FileReader();
    o.onloadend = () => n(typeof o.result == "string" ? o.result : ""), o.onerror = () => t(new Error("FileReader failed")), o.readAsDataURL(e);
  });
}
async function ee(e, n = 96) {
  if (e.size < 32 || e.size > 2 * 1024 * 1024)
    return null;
  if (e.type === "image/png" && e.size <= 32 * 1024)
    return e;
  if (typeof createImageBitmap != "function" || typeof OffscreenCanvas != "function")
    return e.type === "image/png" ? e : null;
  try {
    const t = await createImageBitmap(e);
    try {
      if (t.width <= 0 || t.height <= 0)
        return null;
      const o = Math.min(1, n / Math.max(t.width, t.height)), r = Math.max(16, Math.round(t.width * o)), a = Math.max(16, Math.round(t.height * o)), i = new OffscreenCanvas(r, a), c = i.getContext("2d");
      return c ? (c.drawImage(t, 0, 0, r, a), await i.convertToBlob({ type: "image/png" })) : null;
    } finally {
      t.close();
    }
  } catch {
    return null;
  }
}
async function Ie(e, n = 4500) {
  if (!e)
    return null;
  const t = e.toLowerCase();
  if (!t.startsWith("http://") && !t.startsWith("https://") && !t.startsWith("data:image/") && !t.startsWith("chrome-extension://"))
    return null;
  const o = new AbortController(), r = setTimeout(() => o.abort(), n);
  try {
    const a = await fetch(e, { signal: o.signal });
    if (!a.ok)
      return null;
    const i = await a.blob();
    return !i || i.size < 32 ? null : i;
  } catch {
    return null;
  } finally {
    clearTimeout(r);
  }
}
async function se(e) {
  try {
    const n = chrome.runtime.getURL(`/_favicon/?pageUrl=${encodeURIComponent(e)}&size=64`), t = await Ie(n, 2e3);
    if (!t)
      return null;
    const o = await t.arrayBuffer();
    if (o.byteLength < 60)
      return null;
    const r = await xt(o);
    return { blob: t, hash: r };
  } catch {
    return null;
  }
}
async function Be() {
  if (M !== null)
    return M;
  const e = await se(Tt);
  return M = (e == null ? void 0 : e.hash) || "", M;
}
async function Re(e, n) {
  const o = (_(n.url) || "site").replace(/[^a-zA-Z0-9._-]+/g, "_").slice(0, 60) || "site";
  if (n.favIconUrl) {
    const c = await Ie(n.favIconUrl);
    if (c) {
      const s = await ee(c, 96);
      if (s) {
        const l = await fe(e, s, `${o}.png`, n.lang);
        if (l)
          return { itemType: 2, src: l, text: "", backgroundColor: "" };
      }
    }
  }
  const r = await Be(), a = await se(n.url);
  if (a && (!r || a.hash !== r)) {
    const c = await ee(a.blob, 96);
    if (c) {
      const s = await fe(e, c, `${o}.png`, n.lang);
      if (s)
        return { itemType: 2, src: s, text: "", backgroundColor: "" };
    }
  }
  const i = await ve(e, n.url, n.lang);
  return i != null && i.iconUrl ? { itemType: 2, src: i.iconUrl, text: "", backgroundColor: "" } : Le(n.title, n.url);
}
async function Et(e, n, t) {
  const o = await Be(), r = /* @__PURE__ */ new Map();
  for (const g of n) {
    const k = _(g.url) || g.url;
    r.has(k) || r.set(k, g);
  }
  const a = [], i = /* @__PURE__ */ new Map();
  let c = 0;
  const s = Array.from(r.entries()), d = Array.from({ length: Math.min(12, s.length) }, async () => {
    for (; c < s.length; ) {
      const g = c++, [k, w] = s[g], U = await se(w.url);
      if (!U || o && U.hash === o)
        continue;
      const L = await ee(U.blob, 64);
      if (!L)
        continue;
      const Me = `${g}_${k.replace(/[^a-zA-Z0-9._-]+/g, "_").slice(0, 48)}.png`;
      i.set(k, L), a.push({ key: k, blob: L, filename: Me });
    }
  });
  await Promise.all(d);
  const f = a.length > 0 ? await bt(e, a, t) : /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let h = 0, y = 0;
  for (const g of n) {
    const k = _(g.url) || g.url, w = f.get(k);
    if (w) {
      u.set(g.url, { itemType: 2, src: w, text: "", backgroundColor: "" }), h++;
      continue;
    }
    const U = i.get(k);
    if (U && U.size <= 16 * 1024)
      try {
        const L = await Pt(U);
        if (L.startsWith("data:image/png;base64,")) {
          u.set(g.url, { itemType: 2, src: L, text: "", backgroundColor: "" }), h++;
          continue;
        }
      } catch {
      }
    u.set(g.url, Le(g.title, g.url)), y++;
  }
  return { iconsByUrl: u, uploadedCount: h, textFallbackCount: y };
}
function Ut(e) {
  if (e === "light" || e === "dark")
    return e;
  if (e === "system" || e === "auto")
    return "system";
}
function Ct(e) {
  if (e === "zh-CN" || e === "zh-TW" || e === "en-US")
    return e;
  if (e === "system" || e === "auto")
    return "system";
}
async function V(e, n, t) {
  const o = await m(), r = {}, a = Ut(e);
  a && a !== o.theme && (r.theme = a);
  const i = Ct(n);
  if (i && i !== o.lang && (r.lang = i), typeof (t == null ? void 0 : t.globalRadiusEnabled) == "boolean" && t.globalRadiusEnabled !== o.globalRadiusEnabled && (r.globalRadiusEnabled = t.globalRadiusEnabled), typeof (t == null ? void 0 : t.globalRadiusPx) == "number" && Number.isFinite(t.globalRadiusPx)) {
    const c = Math.max(0, Math.min(30, Math.round(t.globalRadiusPx)));
    c !== o.globalRadiusPx && (r.globalRadiusPx = c);
  }
  if (typeof (t == null ? void 0 : t.extensionSlogan) == "string") {
    const c = Ee(t.extensionSlogan);
    c !== o.extensionSlogan && (r.extensionSlogan = c);
  }
  Object.keys(r).length > 0 && await C(r);
}
async function vt(e, n) {
  const t = (e || "").trim().replace(/\/+$/, "");
  if (t)
    try {
      const o = await chrome.tabs.query({});
      for (const r of o)
        if (!(typeof r.id != "number" || !r.url)) {
          try {
            if (new URL(r.url).origin !== t)
              continue;
          } catch {
            continue;
          }
          try {
            const a = await chrome.tabs.sendMessage(r.id, { type: "WANGSHU_SW_PROBE" }), i = !n || !(a != null && a.token) || a.token.trim() === n;
            if (a && (a.theme || a.language || typeof a.globalRadiusEnabled == "boolean" || typeof a.globalRadiusPx == "number" || typeof a.extensionSlogan == "string")) {
              await V(
                a.theme,
                a.language,
                {
                  ...i ? {
                    globalRadiusEnabled: a.globalRadiusEnabled,
                    globalRadiusPx: a.globalRadiusPx
                  } : {},
                  extensionSlogan: a.extensionSlogan
                }
              );
              return;
            }
          } catch {
          }
        }
    } catch {
    }
}
async function j(e) {
  const n = await m(), t = T(n.lang), [o, r] = await Promise.all([
    wt(e, t),
    pt(e.origin)
  ]), a = {};
  return o && (a.globalRadiusEnabled = o.globalRadiusEnabled, a.globalRadiusPx = o.globalRadiusPx), typeof r == "string" && (a.extensionSlogan = r), Object.keys(a).length > 0 && await C(a), o;
}
async function Ne(e) {
  try {
    const n = await Ue(e.origin, e.token), t = n.username || e.username, o = typeof n.role == "number" ? n.role : e.role;
    if (t !== e.username || o !== e.role) {
      const r = {
        ...e,
        userId: n.userId || e.userId,
        username: t,
        role: o
      };
      return await H(r), r;
    }
    return e;
  } catch (n) {
    if (n instanceof p && n.kind === "auth")
      throw n;
    return e;
  }
}
async function te(e) {
  const n = (e.origin || "").trim().replace(/\/+$/, ""), t = (e.token || "").trim();
  if (!I(n) || !t)
    return { connected: !1, isNewConnection: !1, switched: !1, reason: "invalid_payload" };
  const o = await b();
  if (o && o.origin === n && o.token === t) {
    let r = o;
    return typeof o.role != "number" && (typeof e.role == "number" && Number.isFinite(e.role) ? (r = { ...o, role: e.role }, await H(r)) : r = await Ne(o).catch(() => o)), await V(e.theme, e.language, {
      globalRadiusEnabled: e.globalRadiusEnabled,
      globalRadiusPx: e.globalRadiusPx,
      extensionSlogan: e.extensionSlogan
    }), { connected: !0, isNewConnection: !1, switched: !1, session: r };
  }
  try {
    const [r, a] = await Promise.all([
      ie(n),
      Ue(n, t)
    ]), i = {
      origin: n,
      token: t,
      userId: a.userId,
      username: a.username || e.username || `User #${a.userId}`,
      role: typeof a.role == "number" ? a.role : e.role,
      connectedAt: Date.now()
    }, c = !o, s = !!(o && (o.origin !== n || o.userId !== a.userId));
    return await H(i), await V(e.theme, e.language, {
      globalRadiusEnabled: e.globalRadiusEnabled,
      globalRadiusPx: e.globalRadiusPx,
      extensionSlogan: r.extensionSlogan
    }), j(i).catch(() => {
    }), {
      connected: !0,
      isNewConnection: c,
      switched: s,
      session: i
    };
  } catch (r) {
    return { connected: !1, isNewConnection: !1, switched: !1, reason: r instanceof p ? r.kind : "verify_failed" };
  }
}
async function Lt(e) {
  const n = (e || "").trim().replace(/\/+$/, ""), t = await b();
  t && t.origin === n && (await P(), await C({ extensionSlogan: "" }));
}
function Ae(e, n) {
  if (!e.url || !I(e.url))
    return !1;
  if (e.active)
    return !0;
  const t = (e.title || "").toLowerCase();
  if (t.includes("wangshu") || t.includes("望舒"))
    return !0;
  try {
    const o = new URL(e.url);
    if (n.has(o.origin))
      return !0;
    const r = o.hostname.toLowerCase();
    if (r === "localhost" || /^(?:\d{1,3}\.){3}\d{1,3}$/.test(r) || o.port)
      return !0;
  } catch {
    return !1;
  }
  return !1;
}
async function _e(e) {
  var n;
  if (!((n = chrome.scripting) != null && n.executeScript))
    return !1;
  try {
    return await chrome.scripting.executeScript({
      target: { tabId: e },
      files: ["bridge.content.js"]
    }), !0;
  } catch {
    return !1;
  }
}
async function It(e, n) {
  try {
    return await chrome.tabs.sendMessage(e, { type: "WANGSHU_SW_PROBE" });
  } catch {
    if (!n || !await _e(e))
      return;
    await new Promise((o) => setTimeout(o, 40));
    try {
      return await chrome.tabs.sendMessage(e, { type: "WANGSHU_SW_PROBE" });
    } catch {
      return;
    }
  }
}
async function Bt() {
  var a;
  if (!((a = chrome.scripting) != null && a.executeScript))
    return;
  let e = [];
  try {
    e = await chrome.tabs.query({});
  } catch {
    return;
  }
  const [n, t] = await Promise.all([b(), E()]), o = /* @__PURE__ */ new Set();
  n != null && n.origin && o.add(n.origin.replace(/\/+$/, "")), t && o.add(t.replace(/\/+$/, ""));
  const r = e.filter((i) => typeof i.id == "number" && Ae(i, o)).slice(0, 12);
  await Promise.all(
    r.map(async (i) => {
      if (typeof i.id == "number")
        try {
          await chrome.tabs.sendMessage(i.id, { type: "WANGSHU_SW_PROBE" });
        } catch {
          await _e(i.id);
        }
    })
  );
}
async function K() {
  const e = await b();
  if (e)
    return e;
  let n = [];
  try {
    n = await chrome.tabs.query({});
  } catch {
    return null;
  }
  const t = await E(), o = /* @__PURE__ */ new Set();
  t && o.add(t.replace(/\/+$/, ""));
  const r = n.filter((i) => typeof i.id == "number" && I(i.url)).sort((i, c) => {
    const s = (l) => {
      var f;
      let d = 0;
      return l.active && (d += 20), t && ((f = l.url) != null && f.startsWith(t)) && (d += 10), (l.title || "").toLowerCase().includes("wangshu") && (d += 5), d;
    };
    return s(c) - s(i);
  });
  let a = 12;
  for (const i of r) {
    if (typeof i.id != "number")
      continue;
    const c = a > 0 && Ae(i, o);
    c && (a -= 1);
    try {
      const s = await It(i.id, c);
      if (s != null && s.found && s.origin && s.token) {
        const l = await te({
          origin: s.origin,
          token: s.token,
          username: s.username,
          role: s.role,
          theme: s.theme,
          language: s.language,
          globalRadiusEnabled: s.globalRadiusEnabled,
          globalRadiusPx: s.globalRadiusPx,
          extensionSlogan: s.extensionSlogan
        });
        if (l.connected && l.session) {
          try {
            await chrome.tabs.sendMessage(i.id, {
              type: "WANGSHU_SW_PAIRED_ACK",
              isNewConnection: l.isNewConnection,
              switched: l.switched
            });
          } catch {
          }
          return l.session;
        }
      }
    } catch {
    }
  }
  return await b();
}
async function Rt() {
  let e = [];
  try {
    e = await chrome.tabs.query({});
  } catch {
    return [];
  }
  const n = [], t = /* @__PURE__ */ new Set();
  for (const o of e)
    if (!(typeof o.id != "number" || !I(o.url)))
      try {
        const r = await chrome.tabs.sendMessage(o.id, { type: "WANGSHU_SW_PROBE" });
        if (r != null && r.found && r.origin && r.token) {
          const a = r.origin.trim().replace(/\/+$/, ""), i = `${a}|${r.token.trim()}`;
          if (t.has(i))
            continue;
          t.add(i), n.push({
            tabId: o.id,
            origin: a,
            token: r.token.trim(),
            username: (r.username || "").trim(),
            role: typeof r.role == "number" && Number.isFinite(r.role) ? r.role : void 0,
            theme: r.theme,
            language: r.language,
            globalRadiusEnabled: r.globalRadiusEnabled,
            globalRadiusPx: r.globalRadiusPx,
            extensionSlogan: r.extensionSlogan
          });
        }
      } catch {
      }
  return n;
}
async function Nt(e) {
  const n = Ze(e.origin);
  if (!n)
    throw new p("business", "Invalid panel URL");
  const t = await ie(n), o = await ht(
    n,
    {
      username: e.username,
      password: e.password,
      verificationId: e.verificationId,
      vcode: e.vcode
    },
    e.lang
  ), r = {
    origin: n,
    token: o.token,
    userId: o.userId,
    username: o.username,
    role: o.role,
    connectedAt: Date.now()
  };
  return await H(r), await C({ extensionSlogan: t.extensionSlogan }), await j(r).catch(() => {
  }), r;
}
async function ne(e, n) {
  try {
    const t = await chrome.tabs.query({}), o = e.replace(/\/+$/, "");
    for (const r of t)
      if (!(typeof r.id != "number" || !r.url))
        try {
          new URL(r.url).origin === o && await chrome.tabs.sendMessage(r.id, {
            type: "WANGSHU_SW_DATA_UPDATED",
            ...n
          });
        } catch {
        }
  } catch {
  }
}
const At = 600 * 1e3;
let B = null;
function ce() {
  var e, n;
  try {
    return S(((n = (e = chrome.runtime).getManifest) == null ? void 0 : n.call(e).version) || "");
  } catch {
    return "";
  }
}
async function We() {
  const e = ce();
  if (!e)
    return null;
  const n = await He();
  return !n || S(n.currentVersion) !== e || !oe(n.tagName) ? null : {
    ...n,
    currentVersion: e,
    hasUpdate: v(n.latestVersion, e) > 0
  };
}
async function we(e, n = 8e3) {
  const t = new AbortController(), o = setTimeout(() => t.abort(), n);
  try {
    const r = await fetch(Je, {
      method: "GET",
      headers: {
        Accept: "application/vnd.github+json"
      },
      signal: t.signal
    });
    if (!r.ok)
      return null;
    const a = await r.json();
    return Array.isArray(a) ? nt(a, e, Date.now()) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(o);
  }
}
async function be(e) {
  const n = await b();
  if (!n)
    return null;
  const t = await m(), o = T(t.lang), r = await gt(n, o);
  return ot(r, e, Date.now());
}
async function _t(e) {
  const n = ce();
  if (!n)
    throw new Error("Unable to read current extension version");
  if (!e) {
    const o = await We();
    if (o && Date.now() - o.checkedAt < At)
      return o;
  }
  let t = null;
  if (e ? (t = await we(n, 7500), t || (t = await be(n))) : (t = await be(n), t || (t = await we(n, 8e3))), !t)
    throw new Error("Failed to check latest extension release");
  return await Ve(t), t;
}
async function Wt(e = !1) {
  if (!e && B)
    return B;
  const n = _t(e).finally(() => {
    B === n && (B = null);
  });
  return B = n, n;
}
const Z = "wangshu-ctx-root", Oe = "wangshu-ctx-website", De = "wangshu-ctx-webpage";
async function le() {
  const e = await m(), n = T(e.lang);
  try {
    await chrome.contextMenus.removeAll(), chrome.contextMenus.create({
      id: Z,
      title: X(n, "ctxRoot"),
      contexts: ["page", "link"]
    }), chrome.contextMenus.create({
      id: Oe,
      parentId: Z,
      title: X(n, "ctxWebsite"),
      contexts: ["page", "link"]
    }), chrome.contextMenus.create({
      id: De,
      parentId: Z,
      title: X(n, "ctxWebpage"),
      contexts: ["page", "link"]
    });
  } catch {
  }
}
async function R(e, n, t) {
  try {
    await chrome.action.setBadgeBackgroundColor({ color: n, tabId: t }), await chrome.action.setBadgeText({ text: e, tabId: t }), setTimeout(() => {
      chrome.action.setBadgeText({ text: "", tabId: t }).catch(() => {
      });
    }, 2200);
  } catch {
  }
}
async function A(e, n = !1) {
  const t = await b();
  if (!t)
    throw new p("auth", "Not connected");
  const o = await m(), r = T(o.lang);
  if (!n) {
    const a = await ue(t.origin), i = a == null ? void 0 : a[e];
    if (i && a && Date.now() - a.updatedAt < 15e3)
      return i;
  }
  try {
    const a = await ft(t, e, r), i = await ue(t.origin) || { origin: t.origin, updatedAt: Date.now() };
    return await ze({
      ...i,
      origin: t.origin,
      [e]: a,
      updatedAt: Date.now()
    }), a;
  } catch (a) {
    throw a instanceof p && a.kind === "auth" && await P(), a;
  }
}
async function ye(e, n, t) {
  var c, s;
  const o = await b() || await K();
  if (!o) {
    await R("!", "#B45309", t == null ? void 0 : t.id);
    return;
  }
  const r = n.linkUrl || n.pageUrl || (t == null ? void 0 : t.url) || "";
  if (!I(r)) {
    await R("!", "#B45309", t == null ? void 0 : t.id);
    return;
  }
  const a = e === "website" ? Qe(r) : O(r), i = n.linkUrl ? ((c = n.selectionText) == null ? void 0 : c.trim()) || pe(a) || a : ((s = t == null ? void 0 : t.title) == null ? void 0 : s.trim()) || pe(a) || a;
  try {
    const l = await m(), d = T(l.lang), f = await A(e, !1), u = e === "website" ? l.lastWebsiteGroupId : l.lastWebpageGroupId, h = f.find((g) => g.id === u) || f[0];
    if (!h) {
      await R("!", "#B45309", t == null ? void 0 : t.id);
      return;
    }
    const y = await Re(o, {
      title: i,
      url: a,
      favIconUrl: n.linkUrl || t == null ? void 0 : t.favIconUrl,
      lang: d
    });
    await Ce(
      o,
      {
        title: i,
        url: a,
        itemIconGroupId: h.id,
        icon: y,
        openMethod: 2
      },
      d
    ), await A(e, !0).catch(() => {
    }), await ne(o.origin, { action: "quick_add", count: 1 }), await R("✓", "#15803D", t == null ? void 0 : t.id);
  } catch (l) {
    l instanceof p && l.kind === "auth" && await P(), await R("!", "#B91C1C", t == null ? void 0 : t.id);
  }
}
chrome.runtime.onInstalled.addListener(() => {
  Xe().catch(() => {
  }), le(), Bt().finally(() => {
    K();
  });
});
chrome.runtime.onStartup.addListener(() => {
  le(), K();
});
chrome.tabs.onCreated.addListener((e) => {
  if (!ct(e) || typeof e.id != "number")
    return;
  const n = e.id;
  (async () => {
    try {
      const [t, o, r] = await Promise.all([
        m(),
        b(),
        E()
      ]), a = st({
        enabled: t.newTabEnabled,
        customUrl: t.newTabUrl,
        sessionOrigin: (o == null ? void 0 : o.origin) || "",
        lastPanelOrigin: r
      });
      if (!a)
        return;
      await chrome.tabs.update(n, { url: a });
    } catch {
    }
  })();
});
chrome.runtime.onConnect.addListener((e) => {
  if (e.name !== lt)
    return;
  let n = "";
  e.onMessage.addListener((t) => {
    const o = t;
    !o || typeof o != "object" || (o.type === "ARM_RELOAD_ON_CLOSE" ? n = S(o.targetVersion || "") : o.type === "CANCEL_ARMED_RELOAD" && (n = ""));
  }), e.onDisconnect.addListener(() => {
    const t = n;
    n = "", t && (async () => {
      try {
        const o = ce(), r = await Ke();
        if (!dt({
          pendingVersion: t,
          runtimeVersion: o,
          lastAutoReloadedVersion: r
        }))
          return;
        await qe(t), await je().catch(() => {
        }), setTimeout(() => {
          try {
            chrome.runtime.reload();
          } catch {
          }
        }, 120);
      } catch {
      }
    })();
  });
});
chrome.storage.onChanged.addListener((e, n) => {
  n === "local" && e.wangshu_preferences && le();
});
chrome.contextMenus.onClicked.addListener((e, n) => {
  e.menuItemId === Oe ? ye("website", e, n) : e.menuItemId === De && ye("webpage", e, n);
});
async function Ot(e) {
  var n;
  switch (e.type) {
    case "PAIR_CANDIDATE":
      return await te({
        origin: e.origin,
        token: e.token,
        username: e.username,
        role: e.role,
        theme: e.theme,
        language: e.language,
        globalRadiusEnabled: e.globalRadiusEnabled,
        globalRadiusPx: e.globalRadiusPx,
        extensionSlogan: e.extensionSlogan
      });
    case "PANEL_SETTINGS_SYNC": {
      const t = await b(), o = (e.origin || "").trim().replace(/\/+$/, "");
      return t && t.origin === o && await V(e.theme, e.language, {
        globalRadiusEnabled: e.globalRadiusEnabled,
        globalRadiusPx: e.globalRadiusPx,
        extensionSlogan: e.extensionSlogan
      }), { ok: !0 };
    }
    case "SESSION_LOGOUT":
      return await Lt(e.origin), { ok: !0 };
    case "DISCONNECT_SESSION":
      return await P(), await C({ extensionSlogan: "" }), { ok: !0 };
    case "GET_STATE": {
      const [t, o, r, a] = await Promise.all([
        b(),
        E(),
        m(),
        We()
      ]);
      return { ok: !0, session: t, lastPanelOrigin: o, preferences: r, updateInfo: a };
    }
    case "PROBE_OPEN_TABS": {
      const t = await K(), [o, r] = await Promise.all([
        E(),
        m()
      ]);
      return { ok: !0, session: t, lastPanelOrigin: o, preferences: r };
    }
    case "LIST_OPEN_PANEL_TABS":
      return { ok: !0, candidates: await Rt() };
    case "SWITCH_TO_DETECTED_PANEL": {
      const t = await te({
        origin: e.origin,
        token: e.token,
        username: e.username,
        role: e.role,
        theme: e.theme,
        language: e.language,
        globalRadiusEnabled: e.globalRadiusEnabled,
        globalRadiusPx: e.globalRadiusPx,
        extensionSlogan: e.extensionSlogan
      });
      if (!t.connected || !t.session)
        throw new p("auth", t.reason || "Failed to verify panel session");
      await j(t.session).catch(() => {
      });
      const [o, r] = await Promise.all([
        E(),
        m()
      ]);
      return { ok: !0, session: t.session, lastPanelOrigin: o, preferences: r };
    }
    case "CONNECT_MANUAL_PANEL": {
      const t = await m(), o = T(t.lang), r = await Nt({
        origin: e.origin,
        username: e.username,
        password: e.password,
        verificationId: e.verificationId,
        vcode: e.vcode,
        lang: o
      }), [a, i] = await Promise.all([
        E(),
        m()
      ]);
      return { ok: !0, session: r, lastPanelOrigin: a, preferences: i };
    }
    case "OPEN_PANEL_TAB": {
      const t = e.origin || ((n = await b()) == null ? void 0 : n.origin) || await E();
      return t && I(t) ? (await chrome.tabs.create({ url: t }), { ok: !0 }) : { ok: !1 };
    }
    case "CHECK_EXTENSION_UPDATE":
      try {
        return { ok: !0, updateInfo: await Wt(!!e.force) };
      } catch (t) {
        throw new p("network", t instanceof Error ? t.message : "Update check failed");
      }
    case "OPEN_EXTENSION_DOWNLOAD": {
      const t = (e.url || "").trim();
      return t && W(t) ? (await chrome.tabs.create({ url: t }), { ok: !0 }) : { ok: !1 };
    }
    case "OPEN_BROWSER_SETTINGS": {
      const t = (e.url || "").trim(), o = (e.fallbackUrl || "").trim();
      if (t && Y(t))
        try {
          return await chrome.tabs.create({ url: t }), { ok: !0 };
        } catch {
          if (o && o !== t && Y(o))
            try {
              return await chrome.tabs.create({ url: o }), { ok: !0 };
            } catch {
              return { ok: !1 };
            }
        }
      else if (o && Y(o))
        try {
          return await chrome.tabs.create({ url: o }), { ok: !0 };
        } catch {
          return { ok: !1 };
        }
      return { ok: !1 };
    }
    case "FETCH_GROUPS":
      return { ok: !0, groups: await A(e.groupType, !!e.forceRefresh) };
    case "FETCH_PANEL_APPEARANCE": {
      const t = await b();
      if (!t)
        return { ok: !1 };
      try {
        await vt(t.origin, t.token);
        const [o, r] = await Promise.all([
          j(t),
          Ne(t)
        ]), a = await m();
        return { ok: !0, radius: o, preferences: a, session: r };
      } catch (o) {
        throw o instanceof p && o.kind === "auth" && await P(), o;
      }
    }
    case "FETCH_SITE_TITLE": {
      const t = await b();
      if (!t)
        throw new p("auth", "Not connected");
      const o = await m(), r = T(o.lang);
      try {
        const a = await ve(t, e.url, r);
        return { ok: !0, pageTitle: (a == null ? void 0 : a.pageTitle) || "" };
      } catch (a) {
        throw a instanceof p && a.kind === "auth" && await P(), a;
      }
    }
    case "QUICK_ADD_ITEM": {
      const t = await b();
      if (!t)
        throw new p("auth", "Not connected");
      const o = await m(), r = T(o.lang), { payload: a } = e;
      try {
        const i = await Re(t, {
          title: a.title,
          url: a.url,
          favIconUrl: a.favIconUrl,
          lang: r
        }), c = await Ce(
          t,
          {
            id: 0,
            title: a.title,
            url: a.url,
            itemIconGroupId: a.groupId,
            icon: i,
            openMethod: 2
          },
          r
        );
        return await C({
          lastTargetType: a.targetType,
          ...a.targetType === "website" ? { lastWebsiteGroupId: a.groupId } : { lastWebpageGroupId: a.groupId }
        }), A(a.targetType, !0).catch(() => {
        }), ne(t.origin, { action: "quick_add", count: 1 }), { ok: !0, item: c };
      } catch (i) {
        throw i instanceof p && i.kind === "auth" && await P(), i;
      }
    }
    case "SYNC_BOOKMARK_FOLDERS": {
      const t = await b();
      if (!t)
        throw new p("auth", "Not connected");
      const o = await m(), r = T(o.lang);
      try {
        const a = e.payload.targetType === "webpage" ? "webpage" : "website", i = e.payload.dedupMode === "url" ? "url" : "domain", c = e.payload.folders.flatMap((y) => y.items), { iconsByUrl: s, uploadedCount: l, textFallbackCount: d } = await Et(
          t,
          c,
          r
        ), f = e.payload.folders.filter((y) => y.items.length > 0).map((y) => ({
          title: y.title,
          icon: "lucide:folder",
          groupType: a,
          isPrivate: !1,
          items: y.items.map((g) => ({
            title: g.title,
            url: g.url,
            openMethod: 2,
            icon: s.get(g.url)
          }))
        })), u = await mt(t, f, r, i);
        return await C({ lastBookmarkSource: e.payload.sourceKey }), A(a, !0).catch(() => {
        }), u.items > 0 && ne(t.origin, {
          action: "sync_bookmarks",
          count: u.items
        }), { ok: !0, result: {
          groups: u.groups,
          items: u.items,
          skippedItems: u.skippedItems,
          uploadedIcons: l,
          textFallbackIcons: d
        } };
      } catch (a) {
        throw a instanceof p && a.kind === "auth" && await P(), a;
      }
    }
  }
}
chrome.runtime.onMessage.addListener((e, n, t) => !e || typeof e != "object" || typeof e.type != "string" ? !1 : (Ot(e).then((o) => t(o)).catch((o) => {
  o instanceof p ? t({
    ok: !1,
    errorKind: o.kind,
    errorCode: o.code,
    errorData: o.data,
    error: o.message
  }) : t({
    ok: !1,
    errorKind: "business",
    error: o instanceof Error ? o.message : "Unknown error"
  });
}), !0));
