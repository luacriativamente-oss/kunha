package app.kunha;

import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.provider.Settings;
import android.webkit.JavascriptInterface;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Exposed to the web app as window.KunhaNative. Every method returns a String.
 * Methods run on WebView's JavaBridge thread (not the UI thread).
 */
final class KunhaBridge {
    static final String VERSION = "1.0.0";
    static final String PREFS = "kunha";
    static final String PREF_ICON = "icon";
    static final String PREF_SECURE = "secure";

    /** disguise name -> activity-alias class (see AndroidManifest.xml) */
    static final Map<String, String> ICONS = new LinkedHashMap<>();
    static {
        ICONS.put("kunha", "app.kunha.IconKunha");
        ICONS.put("receitas", "app.kunha.IconReceitas");
        ICONS.put("calculadora", "app.kunha.IconCalculadora");
        ICONS.put("tempo", "app.kunha.IconTempo");
        ICONS.put("maquiagem", "app.kunha.IconMaquiagem");
        ICONS.put("notas", "app.kunha.IconNotas");
    }

    private static final Pattern PKG = Pattern.compile("^[A-Za-z][A-Za-z0-9_]*(\\.[A-Za-z0-9_]+)+$");

    private final MainActivity activity;

    KunhaBridge(MainActivity activity) {
        this.activity = activity;
    }

    /** Only our own bundled page may use the bridge (not external pages or frames). */
    private boolean allowed() {
        return activity.isTrustedPage();
    }

    @JavascriptInterface
    public String isNative() {
        return "1";
    }

    @JavascriptInterface
    public String version() {
        return VERSION;
    }

    @JavascriptInterface
    public String scan() {
        if (!allowed()) return "{\"ok\":false,\"error\":\"origem\"}";
        try {
            return new Scanner(activity).run().toString();
        } catch (Throwable t) {
            try {
                return new JSONObject().put("ok", false).put("error", String.valueOf(t.getMessage())).toString();
            } catch (JSONException e) {
                return "{\"ok\":false}";
            }
        }
    }

    @JavascriptInterface
    public String openSettings(String kind, String pkg) {
        if (!allowed()) return "erro";
        String k = kind == null ? "" : kind.trim().toLowerCase(java.util.Locale.ROOT);
        boolean hasPkg = pkg != null && PKG.matcher(pkg).matches();
        boolean ok;
        switch (k) {
            case "app":
                ok = hasPkg && start(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", pkg, null)));
                break;
            case "uninstall":
                ok = hasPkg && start(new Intent(Intent.ACTION_DELETE, Uri.fromParts("package", pkg, null)));
                if (!ok && hasPkg) ok = start(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", pkg, null)));
                break;
            case "admin":
                ok = start(new Intent().setComponent(new ComponentName("com.android.settings",
                        "com.android.settings.Settings$DeviceAdminSettingsActivity")))
                        || start(new Intent().setComponent(new ComponentName("com.android.settings",
                        "com.android.settings.DeviceAdminSettings")))
                        || start(new Intent(Settings.ACTION_SECURITY_SETTINGS));
                break;
            case "accessibility":
                ok = start(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS));
                break;
            case "notifications":
                ok = start(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS));
                break;
            case "usage":
                ok = start(new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS));
                break;
            case "security":
            case "lock":
                ok = start(new Intent(Settings.ACTION_SECURITY_SETTINGS));
                break;
            case "developer":
                ok = start(new Intent(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS));
                break;
            case "location":
                ok = start(new Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS));
                break;
            case "vpn":
                ok = start(new Intent(Settings.ACTION_VPN_SETTINGS));
                break;
            case "apps":
                ok = start(new Intent(Settings.ACTION_APPLICATION_SETTINGS));
                break;
            case "google":
                ok = start(new Intent(Intent.ACTION_VIEW, Uri.parse("https://myaccount.google.com/device-activity")));
                break;
            case "whatsapp":
                ok = launch("com.whatsapp") || launch("com.whatsapp.w4b");
                break;
            default:
                ok = false;
        }
        if (!ok) start(new Intent(Settings.ACTION_SETTINGS));
        return ok ? "ok" : "erro";
    }

    @JavascriptInterface
    public String setIcon(String name) {
        if (!allowed()) return "erro";
        String n = name == null ? "" : name.trim().toLowerCase(java.util.Locale.ROOT);
        if (!ICONS.containsKey(n)) return "erro";
        try {
            applyIcon(activity, n);
            return "ok";
        } catch (Throwable t) {
            return "erro";
        }
    }

    @JavascriptInterface
    public String getIcon() {
        return currentIcon(activity);
    }

    @JavascriptInterface
    public String setSecure(boolean on) {
        if (!allowed()) return "erro";
        activity.setSecure(on);
        return "ok";
    }

    @JavascriptInterface
    public String isSecure() {
        return activity.isSecure() ? "1" : "0";
    }

    /** Used by the injected download shim: saves a file the page generated (base64). */
    @JavascriptInterface
    public String saveFile(String name, String mime, String base64) {
        if (!allowed()) return "erro";
        byte[] data = MainActivity.decodeBase64(base64);
        if (data == null) return "erro";
        String safe = name == null ? "kunha.txt" : name.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "_");
        if (safe.isEmpty()) safe = "kunha.txt";
        activity.saveFile(safe, mime, data);
        return "ok";
    }

    /** navigator.share replacement (WebView has no Web Share API). */
    @JavascriptInterface
    public String share(String title, String text) {
        if (!allowed()) return "erro";
        activity.share(title, text == null ? "" : text);
        return "ok";
    }

    @JavascriptInterface
    public String quickExit() {
        activity.runOnUiThread(activity::quickExit);
        return "ok";
    }

    // ------------------------------------------------------------------ helpers

    private boolean start(Intent i) {
        try {
            activity.startActivity(i);
            return true;
        } catch (ActivityNotFoundException | SecurityException e) {
            return false;
        } catch (Throwable t) {
            return false;
        }
    }

    private boolean launch(String pkg) {
        try {
            Intent i = activity.getPackageManager().getLaunchIntentForPackage(pkg);
            return i != null && start(i);
        } catch (Throwable t) {
            return false;
        }
    }

    static String currentIcon(Context ctx) {
        return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(PREF_ICON, "kunha");
    }

    /** Enables the chosen launcher alias first, then disables the others. */
    static void applyIcon(Context ctx, String name) {
        PackageManager pm = ctx.getPackageManager();
        String pkg = ctx.getPackageName();
        pm.setComponentEnabledSetting(new ComponentName(pkg, ICONS.get(name)),
                PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP);
        for (Map.Entry<String, String> e : ICONS.entrySet()) {
            if (e.getKey().equals(name)) continue;
            pm.setComponentEnabledSetting(new ComponentName(pkg, e.getValue()),
                    PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
        }
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(PREF_ICON, name).apply();
    }
}
