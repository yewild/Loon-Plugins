# Loon-Plugins

Wild 自用的 Loon 插件仓库。插件放自己仓库维护，Loon 从这里订阅更新，不依赖第三方插件中心。

## 插件列表

| 插件 | 说明 | 订阅链接 |
| --- | --- | --- |
| 12306去广告@Wild | 开屏与应用内广告过滤：广告位接口本地秒回空广告、开屏倒计时压到 0 秒，首页运营数据请求掐断；购票与订单请求不动。需 MITM。 | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/plugins/12306.plugin |

## 规则列表

| 规则 | 说明 | 订阅链接 |
| --- | --- | --- |
| 字节去广告@Wild | 红果短剧加番茄小说合并的纯拦截规则（.lsr），在 Loon 远程规则处策略设 REJECT。红果部分整理自 kiki0-zz/QX_rules，番茄部分为可莉插件规则对照整理。 | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/bytedance-ads.lsr |

| Meta分流@Wild | Muse / Meta AI 域名分流规则（.lsr），在 Loon 远程规则处策略设 AI 组。整理自 kiki0-zz/QX_rules。 | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/meta.lsr |

## 说明

- 脚本在 `scripts/`，插件文件在 `plugins/`，规则文件在 `rules/`，插件里引用的脚本地址指向本仓库。
- 12306 脚本逻辑参考社区公开脚本的接口处理方式（kokoryh、your98k、kiki），代码为自写。
