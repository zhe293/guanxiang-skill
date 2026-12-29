# 本地运行与构建

从仓库根目录进入 `app`。4.0 的桌面、网页和安卓共用交互脚本。直接打开 index.html 仅能检查基础计算页。完整应用请按下方方式构建。需要保留相邻的 guanxiang/scripts 目录，stage.py 会将 Skill 的计算和合参函数一并打包。无需在客户端安装 Node.js。

先安装 Python 3.9+、PyMuPDF 和 Pillow。在 book 目录运行 `python build.py dist --whole` 生成合订本，也可将环境变量 GX_PDF 设为 3.3.5 合订本的完整路径。回到 app 目录进行构建。多个平台共用 assets 中间目录，请依次执行各平台构建。

| 文件 | 作用 |
| --- | --- |
| index.html、app.js | 交互、页面、场景选择及排盘规则 |
| data.js | 六卷索引、课例摘要、342 张内嵌课图，资源较大 |
| lunar.js、lunar.LICENSE | 6tail 的 lunar-javascript 1.8.2 及其 MIT 许可，仅适用于该依赖 |
| launcher.c、icons.rc、study.ico | Windows 资源和离线页面启动器 |
| Main.java、AndroidManifest.xml、res | Android WebView、图标和平台配置 |

### Linux 与独立网页

使用 Python 3.9 或更新版，运行 `python3 bundle.py`，生成 study.html 和发布目录中的 tar.gz。解压后运行 ./start.sh 或直接打开 study.html。需要图形桌面及现代浏览器。

### Windows

安装 Python 3、MinGW-w64 的 gcc 和 windres。在 PowerShell 7.4 或更新版运行 `./windows.ps1`。EXE 将页面写入当前用户的 LocalAppData/GuanxiangStudy/study-v400.html 后交给 Edge 或默认浏览器。可传 --extract 仅展开资源。

### Android

安卓外壳使用 Main.java，离线媒体由 android_media.py 拆分。先安装 PyMuPDF 和 Pillow，在 book 目录运行 python build.py dist --whole 生成合订本，再回到 app 目录打包。也可用 GX_PDF 指定同版本合订本的完整路径。构建时会拆分离线图片，从同一份 PDF 生成全书预览并将原文件加入 APK。打开「原课」可读全书或导出 PDF，图解页右上角可跳到对应书页。

使用 Windows、PowerShell 7.4、JDK 21、Android SDK Platform 36 和 Build Tools 36.0.0。将 JAVA_HOME 和 ANDROID_HOME 环境变量指向对应目录，运行 `./android.ps1`。默认生成对齐的未签名 aligned.apk。要自行签名，运行前令 GX_KEYSTORE 指向自己的单别名密钥库，将 KPASS 设置为相同的库和密钥密码，仅在本地会话提供。不同签名无法直接覆盖安装。发布者签名不在仓库中。

### 核对用例

- 梅花易数选财运，公历 2019-06-18 18:50。上乾下离，四爻动，互巽、乾，变巽。
- 小六壬选寻物，农历五月初三寅时。辅助小吉，客体大安，主体速喜。
- 八字选财星，公历 2009-08-10 07:30。日主丁火，年支丑藏辛偏财，月支申藏庚正财。
- 奇门选婚姻，公历 2017-09-28 20:43。本人戊在离九，五合癸在兑七。改问住宅后对比各宫。

参考白静羽课程的具体排法。输入日期边界、闰月、甲日寄宫及各家取用差异可能影响结果，输出仅作课程演练。


### Android 3.5.0

版本代码 16。打包时保留 practice.js、practice.css、review.js 和 review.css。教材独立沿用 3.3.5 完整版。复习页使用应用 WebView 的本地存储，键名为 guanxiang.study.1。进度、收藏和错题仅保存课例索引、步号与题型。主动保存案例时才保存可见输入。卸载或清除应用数据会丢失复习记录。学习卡由课程提示与原课题名生成，点击预览中的分享按钮后交给系统分享面板。

### Android 3.6.0

版本代码 17。阳宅 P43 九宫练习沿用 house(k) 的门向与宫位判断，朝向按三个相邻山分组。只有午向附加原例中的房间名称。大字号布局按 WebView 的实际文字宽度切换。Android 使用单独的样式和教学脚本，教材为 3.3.5 全本。

### 4.0.0 验收

版本代码 18。运行 `python stage.py` 后，从仓库根目录运行 `node --test tests/smoke.cjs tests/studio.cjs`。第二组测试会将四个场景各 48 个输入与 Skill 的命令行输出逐项比较。

在 app 目录运行 `python serve.py` 可用本地 HTTP 来源打开已生成的 study.html。外部 AI 可选。安卓使用系统文件选择器和旋转矢量传感器，关闭罗盘面板或切到后台时停止读取。没有传感器时可手动调角度。
