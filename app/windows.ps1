$ErrorActionPreference='Stop'
$PSNativeCommandUseErrorActionPreference=$true
python bundle.py
windres icons.rc -O coff -o icons.o
gcc -municode -mwindows -static -s launcher.c icons.o -o study.exe -lshell32
Copy-Item study.exe 发布/观象笔记_Windows.exe -Force
