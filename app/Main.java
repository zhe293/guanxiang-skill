package org.guanxiang.study;
import android.app.*;import android.os.*;import android.view.*;import android.webkit.*;import android.content.*;
public class Main extends Activity {
 public void onCreate(Bundle b){super.onCreate(b);WebView w=new WebView(this);
 android.widget.FrameLayout box=new android.widget.FrameLayout(this);box.setBackgroundColor(0xff141414);box.addView(w);box.setOnApplyWindowInsetsListener((v,i)->{v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());return i;});
 setContentView(box);WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setBuiltInZoomControls(true);s.setDisplayZoomControls(false);
 w.setWebViewClient(new WebViewClient(){public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){if(r.getUrl().toString().startsWith("https://www.bilibili.com/video/"))try{startActivity(new Intent(Intent.ACTION_VIEW,r.getUrl()));}catch(Exception e){}return true;}});
 w.loadUrl("file:///android_asset/index.html");}
}

