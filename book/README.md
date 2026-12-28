# 图解研习本

在 Windows 的 book 目录运行。使用 Python 3.9 和 PyMuPDF 1.26.5 验证，字体默认读取系统安装的微软雅黑与楷体，其他路径可通过 FONT_DIR 指定。书稿只需本地文本，不读取原片或截图。

```powershell
python -m pip install PyMuPDF==1.26.5
python build.py
```

默认输出到 dist。命令行可另传一个输出目录。构建会重写同名 PDF。

- chapters.txt 与 later.txt 各行是一篇图解，从卷号、课号、标题、导语、插图编号开始，后接三组小标题和正文。
- build.py 使用矢量路径和文字绘制插图。tables.json 保存二十四山九区表与寻物口诀。
- examples.json 保存分步演算和合参例题。进阶章节同时读取 ../guanxiang/references/advanced.md。
- index.json 以课程编号为键，每条记录包括题名、两个回看时间（秒）和摘要。来源为白静羽课程 BV1kK4y1Y7n3。时间点供复习定位，转写及课件识别未逐句人工校对。

- handbook.txt 保存分卷表格、分步算法与自测。guides.txt 保存分卷复习和辨析。3.2 版合订本 153 页，合参两页只收在合订本中。
