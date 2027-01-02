# 终末地终端 · DeepSeek Harness 1.3.2

1.3.2 · 点击「主题」打开左侧面板。三款主题默认选用昼间配色，预览图可放大，六款气泡可独立搭配。选择图片与透明度后点击应用，仅保存选中的主题，昼夜共用设置。背景图仅在本机客户端存储，移除后点应用即可清除。

桔子暮紫夜景、武陵畅游指南深青夜色、帝江号石墨夜间标识。三套主题同步更新消息气泡。
 
「桔子 · 旅行小记」采用无字海湾插画，白天有阳光与白帆，夜间有月亮和流星，普通文字保持原字体。按 Alt + Shift + W 依次切换帝江号、武陵、桔子。保留原有开场影片。宽屏页边展示手绘大涌泉镇明信片与汽水贴纸，窄屏自动收起。灵感来自《明日方舟》[直到大地变成一颗酸橙](https://prts.wiki/w/夏活2026/活动公告)及 ignoredone 的[设计录屏](https://www.bilibili.com/video/BV1SCu86oE3N/)，插画由本项目绘制。


Windows 桌面版三主题外观插件。按本机 0.4.0-rc.2 的界面结构适配，非官方同人作品。

解压完整 ZIP，完全退出 Harness（包括托盘），在解压目录运行 node setup.cjs install 后正常启动。需要 Node.js 18 或更新版。安装器先备份桌面配置清单，将本地包放入 .dsh/plugins 和 profiles/desktop/node_modules，再追加到桌面加载列表。无需管理员权限。卸载请退出后运行 node setup.cjs uninstall，卸载后保留备份。

在「主题」面板选择帝江号、武陵或桔子。使用 Alt + Shift + H 重播开场。昼夜切换使用 Harness 内置设置，卸载后保留最后选定的明暗偏好。风格与开场偏好保存在客户端，地址变化可能重置。

- Alt + Shift + W 切换风格
- Alt + Shift + D 切换明暗
- Alt + Shift + H 重播 10 秒无声开场，单击或 Esc 跳过
- Alt + Shift + E 暂停或恢复皮肤

窄侧栏自动隐藏控制条。开启系统减少动态效果时不自动播放。其他壁纸、玻璃或侧栏插件可能覆盖外观，Harness 更新后局部样式可能需要适配。本版提供帝江号、武陵平面版和桔子，不含旧版玻璃、青瓷和高级调色面板。

视觉参考《明日方舟：终末地》、武陵旅社《塔卫二畅游指南》、BareAlien 的攻略模板和 YipChip《边界工程》。基于 https://github.com/Ririko0721/codex-endfield 的开场及视觉设计。代码见 LICENSE，Saira 字体见 Saira-OFL.txt，鸿蒙黑体仅调用系统已安装版本，声明见 HarmonyOS-Sans-LICENSE.txt。


