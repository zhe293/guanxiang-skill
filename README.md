<div align="center">

# 观象笔记 4.0.0

**水墨朱砂图解教材 · 双模式离线应用 · 多模态 AI 技能**

[下载应用](https://github.com/zhe293/guanxiang-skill/releases/tag/v4.0.0)　｜　[阅读合订本](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Complete.pdf)　｜　[浏览源码](app/)　｜　[安装技能](#安装技能)

</div>

[![4.0.0 桌面研习台，六卷与合参、罗盘、实练、问答入口](docs/desktop.jpg)](docs/desktop.jpg)

从零开始可以先看合订本第 4 页。认清三根爻线后，再读第 9 页的两组互卦。想跟着程序复算，选择梅花易数，切到教学模式，再点「载入原例」。


| 简洁模式 · 看结果 | 教学模式 · 看推导 |
|:---:|:---:|
| [![梅花易数财运例](docs/app0.jpg)](docs/app0.jpg) | [![奇门起盘教学](docs/learn.jpg)](docs/learn.jpg) |
| 选所问事项，一次查看结论、依据和完整盘面 | 保留输入，逐步核对原例、板书与时间点 |

## 4.0 · 从一个问题开始

| 多法合参 | 罗盘与户型 |
|:---:|:---:|
| [![同一婚姻课例的分歧](docs/compare4.jpg)](docs/compare4.jpg) | [![二十四山与手绘九宫](docs/compass4.jpg)](docs/compass4.jpg) |
| 先看共同点和分歧，再展开各自的推导 | 调整门向、画出户型，或导入已获授权的图片 |

[![安卓实测画面，首页、合参、罗盘与实练](docs/android4.jpg)](docs/android4.jpg)

**合参**　选「婚姻」，填公历 2017 年 9 月 28 日 20:43。梅花看末段，小六壬看主体，奇门看五合宫。点「展开推导与原课」查看各自的取用。住宅题需要另外填写到宅时间才会加入小六壬。解读标签用于对照传统课例，不能用来估计事实发生的概率。

**罗盘**　手机平放，顶部朝门外，启用罗盘并锁定读数，也可以拖动圆盘输入。圆盘以北为 0°，户型格沿用教材的上南下北。先把底图方向调对，再缩放、移动和描线。红框标的是朝向，门洞位置请对照底图。

**实练与复习**　实练从六道情境题进入分步演算。图解和演示可以左右滑动换步。错题按知识点重练，答对后自动移出。进度与收藏存在本机，只有主动保存案例才会记录该次输入。清除应用数据会删除本地记录。

**AI 问答**　可选功能。填入兼容 Chat Completions 的完整地址、模型名和密钥，图片需要视觉模型。可选零基础、复习或进阶讲解，支持读图取时、报数复算、按错题出题与连续追问。读出的日期需亲自核对后再填入合参。模型可能读错图或算错数，优先核对本地算式和教材。

- 选图只在本机预览。点击发送会提交当前文字、当前附图和最多十条历史消息给你选择的服务。旧图片不重复发送。密钥和聊天内容只在当前页面内存中保留，关闭问答面板仍可继续，退出前可清除配置与对话。
- 远程接口需要 HTTPS 和跨域支持。安卓不连接电脑的 localhost。使用自有模型服务，不随安装包分发模型、账户或密钥。
- 电脑本地 Ollama 用户可将 [serve.py](app/serve.py) 和 [Guanxiang.html](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang.html) 放在同一目录，运行 `python serve.py`，再点击「填入本机 Ollama 示例」。需要 Python 3.9+、已启动的 Ollama 和已安装的模型。服务只监听本机 127.0.0.1 的 18764 端口，按 Ctrl+C 关闭。直接双击 HTML 或 EXE 时，部分接口会因文件来源限制拒绝请求。
- 4.0.0 为预发布。已检查安卓模拟器升级、桌面浏览器、本机图文问答及打包资源。仍需实体手机验证方向精度与触感，Linux 图形桌面和外部 AI 服务未实测。

## 按图找课，按步复算

打开「图解课例」旁的「目录」，输入「动爻」就能搜索本卷的课名、步骤和正文。选中课例后，点图下的编号直接跳到想复习的那一步。

[![梅花易数图解目录，按缩略图选择课例](docs/shelf.jpg)](docs/shelf.jpg)

PDF 的[分卷目录](docs/page3.jpg)可直接跳到基础、课例和原课索引。正文页脚的「本卷目录」带你回到当前卷，「返回目录」回到全书入口。

### 从余数找到动爻

打开「梅花易数」的图解课例，选择「报数一和七」。先把 1 和 7 相加，8 除以 6 余 2。从底部往上数，朱红框圈出的第二爻在下卦。把这一爻由阴改阳，艮就变成了巽。

| 第 8 页 · 定位动爻 | 手机端 · 图解课例 |
|:---:|:---:|
| [![报数、取余和变爻](docs/page8.jpg)](docs/page8.jpg) | [![手机端的选课和翻步入口](docs/phone.jpg)](docs/phone.jpg) |

六卷共 **114 个互动课例，407 个步骤**。点「上一步」和「下一步」逐项复算，点「看整页」放大教材原页。图解随应用离线提供。

## 跟着课例复算

| 小六壬 · 按题读主体 | 奇门 · 天干与地支如何起长生 |
|:---:|:---:|
| [![小六壬单看主体](docs/quick57.jpg)](docs/quick57.jpg) | [![天干火土同局，地支水土同局](docs/page119.jpg)](docs/page119.jpg) |

- **分清主体与日加时**　选小六壬的吉凶盘，先分读财、感情、事业与行人，再看日加时。寻物另查 P61。教材第 57 页有换题练习。
- **检验跨柱误判**　八字选「十神 · 分柱合参」，分别输入 1993-03-07、1994-06-01 上午 10 点。两例同为年干七杀，只有后一例的年支同时藏印与食伤且四支见刃。参见[程序结果](docs/case107.jpg)与第 87 页。
- **核对暗干**　从[第 121 页](docs/page121.jpg)对照阴二局和阴六局。先试放时干，重复时改从中五起，再检查九字是否各出现一次。

[查看 Skill 复算说明](guanxiang/references/review32.md) · [查看 3.2 版本变更与核对范围](docs/review32.md)

[查看教学模式里的 P134 复算提示](docs/lesson134.jpg)

## 下载与运行

| 平台 | 下载 | 打开方式 |
| --- | --- | --- |
| 单文件网页 | [离线 HTML](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang.html) | 下载后用浏览器打开，已内嵌运行资源 |
| Windows | [EXE 4.0.0](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Windows-4.0.0.exe) | 双击启动，Alt+1 / Alt+2 切换模式。未做商业代码签名 |
| Android | [APK 4.0.0](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Android-4.0.0.apk) | Android 8.0 起，需要较新的系统 WebView |
| Linux | [tar.gz 4.0.0](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Linux-4.0.0.tar.gz) | 解压，打开 study.html 或运行 ./start.sh |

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
| 奇门遁甲 | 九宫全盘、值符值使、旬空驿马、暗干、取宫、四害、五盘与厨房方位 | P134、P148、P152–168 |
| 麻衣神相 | 按部位查传统宫名与原图，离线查阅无需照片 | P114–123 |

### Skill 3.2.4 · 白话解读与多法合参

[下载 Skill 3.2.4 离线包](https://github.com/zhe293/guanxiang-skill/releases/download/skill-v3.2.4/guanxiang-skill-3.2.4-offline.zip) · [参数和示例](guanxiang/SKILL.md#多法合参)

看相时默认用一小段白话说明传统寓意，多张照片合并解读。标注页先显示摘要，点击「展开部位与课例说明」可查看细节。只想了解某个术语时，也可以直接用文字提问。

试问「$guanxiang 以公历 2017 年 9 月 28 日 20:43 起问婚姻，三法互证，列出分歧」。支持办事、财运、婚姻和住宅。梅花、小六壬和奇门分别列依据，八字与实测朝向作背景。标签是对照约定，不能证明预测准确性。应用合参与 Skill 共用计算脚本。可选出生盘背景参数由 Skill 提供。PDF 第 146–147 页有同题对读示例。

### 进阶组合

[进阶讲义全文](guanxiang/references/advanced.md)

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

规则依据原课音频转写和部分课件 OCR 整理，例题为抽检。P58 缺明确分项时标出空缺，P68 三位优先，P73 重叠条目并列，奇门仅解读已整理的象义。尺面个别字按转写整理，家具用途按 P50 画面列举。按原课 P 号回查，旧版页码已更换。

| 奇门 · 五合取宫 | 八字 · 财星定位 | 小六壬 · 寻物 |
|:---:|:---:|:---:|
| [![奇门](docs/app4.jpg)](docs/app4.jpg) | [![四柱](docs/app3.jpg)](docs/app3.jpg) | [![寻物](docs/app2.jpg)](docs/app2.jpg) |

## 图解研习本 3.3.5 · 147 页

[下载合订本](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Complete.pdf)　｜　[查看书稿与绘图源码](book/)

正文由音频转写、课件文字识别和课例复算整理。新版 PDF 去掉了全部 342 张视频截图，改用可缩放的矢量图、表格和分步说明。每卷末尾保留分集摘要，点标题从头看，点时间回看片段。应用教学模式仍保留原课图像供对照。

| 封面 | 从六爻取互卦 · 第 9 页 | 二十四山 · 第 28 页 |
|:---:|:---:|:---:|
| [![合订本](docs/page1.jpg)](docs/page1.jpg) | [![两组互卦](docs/page9.jpg)](docs/page9.jpg) | [![二十四山](docs/page28.jpg)](docs/page28.jpg) |

| 掌上六位 · 第 47 页 | 十神关系 · 第 74 页 | 九宫全盘 · 第 106 页 |
|:---:|:---:|:---:|
| [![六位图](docs/page47.jpg)](docs/page47.jpg) | [![十神对照](docs/page74.jpg)](docs/page74.jpg) | [![阴遁二局](docs/page106.jpg)](docs/page106.jpg) |

### 下载分册

[梅花易数](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Vol01.pdf)　·　[阳宅风水](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Vol02.pdf)　·　[道传小六壬](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Vol03.pdf)　·　[子平八字](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Vol04.pdf)　·　[奇门遁甲](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Vol05.pdf)　·　[麻衣神相](https://github.com/zhe293/guanxiang-skill/releases/download/v4.0.0/Guanxiang-Vol06.pdf)

## 安装技能

AI 技能独立于应用。它由多模态助手识别文字、日期或图片位置，调用本地脚本排盘和生成标注页面。应用与 Skill 共用场景算法。修改 app/app.js 后执行 `python tools/sync.py` 和 `node --test tests/smoke.cjs`。


需要可读取图片的多模态助手，以及 Node.js 18 或更高版本。下载 [Skill 3.2.4 离线包](https://github.com/zhe293/guanxiang-skill/releases/download/skill-v3.2.4/guanxiang-skill-3.2.4-offline.zip)，解压后将其中的 **guanxiang** 文件夹复制到 Codex 技能目录。无需 npm install。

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

日期支持 1901 至 2099 年。可选 meihua、liuren、bazi、qimen，也可用 all 批量计算，或用 compare 按场景合参。阳宅山向和报数起卦可不用日期。字段、口径与图像标注的坐标规则见 [技能说明](guanxiang/SKILL.md)。

标注脚本读取模型生成的坐标配置。以下命令需要自己提供图片和 JSON。

```sh
node guanxiang/scripts/annotate.cjs photo.jpg marks.json annotated.html
```

在浏览器中打开 HTML 即可圈选、涂抹、画箭头、对照原图、撤销和导出 PNG。脚本离线运行，不需要单独的服务或 API 密钥。图片交给视觉模型时受模型服务的数据处理方式约束。**HTML 内嵌原始照片，涂抹层不能用于隐私脱敏。** 请使用有权处理的照片，并在分享前检查隐私。

## 资料与范围

研习方法参照 [白静羽课程合集](https://www.bilibili.com/video/BV1kK4y1Y7n3/)，P 号为合集分集编号。资料为学习整理，非讲者官方产品。脚本按课程口径和明示约定复现部分算法，不能代表所有流派。面部识图用于标示传统术语位置，不根据外貌推断健康、品行或命运。风水解读不代替建筑现场评估。

内含 [lunar-javascript](https://github.com/6tail/lunar-javascript) 1.8.2，作者 6tail，按其 [MIT 许可](guanxiang/scripts/LICENSE) 分发。

