<div align="center">

# 观象笔记

**六卷图解教材 · 双模式离线应用 · 多模态 AI 技能**

[下载应用](https://github.com/zhe293/guanxiang-skill/releases/tag/v2.4.0)　｜　[阅读合订本](https://github.com/zhe293/guanxiang-skill/releases/download/v2.4.0/Guanxiang-Complete.pdf)　｜　[浏览源码](app/)　｜　[安装技能](#安装技能)

</div>

| 简洁模式 · 看结果 | 教学模式 · 看推导 |
|:---:|:---:|
| [![梅花易数财运例](docs/app0.jpg)](docs/app0.jpg) | [![奇门起盘教学](docs/learn.jpg)](docs/learn.jpg) |
| 选所问事项，一次查看结论、依据和完整盘面 | 保留输入，逐步核对原例、板书与时间点 |

## 下载与运行

| 平台 | 下载 | 打开方式 |
| --- | --- | --- |
| Windows | [EXE 2.4](https://github.com/zhe293/guanxiang-skill/releases/download/v2.4.0/Guanxiang-Windows-2.4.exe) | 双击启动，Alt+1 / Alt+2 切换模式。未做商业代码签名 |
| Android | [APK 2.4](https://github.com/zhe293/guanxiang-skill/releases/download/v2.4.0/Guanxiang-Android-2.4.apk) | Android 8.0 起，需要较新的系统 WebView |
| Linux | [tar.gz 2.4](https://github.com/zhe293/guanxiang-skill/releases/download/v2.4.0/Guanxiang-Linux-2.4.tar.gz) | 解压，打开 study.html 或运行 ./start.sh |

[从源码构建](app/BUILD.md) · [版本记录与校验值](https://github.com/zhe293/guanxiang-skill/releases)

[查看手机竖屏预览](docs/phone.jpg)

## 用原课里的问题试一次

选择奇门遁甲，载入原例 **2017 年 9 月 28 日 20:43**。先问婚姻，再问住宅。同一张盘，前者从日干戊找到与它相合的癸，后者分别看主卧、大门、厨房水火和卫生间。展开完整结果可以对照每个宫。

| 场景 | 简洁模式能读到什么 | 回看原课 |
| --- | --- | --- |
| 梅花易数 | 人事、财运、婚姻、求名、屋舍、家宅、坟墓、天气、房宅全过程。按题目切换取法 | P10–17、P20–23 |
| 阳宅风水 | 二十四山向九宫吉凶平、鲁班尺小格及家具示例。九区房间布局仅还原子山午向课例 | P36–51 |
| 道传小六壬 | 寻物、办事、婚姻的日加时组合，吉凶、婚姻、房宅、命盘和隔位计数 | P57–69 |
| 子平八字 | 四柱、日主、明干与藏干十神，流年主辅运、合冲与十二长生 | P80、83、84–86、P90、P95、P101 |
| 奇门遁甲 | 九宫全盘、值符值使、旬空驿马、暗干、取宫、四害、五盘与厨房方位 | P152–168 |
| 麻衣神相 | 按部位查传统宫名与原图，不采集人脸 | P114–123 |

### Skill 2.5 · 多法合参

[下载合参版 Skill](https://github.com/zhe293/guanxiang-skill/releases/download/skill-v2.5.0/guanxiang-skill-2.5.zip) · [参数和示例](guanxiang/SKILL.md#多法合参)

试问「$guanxiang 以公历 2017 年 9 月 28 日 20:43 起问婚姻，三法互证，列出分歧」。支持办事、财运、婚姻和住宅。梅花、小六壬和奇门分别列依据，八字与实测朝向作背景。标签是对照约定，不能证明预测准确性。应用和 PDF 仍为 2.4。

### 2.4 进阶组合

[进阶讲义全文](guanxiang/references/advanced.md) · [下载独立 Skill](https://github.com/zhe293/guanxiang-skill/releases/download/v2.4.0/guanxiang-skill-2.4.zip)

- 梅花记录生体、克体在用、互、变中的位置。阳宅排除门占区并列出房间候选。麻衣神相增加相邻原图对照。
- 小六壬按三位、双位、单神查读，附神煞盘三十组课件索引与兄弟盘条件表。
- 子平增加事业与年份筛选、天乙、刃煞、天喜、日支与月令分判，以及十神分柱条件提示。
- 奇门全盘逐宫列五盘象义。用神旬空时并列近空与远空去向。
- 对照输入 1980-02-14 09:30，事业起年 2020。丁火取木、火、金，双条件年为 2064 甲申、2065 乙酉。

### 用三道原题试一遍

| 原课 | 输入与选项 | 对照结果 |
|---|---|---|
| P23 房宅 | 2019-12-02 07:30 → 梅花 → 房宅全过程 | 离火为体，用卦和上互两见坎水，末见巽木生体。只问本卦时选 P14 家宅 |
| P90 开店 | 1980-02-14 09:30 → 子平 → 流年对照 → 2020 | 丁对庚子，主运正财、辅运正官。年支按本支阴阳五行比较 |
| P165–168 同盘换题 | 2017-09-28 20:43 → 奇门 → 婚姻 / 财运 / 住宅 | 五合癸在兑七，问财看本人离九，问厨房另查丙、壬 |

规则依据原课音频转写和部分课件 OCR 整理，例题为抽检。P58 缺明确分项时标出空缺，P68 三位优先，P73 重叠条目并列，奇门仅解读已整理的象义。尺面个别字按转写整理，家具用途按 P50 画面列举。PDF 保留正文页码，附录从第 208 页开始。

| 奇门 · 五合取宫 | 八字 · 财星定位 | 小六壬 · 寻物 |
|:---:|:---:|:---:|
| [![奇门](docs/app4.jpg)](docs/app4.jpg) | [![四柱](docs/app3.jpg)](docs/app3.jpg) | [![寻物](docs/app2.jpg)](docs/app2.jpg) |

## 墨印本 · 220 页

[下载完整 PDF](https://github.com/zhe293/guanxiang-skill/releases/download/v2.4.0/Guanxiang-Complete.pdf) · [单独下载六卷](https://github.com/zhe293/guanxiang-skill/releases/tag/v2.4.0)

| 封面 | 梅花 · 读爻 | 小六壬 · 掌诀 | 奇门 · 九宫 |
|:---:|:---:|:---:|:---:|
| [![封面](docs/page1.jpg)](docs/page1.jpg) | [![读爻](docs/page5.jpg)](docs/page5.jpg) | [![掌诀](docs/page66.jpg)](docs/page66.jpg) | [![九宫](docs/page135.jpg)](docs/page135.jpg) |

全书按原合集编号编排，含 171 课摘要和 342 张课图。点分卷目录跳到对应章节，点图旁时间回看原视频。课文由机器转写结合板书整理，未逐句人工听校。

## 安装技能

AI 技能独立于应用。它由多模态助手识别文字、日期或图片位置，调用本地脚本排盘和生成标注页面。应用与 Skill 共用场景算法。修改 app/app.js 后执行 `python tools/sync.py` 和 `node --test tests/smoke.cjs`。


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

