package com.fianketo.mojvocnjak;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.work.Constraints;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.NetworkType;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import androidx.work.Worker;
import androidx.work.WorkerParameters;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Na 3 sata uporedi prognozu sa pravilima iz aplikacije i javi: dobar termin, mraz, kiša, isprano, suša.
 *  Računanje je isto kao dogadjaji() u www/app.js; menjati ih zajedno. */
public class PrognozaWorker extends Worker {
    private static final String IME = "prognoza";
    private static final String[] DANI = { "u nedelju", "u ponedeljak", "u utorak", "u sredu", "u četvrtak", "u petak", "u subotu" };

    public PrognozaWorker(@NonNull Context c, @NonNull WorkerParameters p) { super(c, p); }

    static void zakazi(Context c, boolean ukljuci) {
        WorkManager wm = WorkManager.getInstance(c);
        if (!ukljuci) { wm.cancelUniqueWork(IME); return; }
        Constraints u = new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build();
        wm.enqueueUniquePeriodicWork(IME, ExistingPeriodicWorkPolicy.KEEP,
            new PeriodicWorkRequest.Builder(PrognozaWorker.class, 3, TimeUnit.HOURS).setConstraints(u).build());
    }

    @NonNull @Override
    public Result doWork() {
        Context c = getApplicationContext();
        SharedPreferences p = PrognozaPlugin.prefs(c);
        String url = p.getString("url", "");
        int sat = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        if (url.isEmpty() || sat < 7 || sat > 21) return Result.success(); // noću ne budi
        HttpURLConnection con = null;
        try {
            con = (HttpURLConnection) new URL(url).openConnection();
            con.setConnectTimeout(20000); con.setReadTimeout(30000);
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            try (InputStream in = con.getInputStream()) { byte[] b = new byte[8192]; int n; while ((n = in.read(b)) > 0) bo.write(b, 0, n); }
            String sad = new SimpleDateFormat("yyyy-MM-dd'T'HH':00'", Locale.US).format(new Date());
            javi(c, dogadjaji(new JSONObject(bo.toString("UTF-8")).getJSONObject("hourly"), new JSONArray(p.getString("pravila", "[]")), sad), sad);
            return Result.success();
        } catch (Exception e) {
            return getRunAttemptCount() < 3 ? Result.retry() : Result.success();
        } finally { if (con != null) con.disconnect(); }
    }

    // ---------- računanje ----------
    private static double[] niz(JSONObject h, String k) throws JSONException {
        JSONArray a = h.getJSONArray(k), tt = h.getJSONArray("temperature_2m"); int n = 0; while (n < tt.length() && !tt.isNull(n)) n++; // kraj prognoze ume da bude prazan
        double[] r = new double[n];
        for (int i = 0; i < r.length; i++) r[i] = a.isNull(i) ? 0 : a.getDouble(i);
        return r;
    }
    private static double zbir(double[] x, int a, int b) { double z = 0; for (int i = Math.max(0, a); i < Math.min(x.length, b); i++) z += x[i]; return z; }

    private static Calendar dan(String d) {
        Calendar c = Calendar.getInstance(); c.clear();
        c.set(Integer.parseInt(d.substring(0, 4)), Integer.parseInt(d.substring(5, 7)) - 1, Integer.parseInt(d.substring(8, 10)), 12, 0); return c;
    }
    private static String kad(String d, String sad, JSONArray w) throws JSONException {
        long r = Math.round((dan(d).getTimeInMillis() - dan(sad).getTimeInMillis()) / 864e5);
        return (r == 0 ? "danas" : r == 1 ? "sutra" : DANI[dan(d).get(Calendar.DAY_OF_WEEK) - 1]) + (w == null ? "" : " " + w.getInt(0) + "–" + w.getInt(1) + " h");
    }

    private static boolean dobro(double[] T, double[] K, double[] V, double[] B, int p, JSONArray w, JSONObject r) throws JSONException {
        int a = p + w.getInt(0), b = p + w.getInt(1), kp = r.getInt("kp");
        if (b + kp >= T.length) return false;
        for (int i = a; i <= b + kp; i++) if (K[i] > 0.1 || V[i] >= 40) return false;
        for (int i = a; i <= b; i++) if (B[i] > r.getDouble("vetar") || T[i] < r.getDouble("tmin") || T[i] > r.getDouble("tmax")) return false;
        for (int i = b; i <= Math.min(T.length - 1, b + Math.max(16, kp)); i++) if (T[i] < r.getDouble("noc")) return false;
        return true;
    }

    static JSONArray dogadjaji(JSONObject h, JSONArray L, String sad) throws JSONException {
        JSONArray vr = h.getJSONArray("time"), O = new JSONArray();
        double[] T = niz(h, "temperature_2m");
        Map<String, Integer> gde = new HashMap<>(); String[] t = new String[T.length];
        for (int i = 0; i < t.length; i++) { t[i] = vr.getString(i); gde.put(t[i], i); }
        double[] K = niz(h, "precipitation"), V = niz(h, "precipitation_probability"), B = niz(h, "wind_speed_10m");
        String dn = sad.substring(0, 10);
        Integer S = gde.get(sad), P0 = gde.get(dn + "T00:00");
        if (S == null || P0 == null) return O;
        int s = S;
        for (int q = 0; q < L.length(); q++) {
            JSONObject r = L.getJSONObject(q); String tip = r.getString("tip"), od = r.getString("od"), doo = r.getString("do"), nadjen = null; JSONArray w = null; double v = 0;
            boolean uRoku = dn.compareTo(od) >= 0 && dn.compareTo(doo) <= 0;
            if (tip.equals("radi")) {
                double uk = r.getDouble("uk"); if (uk > 0 && zbir(K, s, s + 96) < uk) continue;
                JSONArray sati = r.getJSONArray("sati");
                for (int d = 0; d < 5 && nadjen == null; d++) {
                    int p = P0 + d * 24; if (p >= t.length) break;
                    String D = t[p].substring(0, 10); if (D.compareTo(od) < 0 || D.compareTo(doo) > 0) continue;
                    for (int k = 0; k < sati.length(); k++) if (p + sati.getJSONArray(k).getInt(0) > s && dobro(T, K, V, B, p, sati.getJSONArray(k), r)) { nadjen = D; w = sati.getJSONArray(k); break; }
                }
            } else if (tip.equals("mraz")) {
                v = 99; double prag = r.getDouble("prag");
                for (int i = s; i < Math.min(T.length, s + 48); i++) { String D = t[i].substring(0, 10); if (D.compareTo(od) >= 0 && D.compareTo(doo) <= 0 && T[i] <= prag && T[i] < v) { v = T[i]; nadjen = D; } }
            } else if (uRoku && tip.equals("kisa")) {
                v = zbir(K, s, s + 48); if (v >= r.getDouble("mm")) nadjen = dn;
            } else if (uRoku && tip.equals("isprano")) {
                Integer a = gde.get(od + "T00:00"); if (a != null) { v = zbir(K, a, s); if (v >= r.getDouble("mm")) nadjen = dn; }
            } else if (uRoku && tip.equals("susa")) {
                v = zbir(K, s - 240, s); double m = -99; for (int i = s; i < Math.min(T.length, s + 72); i++) m = Math.max(m, T[i]);
                if (s >= 240 && v < r.getDouble("mm") && zbir(K, s, s + 72) < 5 && m >= 25) nadjen = dn;
            }
            if (nadjen == null) continue;
            String z = r.getString("t").replace("{kad}", kad(nadjen, sad, w)).replace("{v}", String.valueOf((long) Math.floor(v + 0.5)));
            O.put(new JSONObject().put("id", r.getString("id")).put("dan", nadjen).put("w", w == null ? JSONObject.NULL : w).put("naslov", r.getString("n"))
                .put("tekst", z.substring(0, 1).toUpperCase(Locale.ROOT) + z.substring(1)).put("tip", tip).put("tab", r.getString("tab")).put("pauza", r.getInt("pauza")));
        }
        return O;
    }

    // ---------- obaveštenja ----------
    /** Dobar termin se javlja samo za danas i sutra; isto se ne ponavlja dok ne prođe "pauza" dana. */
    static int javi(Context c, JSONArray E, String sad) throws JSONException {
        SharedPreferences p = PrognozaPlugin.prefs(c); SharedPreferences.Editor ed = p.edit(); int n = 0;
        if (!NotificationManagerCompat.from(c).areNotificationsEnabled()) return 0;
        long danas = Math.round(dan(sad).getTimeInMillis() / 864e5);
        for (int i = 0; i < E.length(); i++) {
            JSONObject e = E.getJSONObject(i); String k = "javljeno-" + e.getString("id");
            if (e.getString("tip").equals("radi") && Math.round(dan(e.getString("dan")).getTimeInMillis() / 864e5) - danas > 1) continue;
            if (danas - p.getLong(k, -9999) < e.getInt("pauza")) continue;
            prikazi(c, e); ed.putLong(k, danas); n++;
        }
        ed.apply(); return n;
    }

    private static void prikazi(Context c, JSONObject e) throws JSONException {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel(IME) == null) nm.createNotificationChannel(new NotificationChannel(IME, "Preporuke po prognozi", NotificationManager.IMPORTANCE_HIGH));
        int id = 2000000000 + (e.getString("id").hashCode() & 0xFFFFFF);
        Intent o = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        PendingIntent pi = PendingIntent.getActivity(c, id, o, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        String t = e.getString("tekst");
        try {
            NotificationManagerCompat.from(c).notify(id, new NotificationCompat.Builder(c, IME).setSmallIcon(R.drawable.ic_stat_notify).setColor(0xFF2F6B38)
                .setContentTitle(e.getString("naslov")).setContentText(t).setStyle(new NotificationCompat.BigTextStyle().bigText(t)).setAutoCancel(true).setContentIntent(pi).build());
        } catch (SecurityException ignored) { }
    }
}
