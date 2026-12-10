package main

import (
	"embed"
	"fmt"
	"io/fs"
	"os"
	"wangshu/assets"
	"wangshu/global"
	"wangshu/initialize"
	"wangshu/router"
)

//go:embed dist conf/conf.example.ini lang/zh-cn.ini lang/en-us.ini assets/version
var embeddedRootFS embed.FS

func init() {
	assets.RegisterEmbeddedFS(embeddedRootFS)
	if sub, err := fs.Sub(embeddedRootFS, "dist"); err == nil {
		global.EmbeddedWebFS = sub
	}
}

func main() {
	if err := initialize.InitApp(); err != nil {
		fmt.Fprintf(os.Stderr, "Wangshu initialization error: %v\n", err)
		os.Exit(1)
	}

	listenAddr, _, _, err := initialize.ResolveEffectiveListenAddr()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Wangshu listen configuration error: %v\n", err)
		os.Exit(1)
	}

	if err := router.InitRouters(listenAddr); err != nil {
		fmt.Fprintf(os.Stderr, "Wangshu server error: %v\n", err)
		os.Exit(1)
	}
}
