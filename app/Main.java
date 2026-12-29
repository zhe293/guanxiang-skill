package org.guanxiang.study;

import android.app.Activity;
import android.content.*;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import android.hardware.*;
import android.net.Uri;

public class Main extends Activity {
    private WebView web;
    private boolean handlingBack;
    private ValueCallback<Uri[]> pending;
    private SensorManager sensors;
    private boolean compass;
    private final SensorEventListener listener=new SensorEventListener(){
        long last;
        public void onAccuracyChanged(Sensor s,int accuracy){}
        public void onSensorChanged(SensorEvent e){
            if(e.timestamp-last<120000000L)return;
            last=e.timestamp;
            float[] m=new float[9],a=new float[3];
            SensorManager.getRotationMatrixFromVector(m,e.values);
            SensorManager.getOrientation(m,a);
            double deg=(Math.toDegrees(a[0])+90*getWindowManager().getDefaultDisplay().getRotation()+360)%360;
            web.evaluateJavascript("window.gxHeading?.("+deg+","+e.accuracy+")",null);
        }
    };
    private void listen(){
        Sensor s=sensors.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        if(s==null||!sensors.registerListener(listener,s,SensorManager.SENSOR_DELAY_UI))
            web.evaluateJavascript("window.gxHeading?.(null,0)",null);
    }
    @Override protected void onPause(){sensors.unregisterListener(listener);super.onPause();}
    @Override protected void onResume(){super.onResume();if(compass)listen();}
    @Override protected void onDestroy(){sensors.unregisterListener(listener);web.destroy();super.onDestroy();}
    public class Device {
        @JavascriptInterface public void compass(boolean on){runOnUiThread(()->{
            sensors.unregisterListener(listener);compass=on;if(on)listen();
        });}
        @JavascriptInterface public void tap(){runOnUiThread(()->web.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY));}
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout box = new FrameLayout(this);
        box.setBackgroundColor(0xff141414);
        web = new WebView(this);
        box.addView(web);
        box.setOnApplyWindowInsetsListener((v,i) -> {
            v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(),
                         i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom());
            return i;
        });
        setContentView(box);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        sensors=(SensorManager)getSystemService(SENSOR_SERVICE);
        web.addJavascriptInterface(new Device(),"GXDevice");
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> cb,FileChooserParams params){
                if(pending!=null)pending.onReceiveValue(null);
                pending=cb;
                Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("image/*").addCategory(Intent.CATEGORY_OPENABLE);
                try{startActivityForResult(i,52);}
                catch(ActivityNotFoundException ex){pending=null;cb.onReceiveValue(null);notice("未找到图片选择器");}
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request.isForMainFrame() && request.hasGesture() &&
                    "guanxiang://save/book".equals(request.getUrl().toString())) {
                    Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("application/pdf");
                    intent.putExtra(Intent.EXTRA_TITLE,"Guanxiang-3.3.5.pdf");
                    try {startActivityForResult(intent, 51);}
                    catch (ActivityNotFoundException e) {notice("未找到文件管理器");}
                    return true;
                }
                if (request.isForMainFrame() && request.hasGesture() &&
                    "guanxiang".equals(request.getUrl().getScheme()) &&
                    "share".equals(request.getUrl().getHost())) {
                    String card=request.getUrl().getQueryParameter("text");
                    if (card!=null && card.length()<=3000) {
                        Intent send=new Intent(Intent.ACTION_SEND).setType("text/plain");
                        send.putExtra(Intent.EXTRA_TEXT,card);
                        try {startActivity(Intent.createChooser(send,"分享学习卡"));}
                        catch (ActivityNotFoundException e) {notice("未找到可分享的应用");}
                    }
                    return true;
                }
                if (request.getUrl().toString().startsWith("https://www.bilibili.com/video/")) {
                    try {startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()));}
                    catch (ActivityNotFoundException e) {
                        Toast.makeText(Main.this, "请安装可打开原课链接的浏览器", Toast.LENGTH_SHORT).show();
                    }
                }
                return true;
            }
        });
        if (Build.VERSION.SDK_INT >= 33) Back33.register(this);
        web.loadUrl("file:///android_asset/index.html");
    }

    private void notice(String message) {
        runOnUiThread(() -> Toast.makeText(getApplicationContext(),message,Toast.LENGTH_SHORT).show());
    }
    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request,result,data);
        if(request==52){
            if(pending!=null){
                Uri u=result==RESULT_OK&&data!=null?data.getData():null;
                pending.onReceiveValue(u!=null&&"content".equals(u.getScheme())?new Uri[]{u}:null);
                pending=null;
            }
            return;
        }
        if (request!=51 || result!=RESULT_OK || data==null || data.getData()==null) return;
        new Thread(() -> {
            try (java.io.InputStream in=getAssets().open("Guanxiang-Complete.pdf");
                 java.io.OutputStream out=getContentResolver().openOutputStream(data.getData(),"wt")) {
                if (out==null) throw new java.io.IOException();
                byte[] buf=new byte[65536];
                for (int n;(n=in.read(buf))!=-1;) out.write(buf,0,n);
            } catch (Exception ex) {notice("保存失败，请重选位置");return;}
            notice("已保存完整 PDF");
        }).start();
    }

    @android.annotation.TargetApi(33)
    private static class Back33 {
        static void register(Main activity) {
            activity.getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, activity::handleBack);
        }
    }
    @Override public void onBackPressed() {handleBack();}
    private void handleBack() {
        if (handlingBack) return;
        handlingBack = true;
        web.evaluateJavascript("typeof window.studyBack==='function' && window.studyBack()", result -> {
            handlingBack = false;
            if (!isFinishing() && !isDestroyed() && !"true".equals(result)) moveTaskToBack(true);
        });
    }
}
