package com.fianketo.mojasistent;

import android.annotation.SuppressLint;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.location.Location;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.ToneGenerator;
import android.os.Build;
import android.os.IBinder;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import androidx.core.app.NotificationCompat;
import com.google.android.gms.location.FusedLocationProviderClient;
import com.google.android.gms.location.LocationCallback;
import com.google.android.gms.location.LocationRequest;
import com.google.android.gms.location.LocationResult;
import com.google.android.gms.location.LocationServices;
import com.google.android.gms.location.Priority;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Vožnja u pozadini: prati GPS i glasom upozorava na FIKSNE kamere za brzinu (OpenStreetMap)
 * i dok koristiš druge aplikacije (navigacija, muzika). Radi kao usluga u prvom planu sa trajnim obaveštenjem.
 */
public class DriveService extends Service {
    static final String CH = "voznja";
    static final int NID = 7201;
    static final String ACTION_STOP = "com.fianketo.mojasistent.DRIVE_STOP";
    static volatile boolean running = false;

    static class Cam { double lat, lon; int lim, dir; }

    private FusedLocationProviderClient fused;
    private LocationCallback cb;
    private final Map<String, List<Cam>> grid = new HashMap<>();
    private int camCount = 0;
    private TextToSpeech tts;
    private boolean ttsOk = false, voice = true;
    private Location last;
    private float speedKmh = 0, heading = -1;
    private final Map<String, Integer> warned = new HashMap<>();
    private String url = "";
    private AudioManager am;
    private AudioFocusRequest focusReq;

    static void start(Context ctx, String url, boolean voice) {
        Intent i = new Intent(ctx, DriveService.class).putExtra("url", url).putExtra("voice", voice);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) ctx.startForegroundService(i); else ctx.startService(i);
    }
    static void stop(Context ctx) { ctx.stopService(new Intent(ctx, DriveService.class)); }

    @Override public IBinder onBind(Intent intent) { return null; }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) { stopSelf(); return START_NOT_STICKY; }
        if (intent != null) { url = intent.getStringExtra("url"); voice = intent.getBooleanExtra("voice", true); }
        Notification n = note("Pokrećem…", "Učitavam kamere za brzinu");
        if (Build.VERSION.SDK_INT >= 29) startForeground(NID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION);
        else startForeground(NID, n);
        if (running) return START_STICKY;
        running = true;
        am = (AudioManager) getSystemService(AUDIO_SERVICE);
        tts = new TextToSpeech(this, status -> {
            if (status != TextToSpeech.SUCCESS) return;
            for (Locale l : new Locale[] { new Locale("sr", "RS"), new Locale("hr", "HR"), new Locale("bs", "BA") }) {
                int r = tts.setLanguage(l);
                if (r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED) { ttsOk = true; break; }
            }
            tts.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ASSISTANCE_NAVIGATION_GUIDANCE).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { }
                @Override public void onDone(String id) { releaseFocus(); }
                @Override public void onError(String id) { releaseFocus(); }
            });
        });
        new Thread(this::loadCams).start();
        startLocation();
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        running = false;
        try { if (fused != null && cb != null) fused.removeLocationUpdates(cb); } catch (Exception ignored) { }
        try { if (tts != null) { tts.stop(); tts.shutdown(); } } catch (Exception ignored) { }
        releaseFocus();
        super.onDestroy();
    }

    // ---------------- kamere: preuzmi (keš 7 dana) i rasporedi u mrežu 0,1°
    private void loadCams() {
        try {
            File f = new File(getFilesDir(), "radari.json");
            String json = null;
            boolean fresh = f.exists() && System.currentTimeMillis() - f.lastModified() < 7L * 24 * 3600 * 1000;
            if (!fresh && url != null && !url.isEmpty()) {
                try {
                    HttpURLConnection con = (HttpURLConnection) new URL(url).openConnection();
                    con.setConnectTimeout(20000); con.setReadTimeout(60000);
                    json = read(con.getInputStream());
                    try (FileOutputStream o = new FileOutputStream(f)) { o.write(json.getBytes("UTF-8")); }
                } catch (Exception e) { json = null; }
            }
            if (json == null && f.exists()) json = read(new FileInputStream(f));
            if (json == null) { update("Kamere nisu dostupne", "Proveri internet – brzina se i dalje prikazuje"); return; }
            JSONObject c = new JSONObject(json).getJSONObject("c");
            Iterator<String> it = c.keys();
            int n = 0;
            while (it.hasNext()) {
                JSONArray pts = c.getJSONArray(it.next());
                for (int i = 0; i < pts.length(); i++) {
                    JSONArray a = pts.getJSONArray(i);
                    Cam cam = new Cam(); cam.lat = a.getInt(0) / 1e5; cam.lon = a.getInt(1) / 1e5; cam.lim = a.getInt(2); cam.dir = a.getInt(3);
                    String k = key(cam.lat, cam.lon);
                    List<Cam> l = grid.get(k); if (l == null) { l = new ArrayList<>(); grid.put(k, l); }
                    l.add(cam); n++;
                }
            }
            camCount = n;
            update("Pratim kamere za brzinu", n + " fiksnih kamera · možeš da koristiš druge aplikacije");
        } catch (Exception e) {
            update("Kamere nisu dostupne", "Greška: " + e.getMessage());
        }
    }
    private static String read(InputStream in) throws Exception {
        ByteArrayOutputStream bo = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n;
        while ((n = in.read(b)) > 0) bo.write(b, 0, n); in.close(); return bo.toString("UTF-8");
    }
    private static String key(double lat, double lon) { return (int) Math.floor(lat * 10) + ":" + (int) Math.floor(lon * 10); }

    // ---------------- lokacija
    @SuppressLint("MissingPermission")
    private void startLocation() {
        fused = LocationServices.getFusedLocationProviderClient(this);
        LocationRequest req = new LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 1000).setMinUpdateIntervalMillis(700).build();
        cb = new LocationCallback() { @Override public void onLocationResult(LocationResult r) { Location l = r.getLastLocation(); if (l != null) onFix(l); } };
        try { fused.requestLocationUpdates(req, cb, Looper.getMainLooper()); }
        catch (Exception e) { update("Nema dozvole za lokaciju", "Dozvoli lokaciju aplikaciji Moj Asistent"); }
    }

    private static double dist(double la1, double lo1, double la2, double lo2) {
        float[] r = new float[1]; Location.distanceBetween(la1, lo1, la2, lo2, r); return r[0];
    }
    private static double bearing(double la1, double lo1, double la2, double lo2) {
        double y = Math.sin(Math.toRadians(lo2 - lo1)) * Math.cos(Math.toRadians(la2));
        double x = Math.cos(Math.toRadians(la1)) * Math.sin(Math.toRadians(la2)) - Math.sin(Math.toRadians(la1)) * Math.cos(Math.toRadians(la2)) * Math.cos(Math.toRadians(lo2 - lo1));
        return (Math.toDegrees(Math.atan2(y, x)) + 360) % 360;
    }
    private static double angDiff(double a, double b) { double d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }

    private void onFix(Location l) {
        float sp = l.hasSpeed() ? l.getSpeed() * 3.6f : -1;
        if (sp < 0 && last != null) { float dt = (l.getTime() - last.getTime()) / 1000f; if (dt > 0) sp = last.distanceTo(l) / dt * 3.6f; }
        if (sp >= 0 && sp < 260) speedKmh = speedKmh == 0 ? sp : speedKmh * 0.35f + sp * 0.65f;
        if (l.hasBearing() && speedKmh > 8) heading = l.getBearing();
        else if (last != null && last.distanceTo(l) > 8 && speedKmh > 8) heading = (float) bearing(last.getLatitude(), last.getLongitude(), l.getLatitude(), l.getLongitude());
        last = l;
        if (camCount == 0) { update(Math.round(speedKmh) + " km/h", "Učitavam kamere…"); return; }

        double look = speedKmh > 90 ? 1500 : 1000, la = l.getLatitude(), lo = l.getLongitude();
        Cam best = null; double bd = 1e9;
        int cy = (int) Math.floor(la * 10), cx = (int) Math.floor(lo * 10);
        for (int dy = -1; dy <= 1; dy++) for (int dx = -1; dx <= 1; dx++) {
            List<Cam> cs = grid.get((cy + dy) + ":" + (cx + dx)); if (cs == null) continue;
            for (Cam c : cs) {
                double d = dist(la, lo, c.lat, c.lon); if (d > look) continue;
                if (heading < 0) { if (d > 400) continue; }
                else {
                    if (angDiff(bearing(la, lo, c.lat, c.lon), heading) > (d < 120 ? 60 : 30)) continue; // mora biti ispred
                    if (c.dir >= 0 && angDiff(heading, (c.dir + 180) % 360) > 70 && angDiff(heading, c.dir) > 70) continue;
                }
                if (d < bd) { bd = d; best = c; }
            }
        }
        if (best == null) { update(Math.round(speedKmh) + " km/h", "Nema kamera ispred · " + camCount + " kamera u bazi"); return; }
        int[] steps = speedKmh > 90 ? new int[] { 1000, 500, 150 } : new int[] { 600, 300, 120 };
        int stage = bd <= steps[2] ? 3 : bd <= steps[1] ? 2 : bd <= steps[0] ? 1 : 0;
        String k = String.format(Locale.US, "%.5f,%.5f", best.lat, best.lon);
        Integer w = warned.get(k); if (w == null) w = 0;
        boolean over = best.lim > 0 && speedKmh > best.lim + 3;
        String distTxt = bd >= 1000 ? String.format(Locale.US, "%.1f km", bd / 1000) : (Math.round(bd / 10) * 10) + " m";
        update((over ? "⚠️ " : "📷 ") + "Kamera za " + distTxt + (best.lim > 0 ? " · ograničenje " + best.lim : ""), Math.round(speedKmh) + " km/h" + (over ? " – USPORI!" : ""));
        if (stage > w) {
            warned.put(k, stage);
            if (warned.size() > 300) warned.clear();
            alert(stage, over, bd, best.lim);
        }
    }

    // ---------------- upozorenje: zvuk + vibracija + glas (muzika/navigacija se privremeno utišaju)
    private void alert(int stage, boolean over, double d, int lim) {
        try {
            ToneGenerator tg = new ToneGenerator(AudioManager.STREAM_NOTIFICATION, 90);
            tg.startTone(over || stage == 3 ? ToneGenerator.TONE_PROP_BEEP2 : ToneGenerator.TONE_PROP_BEEP, 250);
            new android.os.Handler(Looper.getMainLooper()).postDelayed(tg::release, 600);
        } catch (Exception ignored) { }
        try {
            Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
            long[] pat = over ? new long[] { 0, 300, 120, 300, 120, 300 } : new long[] { 0, 200, 100, 200 };
            if (v != null) { if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createWaveform(pat, -1)); else v.vibrate(pat, -1); }
        } catch (Exception ignored) { }
        if (!voice || !ttsOk) return;
        String txt = stage < 3 ? "Kamera za " + (Math.round(d / 50) * 50) + " metara" + (lim > 0 ? ", ograničenje " + lim : "") + (over ? ". Uspori!" : "")
            : (over ? "Uspori!" : null);
        if (txt == null) return;
        requestFocus();
        tts.speak(txt, TextToSpeech.QUEUE_FLUSH, null, "kam" + System.currentTimeMillis());
    }
    private void requestFocus() {
        if (am == null) return;
        if (Build.VERSION.SDK_INT >= 26) {
            focusReq = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK)
                .setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ASSISTANCE_NAVIGATION_GUIDANCE).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build()).build();
            am.requestAudioFocus(focusReq);
        } else am.requestAudioFocus(null, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK);
    }
    private void releaseFocus() {
        try { if (am == null) return; if (Build.VERSION.SDK_INT >= 26 && focusReq != null) am.abandonAudioFocusRequest(focusReq); else am.abandonAudioFocus(null); } catch (Exception ignored) { }
    }

    // ---------------- trajno obaveštenje
    private Notification note(String title, String text) {
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel(CH) == null) {
            NotificationChannel ch = new NotificationChannel(CH, "Vožnja – kamere za brzinu", NotificationManager.IMPORTANCE_LOW);
            ch.setShowBadge(false); nm.createNotificationChannel(ch);
        }
        int fl = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;
        PendingIntent open = PendingIntent.getActivity(this, 7202, getPackageManager().getLaunchIntentForPackage(getPackageName()), fl);
        PendingIntent stop = PendingIntent.getService(this, 7203, new Intent(this, DriveService.class).setAction(ACTION_STOP), fl);
        return new NotificationCompat.Builder(this, CH)
            .setSmallIcon(R.drawable.ic_stat_notify).setColor(0xFF6750A4)
            .setContentTitle("🚗 " + title).setContentText(text)
            .setOngoing(true).setOnlyAlertOnce(true).setCategory(NotificationCompat.CATEGORY_NAVIGATION)
            .setContentIntent(open).addAction(0, "Završi vožnju", stop).build();
    }
    private void update(String title, String text) {
        try { ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).notify(NID, note(title, text)); } catch (Exception ignored) { }
    }
}
