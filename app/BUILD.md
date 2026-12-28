# 本地运行与构建

从仓库根目录进入 `app`。打开 `index.html` 即可本地运行，需保留同目录的三个 JS 文件。无需外部接口。默认使用设备的本地钟表时间，原例按钮会切换到课程数据。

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

安装 Python 3、MinGW-w64 的 gcc 和 windres。在 PowerShell 7.4 或更新版运行 `./windows.ps1`。EXE 将页面写入当前用户的 LocalAppData/GuanxiangStudy/study-v333.html 后交给 Edge 或默认浏览器。可传 --extract 仅展开资源。

### Android

使用 Windows、PowerShell 7.4、JDK 21、Android SDK Platform 36 和 Build Tools 36.0.0。将 JAVA_HOME 和 ANDROID_HOME 环境变量指向对应目录，运行 `./android.ps1`。默认生成对齐的未签名 aligned.apk。要自行签名，运行前令 GX_KEYSTORE 指向自己的单别名密钥库，将 KPASS 设置为相同的库和密钥密码，仅在本地会话提供。不同签名无法直接覆盖安装。发布者签名不在仓库中。

### 核对用例

- 梅花易数选财运，公历 2019-06-18 18:50。上乾下离，四爻动，互巽、乾，变巽。
- 小六壬选寻物，农历五月初三寅时。辅助小吉，客体大安，主体速喜。
- 八字选财星，公历 2009-08-10 07:30。日主丁火，年支丑藏辛偏财，月支申藏庚正财。
- 奇门选婚姻，公历 2017-09-28 20:43。本人戊在离九，五合癸在兑七。改问住宅后对比各宫。

参考白静羽课程的具体排法。输入日期边界、闰月、甲日寄宫及各家取用差异可能影响结果，输出仅作课程演练。

