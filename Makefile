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

define Package/luci-theme-opentomato/postrm
#!/bin/sh

case "$$1" in
	*upgrade*) exit 0 ;;
esac

[ -n "$${IPKG_INSTROOT}" ] || {
	uci -q delete luci.themes.OpenTomato

	if [ "$$(uci -q get luci.main.mediaurlbase)" = "/luci-static/opentomato" ] &&
		[ -d /www/luci-static/bootstrap ] &&
		[ -f /usr/share/ucode/luci/template/themes/bootstrap/header.ut ]; then
		uci set luci.main.mediaurlbase='/luci-static/bootstrap'
	fi

	uci commit luci

	rm -f /tmp/luci-indexcache* /tmp/luci-modulecache/* >/dev/null 2>&1 || true
}

exit 0
endef

include $(TOPDIR)/feeds/luci/luci.mk

# call BuildPackage - OpenWrt buildroot signature
