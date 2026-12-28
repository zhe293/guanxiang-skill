# 观象笔记 · Guanxiang Skill

把日期、日历截图、手写笔记、面部示意图或住宅环境照片交给支持视觉输入和本地工具的 AI。模型提取时间与图上坐标，随包脚本负责换历、按课例推演和画标注。两条路径可以独立使用。

## 教材与应用下载

[全部文件与六本分册](https://github.com/zhe293/guanxiang-skill/releases/tag/v2.1.0)

[207 页合订本](https://github.com/zhe293/guanxiang-skill/releases/download/v2.1.0/Guanxiang-Complete.pdf) · [Windows 2.1](https://github.com/zhe293/guanxiang-skill/releases/download/v2.1.0/Guanxiang-Windows-2.1.exe) · [Android 2.0](https://github.com/zhe293/guanxiang-skill/releases/download/v2.1.0/Guanxiang-Android-2.0.apk) · [Linux 2.0](https://github.com/zhe293/guanxiang-skill/releases/download/v2.1.0/Guanxiang-Linux-2.0.tar.gz)

## 安装

需要可读取图片的多模态助手，以及 Node.js 18 或更高版本。下载 [主分支 ZIP](https://github.com/zhe293/guanxiang-skill/archive/refs/heads/main.zip)，解压后将其中的 **guanxiang** 文件夹复制到 Codex 技能目录。无需 npm install。

- Windows 使用 `%USERPROFILE%\.codex\skills\guanxiang\`
- macOS 和 Linux 使用 `~/.codex/skills/guanxiang/`
- 如果自定义了 CODEX_HOME，则使用该目录下的 skills/guanxiang。

打开新会话，输入 `$guanxiang` 试用。其他助手需支持加载 SKILL.md 并执行本地 Node 脚本。仅有聊天和识图能力的模型不能自行运行本地脚本。

## 直接提问

- “$guanxiang 读图里的出生日期，按教学模式排八字，告诉我日主和各柱十神。”
- “$guanxiang 用 2017 年 9 月 28 日 20:43 起奇门盘，说明值符和值使。”
- “$guanxiang 在这张脸上圈出眉间、眉毛、眼下的传统宫名，给我可继续涂画的页面。”
- “$guanxiang 看这张楼房照片，标出门、楼角和道路走向，把看得见的和需要补图的分开讲。”

默认简洁解读。需要时说“教学模式”查看计算过程。没有时分时列出同日早子、晚子及其余时支的代表时间。模式与 Windows 应用相互独立。

## 脚本

在仓库根目录执行以下命令，适用于 PowerShell 和 Bash。

```sh
echo '{"date":"2017-09-28","time":"20:43","method":"qimen"}' | node guanxiang/scripts/derive.cjs
node --test tests/smoke.cjs
```

日期支持 1901 至 2099 年。可选 meihua、liuren、bazi、qimen，也可用 all 批量计算。阳宅山向和报数起卦可不用日期。字段、口径与图像标注的坐标规则见 [技能说明](guanxiang/SKILL.md)。

标注脚本读取模型生成的坐标配置。以下命令需要自己提供图片和 JSON。

```sh
node guanxiang/scripts/annotate.cjs photo.jpg marks.json annotated.html
```

在浏览器中打开 HTML 即可圈选、涂抹、画箭头、对照原图、撤销和导出 PNG。脚本离线运行，不需要单独的服务或 API 密钥。图片交给视觉模型时受模型服务的数据处理方式约束。**HTML 内嵌原始照片，涂抹层不能用于隐私脱敏。** 请使用有权处理的照片，并在分享前检查隐私。

## 资料与范围

研习方法参照 [白静羽课程合集](https://www.bilibili.com/video/BV1kK4y1Y7n3/)，P 号为合集分集编号。资料为学习整理，非讲者官方产品。脚本按课程口径和明示约定复现部分算法，不能代表所有流派。面部识图用于标示传统术语位置，不根据外貌推断健康、品行或命运。风水解读不代替建筑现场评估。

内含 [lunar-javascript](https://github.com/6tail/lunar-javascript) 1.8.2，作者 6tail，按其 [MIT 许可](guanxiang/scripts/LICENSE) 分发。
