# Loon-Plugins

Wild 自用。插件在 `plugins/`，脚本在 `scripts/`，规则在 `rules/`。

| 名称 | 链接 |
| --- | --- |
| 12306去广告 | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/plugins/12306.plugin |
| Pinterest去广告 | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/plugins/pinterest.plugin |
| ByteDance Ads | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/bytedance-ads.lsr |
| Meta | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/meta.lsr |
| OpenAI | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/openai.lsr |
| Claude | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/claude.lsr |
| Gemini | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/gemini.lsr |
| Google | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/google.lsr |
| YouTube | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/youtube.lsr |
| Apple | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/apple.lsr |
| APNs | https://raw.githubusercontent.com/yewild/Loon-Plugins/main/rules/apns.lsr |

规则策略在 Loon 远程规则处设置：ByteDance Ads REJECT，Meta/OpenAI/Claude/Gemini 走 AI 组，Google/YouTube 走 YouTube 组，Apple 走 DIRECT，APNs 走 Apple Push 组且排在 Apple 前面。
来源：kiki0-zz/QX_rules 与原可莉规则对照整合，代码与规则为自维护。
