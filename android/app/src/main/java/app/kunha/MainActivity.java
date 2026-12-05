package app.kunha;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.PermissionRequest;
import android.webkit.ServiceWorkerClient;
import android.webkit.ServiceWorkerController;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class MainActivity extends Activity {

    private static final int REQ_FILE = 10;
    private static final int REQ_SAVE = 11;
    private static final int PERM_GEO = 20;
    private static final int PERM_MEDIA = 21;
    private static final long MAX_SAVE_BYTES = 50L * 1024 * 1024;

    /** Small shim injected after each page load:
     *  - <a download href="blob:..."> (exporting evidence) -> native "save as" dialog
     *  - navigator.share (missing in WebView) -> Android share sheet */
    private static final String SHIM = "(function(){if(window.__kunhaShim||!window.KunhaNative)return;window.__kunhaShim=1;"
            + "var N=window.KunhaNative,P=HTMLAnchorElement.prototype,oc=P.click;"
            + "function dl(a){var h=a.href||'';if(!a.hasAttribute('download')||(h.indexOf('blob:')&&h.indexOf('data:')))return false;"
            + "var n=a.getAttribute('download')||'kunha.txt';fetch(h).then(function(r){return r.blob()}).then(function(b){"
            + "var f=new FileReader();f.onload=function(){var s=String(f.result);N.saveFile(n,b.type||'application/octet-stream',s.slice(s.indexOf(',')+1))};"
            + "f.readAsDataURL(b)}).catch(function(){});return true}"
            + "P.click=function(){if(dl(this))return;return oc.apply(this,arguments)};"
            + "document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[download]');"
            + "if(a&&dl(a))e.preventDefault()},true);"
            + "if(!navigator.share){try{navigator.share=function(d){d=d||{};"
            + "N.share(d.title||'',[d.text,d.url].filter(Boolean).join('\\n'));return Promise.resolve()}}catch(e){}}"
            + "})();";

    private WebView web;
    private AssetLoader loader;
    private volatile String pageUrl = "";
    private volatile boolean secure = true;

    private ValueCallback<Uri[]> fileCallback;
    private GeolocationPermissions.Callback geoCallback;
    private String geoOrigin;
    private PermissionRequest mediaRequest;
    private byte[] pendingSave;

    @Override
    @SuppressWarnings("deprecation")
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        SharedPreferences prefs = getSharedPreferences(KunhaBridge.PREFS, MODE_PRIVATE);
        applySecure(prefs.getBoolean(KunhaBridge.PREF_SECURE, true));

        loader = new AssetLoader(getAssets());
        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setGeolocationEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setSupportMultipleWindows(false);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setSaveFormData(false);
        CookieManager.getInstance().setAcceptCookie(true);

        // Service workers are not needed (files are inside the APK), but if one
        // registers it must also be served from the bundled assets.
        try {
            ServiceWorkerController.getInstance().setServiceWorkerClient(new ServiceWorkerClient() {
                @Override
                public WebResourceResponse shouldInterceptRequest(WebResourceRequest request) {
                    return loader.handle(request.getUrl());
                }
            });
        } catch (Throwable ignored) { }

        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        web.addJavascriptInterface(new KunhaBridge(this), "KunhaNative");

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        }
        if (web.getUrl() == null) {
            pageUrl = AssetLoader.START_URL;
            web.loadUrl(AssetLoader.START_URL);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (web != null) web.saveState(outState);
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onPause() {
        if (web != null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.removeJavascriptInterface("KunhaNative");
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    // ------------------------------------------------------------------ bridge support

    boolean isTrustedPage() {
        try {
            return AssetLoader.isLocal(Uri.parse(pageUrl));
        } catch (Throwable t) {
            return false;
        }
    }

    boolean isSecure() {
        return secure;
    }

    void setSecure(final boolean on) {
        getSharedPreferences(KunhaBridge.PREFS, MODE_PRIVATE).edit().putBoolean(KunhaBridge.PREF_SECURE, on).apply();
        runOnUiThread(() -> applySecure(on));
    }

    private void applySecure(boolean on) {
        secure = on;
        if (on) {
            getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
        } else {
            getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
        }
    }

    void quickExit() {
        try {
            if (web != null) {
                web.stopLoading();
                web.loadUrl("about:blank");
            }
        } catch (Throwable ignored) { }
        finishAndRemoveTask();
    }

    void saveFile(final String name, final String mime, final byte[] data) {
        runOnUiThread(() -> {
            pendingSave = data;
            Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(mime == null || mime.isEmpty() ? "application/octet-stream" : mime)
                    .putExtra(Intent.EXTRA_TITLE, name);
            try {
                startActivityForResult(i, REQ_SAVE);
            } catch (ActivityNotFoundException e) {
                pendingSave = null;
                Toast.makeText(this, R.string.no_app, Toast.LENGTH_SHORT).show();
            }
        });
    }

    void share(final String title, final String text) {
        runOnUiThread(() -> {
            Intent send = new Intent(Intent.ACTION_SEND).setType("text/plain")
                    .putExtra(Intent.EXTRA_TEXT, text);
            if (title != null && !title.isEmpty()) send.putExtra(Intent.EXTRA_SUBJECT, title);
            try {
                startActivity(Intent.createChooser(send, title));
            } catch (ActivityNotFoundException ignored) { }
        });
    }

    static byte[] decodeBase64(String b64) {
        if (b64 == null) return null;
        if (b64.length() > MAX_SAVE_BYTES * 4 / 3 + 8) return null;
        try {
            return Base64.decode(b64, Base64.DEFAULT);
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    // ------------------------------------------------------------------ links

    /** true = handled outside the WebView */
    private boolean openExternal(Uri uri) {
        if (uri == null) return true;
        if (AssetLoader.isLocal(uri)) return false;
        String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase(Locale.ROOT);
        if (scheme.equals("about") || scheme.equals("blob") || scheme.equals("data") || scheme.equals("javascript")) {
            return !scheme.equals("about");
        }
        try {
            Intent i;
            if (scheme.equals("intent")) {
                i = Intent.parseUri(uri.toString(), Intent.URI_INTENT_SCHEME);
                i.addCategory(Intent.CATEGORY_BROWSABLE);
                i.setComponent(null);
                i.setSelector(null);
                try {
                    startActivity(i);
                } catch (ActivityNotFoundException e) {
                    String fb = i.getStringExtra("browser_fallback_url");
                    if (fb != null && fb.startsWith("https://")) {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(fb)));
                    }
                }
                return true;
            }
            if (scheme.equals("mailto")) {
                i = new Intent(Intent.ACTION_SENDTO, uri);
            } else {
                // sms:, tel:, https://wa.me, geo:, whatsapp:, any other http(s) site
                i = new Intent(Intent.ACTION_VIEW, uri);
            }
            if (scheme.equals("http") || scheme.equals("https")) i.addCategory(Intent.CATEGORY_BROWSABLE);
            startActivity(i);
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, R.string.no_app, Toast.LENGTH_SHORT).show();
        } catch (Throwable ignored) { }
        return true;
    }

    private final class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return openExternal(request.getUrl());
        }

        @Override
        @SuppressWarnings("deprecation")
        public boolean shouldOverrideUrlLoading(WebView view, String url) {
            return openExternal(Uri.parse(url));
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            return loader.handle(request.getUrl());
        }

        @Override
        public void onPageStarted(WebView view, String url, android.graphics.Bitmap favicon) {
            pageUrl = url == null ? "" : url;
            super.onPageStarted(view, url, favicon);
        }

        @Override
        public void doUpdateVisitedHistory(WebView view, String url, boolean isReload) {
            pageUrl = url == null ? "" : url;
            super.doUpdateVisitedHistory(view, url, isReload);
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            pageUrl = url == null ? "" : url;
            if (isTrustedPage()) view.evaluateJavascript(SHIM, null);
            super.onPageFinished(view, url);
        }

        @Override
        public boolean onRenderProcessGone(WebView view, android.webkit.RenderProcessGoneDetail detail) {
            // The page crashed or was killed to free memory: rebuild instead of crashing the app.
            if (web == view) {
                web = null;
                try {
                    ((android.view.ViewGroup) view.getParent()).removeView(view);
                } catch (Throwable ignored) { }
                view.destroy();
                recreate();
            }
            return true;
        }
    }

    // ------------------------------------------------------------------ permissions, files

    private final class Chrome extends WebChromeClient {
        @Override
        public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
            if (!AssetLoader.isLocal(Uri.parse(origin == null ? "" : origin))) {
                callback.invoke(origin, false, false);
                return;
            }
            if (has(Manifest.permission.ACCESS_FINE_LOCATION) || has(Manifest.permission.ACCESS_COARSE_LOCATION)) {
                callback.invoke(origin, true, false);
                return;
            }
            geoOrigin = origin;
            geoCallback = callback;
            requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION,
                    Manifest.permission.ACCESS_COARSE_LOCATION}, PERM_GEO);
        }

        @Override
        public void onGeolocationPermissionsHidePrompt() {
            geoCallback = null;
        }

        @Override
        public void onPermissionRequest(PermissionRequest request) {
            if (!AssetLoader.isLocal(request.getOrigin())) {
                request.deny();
                return;
            }
            List<String> need = new ArrayList<>();
            for (String r : request.getResources()) {
                if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(r) && !has(Manifest.permission.CAMERA)) {
                    need.add(Manifest.permission.CAMERA);
                } else if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r) && !has(Manifest.permission.RECORD_AUDIO)) {
                    need.add(Manifest.permission.RECORD_AUDIO);
                }
            }
            if (need.isEmpty()) {
                grantMedia(request);
            } else {
                if (mediaRequest != null) mediaRequest.deny();
                mediaRequest = request;
                requestPermissions(need.toArray(new String[0]), PERM_MEDIA);
            }
        }

        @Override
        public void onPermissionRequestCanceled(PermissionRequest request) {
            if (mediaRequest == request) mediaRequest = null;
        }

        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            if (fileCallback != null) fileCallback.onReceiveValue(null);
            fileCallback = callback;
            try {
                Intent i = params.createIntent();
                if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                    i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                }
                startActivityForResult(Intent.createChooser(i, getString(R.string.choose_file)), REQ_FILE);
                return true;
            } catch (Throwable t) {
                fileCallback = null;
                return false;
            }
        }
    }

    /** Grants only the media types whose Android permission is held. */
    private void grantMedia(PermissionRequest request) {
        List<String> ok = new ArrayList<>();
        for (String r : request.getResources()) {
            if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(r) && has(Manifest.permission.CAMERA)) ok.add(r);
            else if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r) && has(Manifest.permission.RECORD_AUDIO)) ok.add(r);
        }
        if (ok.isEmpty()) request.deny();
        else request.grant(ok.toArray(new String[0]));
    }

    private boolean has(String perm) {
        return checkSelfPermission(perm) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == PERM_GEO && geoCallback != null) {
            boolean granted = has(Manifest.permission.ACCESS_FINE_LOCATION) || has(Manifest.permission.ACCESS_COARSE_LOCATION);
            geoCallback.invoke(geoOrigin, granted, false);
            geoCallback = null;
        } else if (requestCode == PERM_MEDIA && mediaRequest != null) {
            grantMedia(mediaRequest);
            mediaRequest = null;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE) {
            if (fileCallback == null) return;
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null) {
                ClipData clip = data.getClipData();
                if (clip != null && clip.getItemCount() > 0) {
                    result = new Uri[clip.getItemCount()];
                    for (int i = 0; i < clip.getItemCount(); i++) result[i] = clip.getItemAt(i).getUri();
                } else if (data.getData() != null) {
                    result = new Uri[]{data.getData()};
                }
            }
            fileCallback.onReceiveValue(result);
            fileCallback = null;
        } else if (requestCode == REQ_SAVE) {
            byte[] bytes = pendingSave;
            pendingSave = null;
            if (resultCode != RESULT_OK || data == null || data.getData() == null || bytes == null) return;
            try (OutputStream out = getContentResolver().openOutputStream(data.getData())) {
                if (out != null) out.write(bytes);
            } catch (Throwable t) {
                Toast.makeText(this, R.string.save_error, Toast.LENGTH_SHORT).show();
            }
        }
    }
}
