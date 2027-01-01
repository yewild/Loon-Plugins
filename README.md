# Proxy

Wild 自用代理配置。Loon 插件在 `plugins/`、规则在 `rules/`，Clash 规则在 `clash/`，图标在 `icons/`。

| 名称 | 链接 |
| --- | --- |
| 12306去广告 | https://raw.githubusercontent.com/yewild/Proxy/main/plugins/12306.plugin |
| Pinterest去广告 | https://raw.githubusercontent.com/yewild/Proxy/main/plugins/pinterest.plugin |
| YouTube去广告 | https://raw.githubusercontent.com/yewild/Proxy/main/plugins/youtube.plugin |
| AI | https://raw.githubusercontent.com/yewild/Proxy/main/rules/ai.lsr |
| YouTube | https://raw.githubusercontent.com/yewild/Proxy/main/rules/youtube.lsr |
| General Ads | https://raw.githubusercontent.com/yewild/Proxy/main/rules/general-ads.lsr |
| Apple | https://raw.githubusercontent.com/yewild/Proxy/main/rules/apple.lsr |
| APNs | https://raw.githubusercontent.com/yewild/Proxy/main/rules/apns.lsr |
| ByteDance Ads | https://raw.githubusercontent.com/yewild/Proxy/main/rules/bytedance-ads.lsr |

规则策略在 Loon 远程规则处设置：AI（Claude/OpenAI/Gemini/Muse）走 AI 组，YouTube 走 YouTube 组，Apple 走 DIRECT，APNs 走 Apple Push 组且排在 Apple 前面，ByteDance Ads 走 REJECT。
来源：kiki0-zz/QX_rules 与原可莉规则对照整合，代码与规则为自维护。

## 图标

Loon 图标订阅集：`https://raw.githubusercontent.com/yewild/Proxy/main/icons/icons.json`

### 国家地区

|   |   |   |   |   |   |   |   |
|---|---|---|---|---|---|---|---|
| <img src="icons/CN.png" width="40"><br>CN | <img src="icons/China.png" width="40"><br>China | <img src="icons/HK.png" width="40"><br>HK | <img src="icons/MO.png" width="40"><br>MO | <img src="icons/TW.png" width="40"><br>TW | <img src="icons/US.png" width="40"><br>US | <img src="icons/UK.png" width="40"><br>UK | <img src="icons/FR.png" width="40"><br>FR |
| <img src="icons/DE.png" width="40"><br>DE | <img src="icons/NL.png" width="40"><br>NL | <img src="icons/TL.png" width="40"><br>TL | <img src="icons/IN.png" width="40"><br>IN | <img src="icons/MY.png" width="40"><br>MY | <img src="icons/JP.png" width="40"><br>JP | <img src="icons/KR.png" width="40"><br>KR | <img src="icons/SG.png" width="40"><br>SG |
| <img src="icons/UN.png" width="40"><br>UN |

### APP

|   |   |   |   |   |   |   |   |
|---|---|---|---|---|---|---|---|
| <img src="icons/YouTube.png" width="40"><br>YouTube | <img src="icons/Bili.png" width="40"><br>Bili | <img src="icons/Netflix.png" width="40"><br>Netflix | <img src="icons/Netease.png" width="40"><br>Netease | <img src="icons/Music.png" width="40"><br>Music | <img src="icons/Game.png" width="40"><br>Game |

### 用途

|   |   |   |   |   |   |   |   |
|---|---|---|---|---|---|---|---|
| <img src="icons/AI.png" width="40"><br>AI | <img src="icons/Pro.png" width="40"><br>Pro | <img src="icons/ApplePush.png" width="40"><br>ApplePush | <img src="icons/Final.png" width="40"><br>Final | <img src="icons/Global.png" width="40"><br>Global | <img src="icons/Static.png" width="40"><br>Static | <img src="icons/Scholar.png" width="40"><br>Scholar | <img src="icons/Piao.png" width="40"><br>Piao |
| <img src="icons/Unicorn.png" width="40"><br>Unicorn |

