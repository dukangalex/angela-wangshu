package panel

import (
	"strings"
	"wangshu/api/api_v1/common/apiReturn"
	"wangshu/global"

	"github.com/gin-gonic/gin"
)

// onlineIconSearchEnabled 在线图标搜索开关：默认开启；
// 在 conf/conf.ini 的 [base] 段设置 icon_online_search=false 可关闭，
// 关闭后搜索/下载接口直接拒绝，不再向第三方图标服务发送查询。
func onlineIconSearchEnabled() bool {
	if global.Config == nil {
		return true
	}
	v := strings.ToLower(strings.TrimSpace(global.Config.GetValueString("base", "icon_online_search")))
	return v != "false" && v != "0" && v != "off" && v != "no"
}

// blockIfOnlineIconSearchDisabled 关闭时拦截并返回 true。
func blockIfOnlineIconSearchDisabled(c *gin.Context) bool {
	if onlineIconSearchEnabled() {
		return false
	}
	apiReturn.Error(c, "在线图标搜索已在服务器配置中关闭（icon_online_search=false）")
	return true
}
