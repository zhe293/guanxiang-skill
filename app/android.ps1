$ErrorActionPreference='Stop'
$PSNativeCommandUseErrorActionPreference=$true
$bt=Join-Path $env:ANDROID_HOME 'build-tools/36.0.0'
$j=Join-Path $env:ANDROID_HOME 'platforms/android-36/android.jar'
New-Item -ItemType Directory -Force 发布|Out-Null
New-Item -ItemType Directory -Force assets,classes,res/drawable|Out-Null
python stage.py
$pdf = if ($env:GX_PDF) {$env:GX_PDF} else {"../book/dist/Guanxiang-Complete.pdf"}
python android_media.py $pdf
& "$env:JAVA_HOME/bin/javac" -source 8 -target 8 -encoding UTF-8 -classpath $j -d classes Main.java
if($LASTEXITCODE){throw "compile"}; & "$env:JAVA_HOME/bin/jar" cf prog.jar -C classes .
& "$bt/d8.bat" --min-api 26 --lib $j --output . prog.jar
& "$bt/aapt.exe" package -f -M AndroidManifest.xml -S res -A assets -I $j -F temp.apk
& "$bt/aapt.exe" add temp.apk classes.dex
& "$bt/zipalign.exe" -f 4 temp.apk aligned.apk
if(!$env:GX_KEYSTORE){Write-Output 'Unsigned aligned.apk built';exit 0}
& "$bt/apksigner.bat" sign --ks $env:GX_KEYSTORE --ks-pass env:KPASS --out study.apk aligned.apk
& "$bt/apksigner.bat" verify --verbose study.apk
Copy-Item study.apk 发布/观象笔记_Android.apk -Force
