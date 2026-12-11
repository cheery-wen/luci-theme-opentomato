#
# OpenTomato LuCI Theme
# Adapted for official OpenWrt 25.12
#
# Based on the original OpenTomato theme.
# Licensed under the Apache License 2.0.
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=OpenTomato Theme
LUCI_DEPENDS:=+luci-base

PKG_LICENSE:=Apache-2.0

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
