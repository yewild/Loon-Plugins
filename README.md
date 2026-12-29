# Loon-Plugins

Wild 自用的 Loon 插件仓库。插件放自己仓库维护，Loon 从这里订阅更新，不依赖第三方插件中心。

## 插件列表

| 插件 | 说明 | 订阅链接 |
| --- | --- | --- |
| 12306去广告@Wild | 开屏与应用内广告过滤：广告位接口本地秒回空广告、开屏倒计时压到 0 秒，首页运营数据请求掐断；购票与订单请求不动。需 MITM。 | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/plugins/12306.plugin |
| 聚焦搜索 Siri资料@Wild | 零 MitM 分流：地区检测与 Siri 建议配置走 US 组，中文 Siri 直连，阻断国内版配置下发。借鉴 iRingo 聚焦搜索思路，但不解密改写（api.smoot.apple.com 已证书固定）。 | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/plugins/spotlight.plugin |

## 说明

- 脚本在 `scripts/`，插件文件在 `plugins/`，插件里引用的脚本地址指向本仓库。
- 12306 脚本逻辑参考社区公开脚本的接口处理方式（kokoryh、your98k、kiki），代码为自写。
