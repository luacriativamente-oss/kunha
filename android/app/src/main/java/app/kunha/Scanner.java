package app.kunha;

import android.Manifest;
import android.app.AppOpsManager;
import android.app.KeyguardManager;
import android.app.admin.DevicePolicyManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.content.pm.Signature;
import android.content.pm.SigningInfo;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.os.Build;
import android.provider.Settings;
import android.text.TextUtils;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

/**
 * On-device "is my phone being spied on?" check. Everything runs locally,
 * nothing is sent anywhere. See android/README.md for what it can and cannot see.
 */
final class Scanner {

    /** App stores we consider "official". com.google.android.packageinstaller is NOT here:
     *  it means the APK was installed by hand (sideloaded). */
    private static final Set<String> STORES = new HashSet<>(Arrays.asList(
            "com.android.vending",               // Google Play
            "com.google.android.feedback",       // Google Play (very old devices)
            "com.sec.android.app.samsungapps",   // Galaxy Store
            "com.huawei.appmarket",              // Huawei AppGallery
            "com.xiaomi.market",                 // Xiaomi GetApps
            "com.xiaomi.mipicks",                // Xiaomi GetApps (newer)
            "com.amazon.venezia",                // Amazon Appstore
            "com.heytap.market",                 // OPPO / realme App Market
            "com.oppo.market",                   // OPPO App Market (older)
            "com.bbk.appstore",                  // vivo App Store
            "org.fdroid.fdroid"                  // F-Droid (open source apps)
    ));

    // Sensitive runtime permissions -> plain Portuguese name
    private static final Map<String, String> PERM_LABEL = new LinkedHashMap<>();
    static {
        initPermLabels();
    }

    @SuppressWarnings("deprecation")
    private static void initPermLabels() {
        PERM_LABEL.put(Manifest.permission.ACCESS_BACKGROUND_LOCATION, "localização em segundo plano");
        PERM_LABEL.put(Manifest.permission.RECORD_AUDIO, "microfone");
        PERM_LABEL.put(Manifest.permission.CAMERA, "câmera");
        PERM_LABEL.put(Manifest.permission.READ_SMS, "SMS");
        PERM_LABEL.put(Manifest.permission.RECEIVE_SMS, "SMS");
        PERM_LABEL.put(Manifest.permission.SEND_SMS, "SMS");
        PERM_LABEL.put(Manifest.permission.RECEIVE_MMS, "SMS");
        PERM_LABEL.put(Manifest.permission.READ_CALL_LOG, "registro de chamadas");
        PERM_LABEL.put(Manifest.permission.PROCESS_OUTGOING_CALLS, "registro de chamadas");
        PERM_LABEL.put(Manifest.permission.READ_CONTACTS, "contatos");
    }

    static final String P_BGLOC = "localização em segundo plano";
    static final String P_MIC = "microfone";
    static final String P_CAM = "câmera";
    static final String P_SMS = "SMS";
    static final String P_CALLS = "registro de chamadas";
    static final String P_CONTACTS = "contatos";
    static final String P_A11Y = "acessibilidade";
    static final String P_ADMIN = "administrador";
    static final String P_NOTIF = "notificações";
    static final String P_USAGE = "uso de apps";
    static final String P_INSTALL = "instalar apps";

    /** Permissions that count as "sensitive" for the risk rules. */
    private static final Set<String> SENSITIVE = new HashSet<>(Arrays.asList(
            P_BGLOC, P_MIC, P_CAM, P_SMS, P_CALLS, P_CONTACTS, P_USAGE));
    /** The ones typical of spy apps (location while closed, microphone, messages, calls). */
    private static final Set<String> STRONG = new HashSet<>(Arrays.asList(
            P_BGLOC, P_MIC, P_SMS, P_CALLS));

    private static final Map<String, String> PERM_REASON = new HashMap<>();
    static {
        PERM_REASON.put(P_BGLOC, "Usa sua localização mesmo fechado");
        PERM_REASON.put(P_MIC, "Pode ligar o microfone");
        PERM_REASON.put(P_CAM, "Pode usar a câmera");
        PERM_REASON.put(P_SMS, "Pode ler ou enviar seus SMS");
        PERM_REASON.put(P_CALLS, "Vê a lista das suas ligações");
        PERM_REASON.put(P_CONTACTS, "Vê seus contatos");
        PERM_REASON.put(P_USAGE, "Vê quais apps você usa e quando");
        PERM_REASON.put(P_INSTALL, "Pode instalar outros apps");
    }

    private static final String[] SU_PATHS = {
            "/system/bin/su", "/system/xbin/su", "/sbin/su", "/su/bin/su", "/system/su",
            "/system/bin/.ext/su", "/system/usr/we-need-root/su", "/data/local/su",
            "/data/local/bin/su", "/data/local/xbin/su", "/system/sd/xbin/su",
            "/system/app/Superuser.apk", "/system/app/SuperSU.apk", "/cache/su", "/dev/su"
    };
    private static final Set<String> ROOT_PKGS = new HashSet<>(Arrays.asList(
            "com.topjohnwu.magisk", "eu.chainfire.supersu", "com.koushikdutta.superuser",
            "com.noshufou.android.su", "com.thirdparty.superuser", "me.weishu.kernelsu"));

    private static volatile Set<String> knownPkgs;
    private static volatile Set<String> knownCerts;

    private final Context ctx;
    private final PackageManager pm;
    private AppOpsManager ops;

    Scanner(Context ctx) {
        this.ctx = ctx.getApplicationContext();
        this.pm = this.ctx.getPackageManager();
    }

    @SuppressWarnings("deprecation")
    JSONObject run() throws JSONException {
        final long t0 = System.currentTimeMillis();
        final String self = ctx.getPackageName();
        loadLists();
        ops = (AppOpsManager) ctx.getSystemService(Context.APP_OPS_SERVICE);

        // ---- special accesses (who has power over the phone) ----
        Set<String> adminPkgs = new HashSet<>();
        JSONArray admins = new JSONArray();
        try {
            DevicePolicyManager dpm = (DevicePolicyManager) ctx.getSystemService(Context.DEVICE_POLICY_SERVICE);
            List<ComponentName> act = dpm != null ? dpm.getActiveAdmins() : null;
            if (act != null) {
                for (ComponentName cn : act) {
                    String p = cn.getPackageName();
                    if (self.equals(p) || !adminPkgs.add(p)) continue;
                    admins.put(new JSONObject().put("pkg", p).put("label", label(p)).put("system", isSystem(p)));
                }
            }
        } catch (Throwable ignored) { }

        Map<String, String> a11y = new LinkedHashMap<>(); // pkg -> service class
        JSONArray accessibility = new JSONArray();
        for (ComponentName cn : components(secure(Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES))) {
            String p = cn.getPackageName();
            if (self.equals(p)) continue;
            String svc = cn.getClassName();
            accessibility.put(new JSONObject().put("pkg", p).put("label", label(p)).put("service", svc));
            if (!a11y.containsKey(p)) a11y.put(p, svc);
        }

        Set<String> listenerPkgs = new LinkedHashSet<>();
        JSONArray listeners = new JSONArray();
        for (ComponentName cn : components(secure("enabled_notification_listeners"))) {
            String p = cn.getPackageName();
            if (self.equals(p) || !listenerPkgs.add(p)) continue;
            listeners.put(new JSONObject().put("pkg", p).put("label", label(p)));
        }

        // ---- packages that show up in the app drawer ----
        Set<String> launchable = new HashSet<>();
        try {
            Intent main = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
            for (ResolveInfo ri : pm.queryIntentActivities(main, 0)) {
                if (ri.activityInfo != null) launchable.add(ri.activityInfo.packageName);
            }
        } catch (Throwable ignored) { }

        // ---- all installed apps ----
        List<PackageInfo> pkgs;
        try {
            pkgs = pm.getInstalledPackages(PackageManager.GET_PERMISSIONS);
        } catch (Throwable t) {
            pkgs = Collections.emptyList();
        }

        JSONArray apps = new JSONArray();
        int alto = 0, medio = 0, checked = 0, unknownSources = 0;
        boolean rootPkg = false;

        for (PackageInfo pi : pkgs) {
            ApplicationInfo ai = pi.applicationInfo;
            if (ai == null) continue;
            String pkg = pi.packageName;
            if (self.equals(pkg)) continue;
            if (ROOT_PKGS.contains(pkg)) rootPkg = true;

            boolean system = (ai.flags & ApplicationInfo.FLAG_SYSTEM) != 0;
            boolean updatedSystem = (ai.flags & ApplicationInfo.FLAG_UPDATED_SYSTEM_APP) != 0;
            boolean isAdmin = adminPkgs.contains(pkg);
            boolean isA11y = a11y.containsKey(pkg);
            boolean isListener = listenerPkgs.contains(pkg);
            boolean role = isAdmin || isA11y || isListener;

            // Factory apps are skipped, except updated ones holding special access.
            if (system && !(updatedSystem && role)) continue;
            checked++;

            // granted permissions
            LinkedHashSet<String> perms = new LinkedHashSet<>();
            boolean reqUsage = false, reqInstall = false;
            String[] req = pi.requestedPermissions;
            int[] flags = pi.requestedPermissionsFlags;
            if (req != null) {
                for (int i = 0; i < req.length; i++) {
                    String p = req[i];
                    if (p == null) continue;
                    boolean granted = flags != null && i < flags.length
                            && (flags[i] & PackageInfo.REQUESTED_PERMISSION_GRANTED) != 0;
                    if (Manifest.permission.PACKAGE_USAGE_STATS.equals(p)) {
                        reqUsage = true;
                    } else if (Manifest.permission.REQUEST_INSTALL_PACKAGES.equals(p)) {
                        reqInstall = true;
                    } else if (granted) {
                        String lbl = PERM_LABEL.get(p);
                        if (lbl != null) perms.add(lbl);
                    }
                }
            }
            if (reqUsage && opAllowed(AppOpsManager.OPSTR_GET_USAGE_STATS, ai.uid, pkg, false)) {
                perms.add(P_USAGE);
            }
            if (reqInstall && Build.VERSION.SDK_INT >= 26
                    && opAllowed("android:request_install_packages", ai.uid, pkg, true)) {
                perms.add(P_INSTALL);
                if (!system) unknownSources++;
            }
            if (isA11y) perms.add(P_A11Y);
            if (isAdmin) perms.add(P_ADMIN);
            if (isListener) perms.add(P_NOTIF);

            String installer = installerOf(pkg);
            boolean fromStore = installer != null && STORES.contains(installer);
            boolean sideloaded = !system && !fromStore;
            boolean hidden = !system && !launchable.contains(pkg);

            int sens = 0;
            boolean strong = false;
            for (String p : perms) {
                if (SENSITIVE.contains(p)) sens++;
                if (STRONG.contains(p)) strong = true;
            }

            boolean knownName = knownPkgs.contains(pkg.toLowerCase(Locale.ROOT));
            boolean knownCert = false;
            if (!knownName && !fromStore && !knownCerts.isEmpty() && (!system || role)) {
                knownCert = certMatches(pkg);
            }
            boolean known = knownName || knownCert;

            String risk = null;
            if (known) {
                risk = "alto";
            } else if ((sideloaded || hidden) && (role || (sens >= 2 && strong))) {
                risk = "alto";
            } else if ((role && !fromStore && !system)
                    || (sideloaded && sens >= 1)
                    || (hidden && sens >= 1 && (!fromStore || strong))) {
                risk = "medio";
            }
            if (risk == null) continue;
            if ("alto".equals(risk)) alto++; else medio++;

            JSONArray reasons = new JSONArray();
            if (knownName) reasons.put("Nome de programa espião conhecido");
            else if (knownCert) reasons.put("Assinatura igual à de programa espião conhecido");
            if (sideloaded) reasons.put("Instalado fora da loja oficial");
            if (hidden) reasons.put("Escondido: não aparece na tela de apps");
            if (isAdmin) reasons.put("Tem controle de administrador do celular");
            if (isA11y) reasons.put("Pode ver e tocar na tela por você (acessibilidade)");
            if (isListener) reasons.put("Pode ler suas notificações e mensagens");
            for (String p : perms) {
                String r = PERM_REASON.get(p);
                if (r != null) reasons.put(r);
            }

            JSONArray permArr = new JSONArray();
            for (String p : perms) permArr.put(p);

            apps.put(new JSONObject()
                    .put("pkg", pkg)
                    .put("label", label(ai))
                    .put("installer", installer == null ? JSONObject.NULL : installer)
                    .put("sideloaded", sideloaded)
                    .put("hidden", hidden)
                    .put("system", system)
                    .put("known", known)
                    .put("perms", permArr)
                    .put("risk", risk)
                    .put("reasons", reasons));
        }

        if (Build.VERSION.SDK_INT < 26) {
            // Before Android 8 "unknown sources" was one global switch.
            unknownSources = secureInt(Settings.Secure.INSTALL_NON_MARKET_APPS) == 1 ? 1 : 0;
        }

        // high risk first
        apps = sortByRisk(apps);

        // ---- device ----
        boolean devOptions = globalInt(Settings.Global.DEVELOPMENT_SETTINGS_ENABLED) == 1;
        boolean adb = globalInt(Settings.Global.ADB_ENABLED) == 1;
        boolean lockSecure = true;
        try {
            KeyguardManager km = (KeyguardManager) ctx.getSystemService(Context.KEYGUARD_SERVICE);
            if (km != null) lockSecure = km.isDeviceSecure();
        } catch (Throwable ignored) { }

        JSONObject device = new JSONObject()
                .put("model", (Build.MANUFACTURER + " " + Build.MODEL).trim())
                .put("android", Build.VERSION.RELEASE)
                .put("sdk", Build.VERSION.SDK_INT)
                .put("securityPatch", Build.VERSION.SECURITY_PATCH == null ? "" : Build.VERSION.SECURITY_PATCH)
                .put("lockSecure", lockSecure)
                .put("devOptions", devOptions)
                .put("adb", adb)
                .put("rootHints", rootPkg || rootHints())
                .put("vpnActive", vpnActive())
                .put("unknownSourcesApps", unknownSources);

        String level;
        if (alto > 0) level = "alto";
        else if (medio > 0 || devOptions || adb || !lockSecure) level = "medio";
        else level = "baixo";

        JSONObject summary = new JSONObject()
                .put("level", level)
                .put("alto", alto)
                .put("medio", medio)
                .put("checkedApps", checked)
                .put("knownList", knownPkgs.size())
                .put("ms", System.currentTimeMillis() - t0);

        return new JSONObject()
                .put("ok", true)
                .put("ts", System.currentTimeMillis())
                .put("device", device)
                .put("admins", admins)
                .put("accessibility", accessibility)
                .put("notificationListeners", listeners)
                .put("apps", apps)
                .put("summary", summary);
    }

    // ------------------------------------------------------------------ helpers

    private static JSONArray sortByRisk(JSONArray in) throws JSONException {
        JSONArray out = new JSONArray();
        for (int pass = 0; pass < 2; pass++) {
            String want = pass == 0 ? "alto" : "medio";
            for (int i = 0; i < in.length(); i++) {
                JSONObject o = in.getJSONObject(i);
                if (want.equals(o.optString("risk"))) out.put(o);
            }
        }
        return out;
    }

    private String secure(String key) {
        try {
            return Settings.Secure.getString(ctx.getContentResolver(), key);
        } catch (Throwable t) {
            return null;
        }
    }

    private int secureInt(String key) {
        try {
            return Settings.Secure.getInt(ctx.getContentResolver(), key, 0);
        } catch (Throwable t) {
            return 0;
        }
    }

    private int globalInt(String key) {
        try {
            return Settings.Global.getInt(ctx.getContentResolver(), key, 0);
        } catch (Throwable t) {
            return 0;
        }
    }

    /** Parses "pkg/.Cls:pkg2/pkg2.Cls" lists used by Settings.Secure. */
    private static List<ComponentName> components(String value) {
        List<ComponentName> out = new ArrayList<>();
        if (TextUtils.isEmpty(value)) return out;
        for (String part : value.split(":")) {
            ComponentName cn = ComponentName.unflattenFromString(part.trim());
            if (cn != null) out.add(cn);
        }
        return out;
    }

    private String label(String pkg) {
        try {
            return label(pm.getApplicationInfo(pkg, 0));
        } catch (Throwable t) {
            return pkg;
        }
    }

    private String label(ApplicationInfo ai) {
        try {
            CharSequence l = pm.getApplicationLabel(ai);
            return l == null ? ai.packageName : l.toString();
        } catch (Throwable t) {
            return ai.packageName;
        }
    }

    private boolean isSystem(String pkg) {
        try {
            return (pm.getApplicationInfo(pkg, 0).flags & ApplicationInfo.FLAG_SYSTEM) != 0;
        } catch (Throwable t) {
            return false;
        }
    }

    @SuppressWarnings("deprecation")
    private String installerOf(String pkg) {
        try {
            if (Build.VERSION.SDK_INT >= 30) {
                return pm.getInstallSourceInfo(pkg).getInstallingPackageName();
            }
            return pm.getInstallerPackageName(pkg);
        } catch (Throwable t) {
            return null;
        }
    }

    /** @param defaultIsDenied for "install unknown apps" MODE_DEFAULT means not allowed. */
    @SuppressWarnings("deprecation")
    private boolean opAllowed(String op, int uid, String pkg, boolean defaultIsDenied) {
        if (ops == null) return false;
        try {
            int mode = Build.VERSION.SDK_INT >= 29
                    ? ops.unsafeCheckOpNoThrow(op, uid, pkg)
                    : ops.checkOpNoThrow(op, uid, pkg);
            if (mode == AppOpsManager.MODE_ALLOWED) return true;
            if (mode == AppOpsManager.MODE_DEFAULT && !defaultIsDenied) {
                // falls back to the permission itself
                return pm.checkPermission(Manifest.permission.PACKAGE_USAGE_STATS, pkg)
                        == PackageManager.PERMISSION_GRANTED;
            }
            return false;
        } catch (Throwable t) {
            return false;
        }
    }

    @SuppressWarnings("deprecation")
    private boolean certMatches(String pkg) {
        try {
            Signature[] sigs;
            if (Build.VERSION.SDK_INT >= 28) {
                PackageInfo pi = pm.getPackageInfo(pkg, PackageManager.GET_SIGNING_CERTIFICATES);
                SigningInfo si = pi.signingInfo;
                if (si == null) return false;
                sigs = si.hasMultipleSigners() ? si.getApkContentsSigners() : si.getSigningCertificateHistory();
            } else {
                PackageInfo pi = pm.getPackageInfo(pkg, PackageManager.GET_SIGNATURES);
                sigs = pi.signatures;
            }
            if (sigs == null) return false;
            MessageDigest md = MessageDigest.getInstance("SHA-1");
            for (Signature s : sigs) {
                byte[] d = md.digest(s.toByteArray());
                StringBuilder sb = new StringBuilder(40);
                for (byte b : d) sb.append(String.format(Locale.ROOT, "%02X", b));
                if (knownCerts.contains(sb.toString())) return true;
            }
        } catch (Throwable ignored) { }
        return false;
    }

    private static boolean rootHints() {
        String tags = Build.TAGS;
        if (tags != null && tags.contains("test-keys")) return true;
        for (String p : SU_PATHS) {
            try {
                if (new File(p).exists()) return true;
            } catch (Throwable ignored) { }
        }
        return false;
    }

    @SuppressWarnings("deprecation")
    private boolean vpnActive() {
        try {
            ConnectivityManager cm = (ConnectivityManager) ctx.getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network active = cm.getActiveNetwork();
            if (active != null) {
                NetworkCapabilities nc = cm.getNetworkCapabilities(active);
                if (nc != null && nc.hasTransport(NetworkCapabilities.TRANSPORT_VPN)) return true;
            }
            for (Network n : cm.getAllNetworks()) {
                NetworkCapabilities nc = cm.getNetworkCapabilities(n);
                if (nc != null && nc.hasTransport(NetworkCapabilities.TRANSPORT_VPN)) return true;
            }
        } catch (Throwable ignored) { }
        return false;
    }

    private void loadLists() {
        if (knownPkgs == null) knownPkgs = readList("stalkerware.txt", false);
        if (knownCerts == null) knownCerts = readList("stalkerware_certs.txt", true);
    }

    private Set<String> readList(String asset, boolean upper) {
        Set<String> out = new HashSet<>();
        try (BufferedReader r = new BufferedReader(
                new InputStreamReader(ctx.getAssets().open(asset), StandardCharsets.UTF_8))) {
            String line;
            while ((line = r.readLine()) != null) {
                line = line.trim();
                if (line.isEmpty() || line.startsWith("#")) continue;
                out.add(upper ? line.toUpperCase(Locale.ROOT) : line.toLowerCase(Locale.ROOT));
            }
        } catch (Throwable ignored) { }
        return out;
    }
}
