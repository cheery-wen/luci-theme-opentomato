# luci-theme-opentomato

**适用于 OpenWrt 25.12 的 OpenTomato LuCI 主题**

OpenTomato 是基于原版 OpenTomato 主题独立维护的 LuCI 界面主题，针对官方 OpenWrt 25.12 和新版 LuCI 架构进行适配。

本项目致力于保留原版 OpenTomato 的视觉风格与交互体验，同时更新底层实现，使其能够适应新版 LuCI 架构。

## 项目目标

- 保留原版 OpenTomato 的设计特色，包括配色、布局、图标、字体和交互方式。
- 适配新版 LuCI Ucode 模板架构。
- 支持官方 OpenWrt 25.12。
- 遵循官方 LuCI 框架和接口规范。
- 保持主题独立、轻量，便于长期维护。
- 尽量避免引入不必要的第三方依赖。

## 兼容性

| 项目 | 目标 |
| --- | --- |
| OpenWrt | 官方 OpenWrt 25.12 |
| LuCI | 新版 LuCI 架构 |
| 模板 | Ucode |
| 默认语言 | 简体中文 |
| 主题 | OpenTomato |

当前主要适配目标为官方 OpenWrt 25.12。其他 OpenWrt 分支或第三方固件的兼容性尚未作出保证。

## 设计与技术参考

本项目主要参考以下三个来源：

- **原版 OpenTomato：** 作为主题视觉设计和交互体验的基准。
- **官方 OpenWrt LuCI 25.12：** 作为架构适配和兼容性标准。
- **luci-theme-material：** 借鉴已经验证过的新版 LuCI 适配经验，减少重复踩坑。

Material 仅作为技术参考。本项目不依赖 Material，也不会移植其主题视觉设计或无关代码。

## 项目目录

```text
luci-theme-opentomato/
├── Makefile
├── README.md
├── htdocs/
│   └── luci-static/
│       ├── resources/
│       │   └── menu-opentomato.js
│       └── opentomato/
│           ├── cascade.css
│           ├── fonts.css
│           ├── favicon.ico
│           ├── fonts/
│           └── icons/
├── root/
│   └── etc/
│       └── uci-defaults/
│           └── 30_luci-theme-opentomato
└── ucode/
    └── template/
        └── themes/
            └── opentomato/
                ├── header.ut
                └── footer.ut
```

## 安装方式

### 从 OpenWrt 源码编译

1. 将本项目放入 OpenWrt 编译源码的软件包目录。
2. 在编译配置中选择 `luci-theme-opentomato`。
3. 编译主题软件包，或将主题加入固件进行整体编译。
4. 将生成的软件包安装到路由器。

### 安装已有软件包

使用 OpenWrt 系统支持的软件包管理工具安装生成的主题软件包。

安装完成后，在 LuCI 的主题设置中选择 **OpenTomato** 即可。

首次安装时，项目附带的 UCI 默认配置脚本会注册 OpenTomato 主题，并在符合条件时将其设置为默认主题。已有的其他主题选择不会被强制覆盖。

## 卸载说明

卸载 OpenTomato 时，软件包卸载脚本会删除对应的主题注册信息。

如果卸载时 OpenTomato 正在使用，并且系统中存在官方 Bootstrap 主题，则会将主题资源路径恢复为 Bootstrap。

## 维护原则

- 尽可能保留原版 OpenTomato 的设计风格。
- 只修复确认存在的兼容性问题和功能缺陷。
- 遵循官方 LuCI API 和模板规范。
- 借鉴经过验证的适配经验，不引入无关代码。
- 保持项目独立，不依赖其他第三方主题。
- 采用小步迭代方式，确保每次修改清晰、可审查、易维护。

## 项目地址

**原版项目：**

https://github.com/Leo-Jo-My/luci-theme-opentomato

**独立维护仓库：**

https://github.com/cheery-wen/luci-theme-opentomato

**技术参考项目：**

https://github.com/cheery-wen/luci-theme-material

**官方 OpenWrt：**

https://github.com/openwrt/openwrt

## 许可证

本项目采用 Apache License 2.0 开源许可证。

许可证条款以仓库中的 `LICENSE` 文件为准。
