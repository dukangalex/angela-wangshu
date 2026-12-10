package system

import (
	"wangshu/api/api_v1"
	"wangshu/api/api_v1/middleware"

	"github.com/gin-gonic/gin"
)

func InitLogin(router *gin.RouterGroup) {
	loginApi := api_v1.ApiGroupApp.ApiSystem.LoginApi

	router.POST("/login", loginApi.Login)
	router.POST("/logout", middleware.LoginInterceptor, loginApi.Logout)

}
