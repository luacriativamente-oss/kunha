package app.kunha;

import android.content.res.AssetManager;
import android.net.Uri;
import android.webkit.WebResourceResponse;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URLConnection;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Serves the bundled web app (assets/www) at
 * https://appassets.androidplatform.net/assets/www/... — the same scheme used by
 * androidx.webkit.WebViewAssetLoader, implemented with the framework only.
 * A real https origin keeps localStorage, fetch() to external https APIs and
 * secure-context features (camera, geolocation) working.
 */
final class AssetLoader {
    static final String HOST = "appassets.androidplatform.net";
    static final String PREFIX = "/assets/www/";
    static final String START_URL = "https://" + HOST + PREFIX + "index.html";

    private static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html");
        MIME.put("htm", "text/html");
        MIME.put("js", "text/javascript");
        MIME.put("mjs", "text/javascript");
        MIME.put("css", "text/css");
        MIME.put("json", "application/json");
        MIME.put("webmanifest", "application/manifest+json");
        MIME.put("png", "image/png");
        MIME.put("jpg", "image/jpeg");
        MIME.put("jpeg", "image/jpeg");
        MIME.put("webp", "image/webp");
        MIME.put("gif", "image/gif");
        MIME.put("svg", "image/svg+xml");
        MIME.put("ico", "image/x-icon");
        MIME.put("woff", "font/woff");
        MIME.put("woff2", "font/woff2");
        MIME.put("ttf", "font/ttf");
        MIME.put("txt", "text/plain");
        MIME.put("mp3", "audio/mpeg");
        MIME.put("wav", "audio/wav");
        MIME.put("ogg", "audio/ogg");
        MIME.put("mp4", "video/mp4");
        MIME.put("wasm", "application/wasm");
    }

    private final AssetManager assets;

    AssetLoader(AssetManager assets) {
        this.assets = assets;
    }

    static boolean isLocal(Uri uri) {
        return uri != null && "https".equals(uri.getScheme()) && HOST.equals(uri.getHost());
    }

    /** Returns null for URLs that are not ours (WebView then loads them normally). */
    WebResourceResponse handle(Uri uri) {
        if (!isLocal(uri)) return null;
        String path = uri.getPath();
        if (path == null || !path.startsWith(PREFIX) || path.contains("..")) {
            return notFound();
        }
        String rel = path.substring(PREFIX.length());
        if (rel.isEmpty() || rel.endsWith("/")) rel = rel + "index.html";
        String mime = mimeFor(rel);
        try {
            InputStream in = assets.open("www/" + rel, AssetManager.ACCESS_STREAMING);
            String enc = mime.startsWith("text/") || mime.contains("json") || mime.contains("javascript")
                    || mime.contains("svg") ? "UTF-8" : null;
            WebResourceResponse r = new WebResourceResponse(mime, enc, in);
            Map<String, String> h = new HashMap<>();
            h.put("Cache-Control", "no-cache");
            h.put("X-Content-Type-Options", "nosniff");
            r.setResponseHeaders(h);
            return r;
        } catch (IOException e) {
            return notFound();
        }
    }

    private static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
    }

    private static String mimeFor(String name) {
        int dot = name.lastIndexOf('.');
        String ext = dot >= 0 ? name.substring(dot + 1).toLowerCase(Locale.ROOT) : "";
        String m = MIME.get(ext);
        if (m == null) m = URLConnection.guessContentTypeFromName(name);
        return m != null ? m : "application/octet-stream";
    }
}
