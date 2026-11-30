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
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Handler;
import android.provider.Settings;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.widget.LinearLayout;
import android.widget.TextView;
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
    static volatile boolean appVisible = true;
    static DriveService inst;
    static final int GREEN = 0xFF1E8E3E, YELLOW = 0xFFF9AB00, RED = 0xFFD93025;

    static class Cam { double lat, lon; int lim, dir, rb = -1; }

    private FusedLocationProviderClient fused;
    private LocationCallback cb;
    private final Map<String, List<Cam>> grid = new HashMap<>();
    private int camCount = 0;
    private TextToSpeech tts;
    private boolean ttsOk = false, voice = true;
    private Location last;
    private float speedKmh = 0, heading = -1;
    private final Map<String, Integer> warned = new HashMap<>();
    private Map<String, double[]> track = new HashMap<>();
    private final List<double[]> hHist = new ArrayList<>();
    private String url = "";
    // zemlje u kojima su upozorenja na kamere zabranjena (iz radari.json) i trenutna zemlja
    static final Map<String, String> BANNED = new HashMap<>();
    static { BANNED.put("DE", "Nemačka"); BANNED.put("CH", "Švajcarska"); BANNED.put("FR", "Francuska"); BANNED.put("BE", "Belgija");
             BANNED.put("CY", "Kipar"); BANNED.put("MK", "Severna Makedonija"); BANNED.put("LI", "Lihtenštajn"); }
    static volatile String country = ""; static volatile boolean inBanned = false;
    private long geoAt = 0; private Location geoLoc; private volatile boolean geoBusy = false;
    private AudioManager am;
    private AudioFocusRequest focusReq;
    // pištanje (kad je glas isključen) i plutajući prozor
    private boolean bubble = false;
    private final Handler h = new Handler(Looper.getMainLooper());
    private ToneGenerator tone;
    private double curDist = -1; private long curAt = 0; private int curLim = 0, curStage = 0; private boolean curOver = false;
    private long nextBeep = 0;
    private WindowManager wm; private LinearLayout bRoot; private TextView bSign, bTxt; private WindowManager.LayoutParams blp;
    private final Runnable loop = new Runnable() { @Override public void run() { beepTick(); h.postDelayed(this, 60); } };

    /** aplikacija u prvom planu ili spuštena – plutajući prozor se prikazuje samo kad je spuštena */
    static void setAppVisible(boolean v) {
        appVisible = v;
        DriveService d = inst;
        if (d != null) d.h.post(d::syncBubble);
    }

    static void start(Context ctx, String url, boolean voice, boolean bubble) {
        Intent i = new Intent(ctx, DriveService.class).putExtra("url", url).putExtra("voice", voice).putExtra("bubble", bubble);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) ctx.startForegroundService(i); else ctx.startService(i);
    }
    static void stop(Context ctx) { ctx.stopService(new Intent(ctx, DriveService.class)); }

    @Override public IBinder onBind(Intent intent) { return null; }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) { stopSelf(); return START_NOT_STICKY; }
        if (intent != null && intent.hasExtra("voice")) { url = intent.getStringExtra("url"); voice = intent.getBooleanExtra("voice", true); bubble = intent.getBooleanExtra("bubble", false); }
        h.post(this::syncBubble);
        Notification n = note("Pokrećem…", "Učitavam kamere za brzinu");
        if (Build.VERSION.SDK_INT >= 29) startForeground(NID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION);
        else startForeground(NID, n);
        if (running) return START_STICKY;
        running = true; inst = this;
        try { tone = new ToneGenerator(AudioManager.STREAM_MUSIC, 100); } catch (Exception ignored) { }
        h.post(loop);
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
        running = false; inst = null; country = ""; inBanned = false;
        h.removeCallbacksAndMessages(null);
        removeBubble();
        try { if (tone != null) tone.release(); } catch (Exception ignored) { }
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
            JSONObject root = new JSONObject(json), c = root.getJSONObject("c");
            JSONObject bn = root.optJSONObject("banned");
            if (bn != null) { Iterator<String> bi = bn.keys(); while (bi.hasNext()) { String k = bi.next(); BANNED.put(k, bn.optString(k, k)); } }
            Iterator<String> it = c.keys();
            int n = 0;
            while (it.hasNext()) {
                JSONArray pts = c.getJSONArray(it.next());
                for (int i = 0; i < pts.length(); i++) {
                    JSONArray a = pts.getJSONArray(i);
                    Cam cam = new Cam(); cam.lat = a.getInt(0) / 1e5; cam.lon = a.getInt(1) / 1e5; cam.lim = a.getInt(2); cam.dir = a.getInt(3); if (a.length() > 4) cam.rb = a.getInt(4);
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
        LocationRequest req = new LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 1000).setMinUpdateIntervalMillis(500).setMaxUpdateDelayMillis(0).setWaitForAccurateLocation(false).build();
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
    private static double ang180(double a, double b) { double d = Math.abs(a - b) % 180; return d > 90 ? 180 - d : d; }
    private static double angDiff(double a, double b) { double d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }

    private void onFix(Location l) {
        float sp = l.hasSpeed() ? l.getSpeed() * 3.6f : -1;
        if (sp < 0 && last != null) { float dt = (l.getTime() - last.getTime()) / 1000f; if (dt > 0) sp = last.distanceTo(l) / dt * 3.6f; }
        if (sp >= 0 && sp < 260) speedKmh = speedKmh == 0 ? sp : speedKmh * 0.35f + sp * 0.65f;
        if (l.hasBearing() && speedKmh > 8) heading = l.getBearing();
        else if (last != null && last.distanceTo(l) > 8 && speedKmh > 8) heading = (float) bearing(last.getLatitude(), last.getLongitude(), l.getLatitude(), l.getLongitude());
        last = l;
        checkCountry(l);
        if (inBanned) {
            setCur(-1, 0, 0, false);
            update("Upozorenja isključena – " + BANNED.get(country), Math.round(speedKmh) + " km/h · u ovoj zemlji su upozorenja na kamere zabranjena");
            return;
        }
        if (camCount == 0) { setCur(-1, 0, 0, false); update(Math.round(speedKmh) + " km/h", "Učitavam kamere…"); return; }

        // pragovi po VREMENU do kamere (ne samo po metrima) + kompenzacija kašnjenja GPS-a i govora
        double ms = speedKmh / 3.6;
        int[] base = speedKmh > 90 ? new int[] { 1000, 500, 150 } : new int[] { 600, 300, 120 };
        double s1 = Math.max(base[0], ms * 24), s2 = Math.max(base[1], ms * 12), s3 = Math.max(base[2], ms * 5);
        double lead = ms * 2.0; // ~2 s: GPS kasni, glas treba vremena
        double look = s1 + lead + 400, la = l.getLatitude(), lo = l.getLongitude();
        long now = l.getTime() > 0 ? l.getTime() : System.currentTimeMillis();
        Cam best = null; double bd = 1e9;
        Map<String, double[]> seen = new HashMap<>();
        // smer pre ~3 s – da li stvarno skrećeš (krivina) ili ideš pravo (odvojak)
        while (!hHist.isEmpty() && now - hHist.get(0)[0] > 4500) hHist.remove(0);
        if (heading >= 0) hHist.add(new double[] { now, heading });
        double h0 = -1; for (double[] x : hHist) if (now - x[0] >= 2500) { h0 = x[1]; break; }
        int cy = (int) Math.floor(la * 10), cx = (int) Math.floor(lo * 10);
        for (int dy = -1; dy <= 1; dy++) for (int dx = -1; dx <= 1; dx++) {
            List<Cam> cs = grid.get((cy + dy) + ":" + (cx + dx)); if (cs == null) continue;
            for (Cam c : cs) {
                double d = dist(la, lo, c.lat, c.lon); if (d > look) continue;
                String ck = c.lat + "," + c.lon;
                seen.put(ck, new double[] { d, now });
                // 1) približava li se rastojanje (radi i u krivinama, bez obzira na smer GPS-a)
                double[] pv = track.get(ck); boolean closing = false, strong = false, receding = false;
                if (pv != null && now - pv[1] > 300 && now - pv[1] < 8000) {
                    double rate = (pv[0] - d) / ((now - pv[1]) / 1000.0);
                    closing = ms > 3 && rate >= 0.5 * ms;
                    strong = ms > 3 && rate >= 0.8 * ms;
                    receding = rate < -1.5 && d > 40; // već prođena
                }
                if (receding) continue;
                double toCam = bearing(la, lo, c.lat, c.lon);
                boolean ok;
                if (heading < 0) ok = d < 400 && (c.rb < 0 || strong);
                else {
                    double off = angDiff(toCam, heading);
                    boolean dirOk = c.dir < 0 || angDiff(heading, (c.dir + 180) % 360) <= 80 || angDiff(heading, c.dir) <= 80;
                    // bočno odstupanje: kamera na tvom putu je blizu linije kretanja (u krivini malo dalje)
                    boolean lateralOk = d * Math.sin(Math.toRadians(Math.min(off, 90))) <= 30 + d * d / 1000.0;
                    if (c.rb >= 0) {
                        // poznat pravac puta na kome je kamera: mora da se poklapa sa tvojim (sporedni i poprečni putevi otpadaju)
                        double tol = d < 150 ? 40 : 30;
                        // krivina: linija do kamere zaklapa isti ugao sa tvojim smerom i sa putem kod kamere (luk); odvojak to nema
                        boolean arc = closing && h0 >= 0 && ang180(heading, c.rb) < ang180(h0, c.rb) - 2 && off <= 40 && Math.abs(ang180(toCam, c.rb) - off) <= 8 && ang180(heading, c.rb) <= 80;
                        boolean roadOk = ang180(heading, c.rb) <= tol || arc;
                        ok = roadOk && dirOk && lateralOk && (off <= (d < 150 ? 75 : 45) || closing);
                    } else ok = dirOk && lateralOk && (off <= (d < 150 ? 60 : 30) || (strong && off <= 50));
                }
                if (!ok) continue;
                if (d < bd) { bd = d; best = c; }
            }
        }
        track = seen;
        if (best == null) { setCur(-1, 0, 0, false); update(Math.round(speedKmh) + " km/h", "Nema kamera ispred · " + camCount + " kamera u bazi"); return; }
        double de = Math.max(0, bd - lead); // gde ćeš biti kad upozorenje stigne
        int stage = de <= s3 ? 3 : de <= s2 ? 2 : de <= s1 ? 1 : 0;
        String k = String.format(Locale.US, "%.5f,%.5f", best.lat, best.lon);
        Integer w = warned.get(k); if (w == null) w = 0;
        boolean over = best.lim > 0 && speedKmh > best.lim + 3;
        setCur(bd, best.lim, de <= s2 ? 2 : 1, over);
        String distTxt = bd >= 1000 ? String.format(Locale.US, "%.1f km", bd / 1000) : (Math.round(bd / 10) * 10) + " m";
        update((over ? "⚠️ " : "📷 ") + "Kamera za " + distTxt + (best.lim > 0 ? " · ograničenje " + best.lim : ""), Math.round(speedKmh) + " km/h" + (over ? " – USPORI!" : ""));
        if (stage > w) {
            warned.put(k, stage);
            if (warned.size() > 300) warned.clear();
            alert(stage, over, de, best.lim);
        }
    }

    // ---------------- zemlja: na ~1 min ili posle 3 km (Android Geocoder); ulazak u „zabranjenu“ zemlju gasi upozorenja
    private void checkCountry(Location l) {
        long now = System.currentTimeMillis();
        if (geoBusy || !android.location.Geocoder.isPresent()) return;
        if (geoLoc != null && now - geoAt < 60000 && geoLoc.distanceTo(l) < 3000) return;
        geoBusy = true; geoAt = now; geoLoc = l;
        final double la = l.getLatitude(), lo = l.getLongitude();
        new Thread(() -> {
            String cc = null;
            try {
                @SuppressWarnings("deprecation")
                List<android.location.Address> a = new android.location.Geocoder(this, Locale.US).getFromLocation(la, lo, 1);
                if (a != null && !a.isEmpty() && a.get(0).getCountryCode() != null) cc = a.get(0).getCountryCode().toUpperCase(Locale.US);
            } catch (Exception ignored) { }
            final String code = cc;
            h.post(() -> { geoBusy = false; if (code != null) setCountry(code); });
        }).start();
    }
    private void setCountry(String cc) {
        boolean was = inBanned, now = BANNED.containsKey(cc), first = country.isEmpty();
        country = cc; inBanned = now;
        if (now == was && !(first && now)) return;
        String msg = now ? BANNED.get(cc) + ". Upozorenja na kamere su isključena, jer su u ovoj zemlji zabranjena."
                         : "Upozorenja na kamere su ponovo uključena.";
        if (now) { setCur(-1, 0, 0, false); warned.clear(); }
        try {
            Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
            if (v != null) { if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createWaveform(new long[] { 0, 120, 80, 120 }, -1)); else v.vibrate(new long[] { 0, 120, 80, 120 }, -1); }
        } catch (Exception ignored) { }
        if (ttsOk) { requestFocus(); tts.speak(msg, TextToSpeech.QUEUE_FLUSH, null, "zemlja" + System.currentTimeMillis()); }
        else if (tone != null) try { tone.startTone(ToneGenerator.TONE_PROP_ACK, 300); } catch (Exception ignored) { }
    }

    // ---------------- upozorenje: zvuk + vibracija + glas (muzika/navigacija se privremeno utišaju)
    private void alert(int stage, boolean over, double d, int lim) {
        if (voice) try {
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

    private void setCur(double d, int lim, int stage, boolean over) {
        boolean newCam = d >= 0 && (curDist < 0 || d > curDist + 300);
        curDist = d; curAt = System.currentTimeMillis(); curLim = lim; curStage = d < 0 ? 0 : stage; curOver = over;
        if (newCam) nextBeep = 0;
        h.post(this::drawBubble);
    }

    /** „pi … pi .. pi . pipipi“ – što bliže kameri, to brže (samo kad je glas isključen) */
    private void beepTick() {
        if (voice || inBanned || curDist < 0 || tone == null) return;
        double d = Math.max(0, curDist - speedKmh / 3.6 * (System.currentTimeMillis() - curAt) / 1000.0); // između GPS tačaka
        if (System.currentTimeMillis() - curAt > 6000) return; // nema svežeg GPS-a
        long now = System.currentTimeMillis();
        if (now < nextBeep) return;
        long iv = (long) Math.max(140, Math.min(2200, 120 + d * 2.1));
        if (curOver) iv = Math.max(110, iv * 2 / 3);
        try { tone.startTone(curOver ? ToneGenerator.TONE_PROP_BEEP2 : ToneGenerator.TONE_PROP_BEEP, d < 60 ? 70 : 90); } catch (Exception ignored) { }
        nextBeep = now + iv;
    }

    // ---------------- plutajući prozor (preko drugih aplikacija)
    private int dp(float v) { return (int) TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()); }
    private void syncBubble() {
        boolean want = running && bubble && !appVisible && (Build.VERSION.SDK_INT < 23 || Settings.canDrawOverlays(this));
        if (want && bRoot == null) addBubble(); else if (!want && bRoot != null) removeBubble();
    }
    @SuppressLint("ClickableViewAccessibility")
    private void addBubble() {
        try {
            wm = (WindowManager) getSystemService(WINDOW_SERVICE);
            bRoot = new LinearLayout(this); bRoot.setOrientation(LinearLayout.VERTICAL); bRoot.setGravity(Gravity.CENTER_HORIZONTAL);
            bRoot.setPadding(dp(8), dp(8), dp(8), dp(6)); bRoot.setElevation(dp(6));
            bSign = new TextView(this); bSign.setGravity(Gravity.CENTER); bSign.setTextColor(Color.BLACK); bSign.setTypeface(Typeface.DEFAULT_BOLD);
            GradientDrawable sg = new GradientDrawable(); sg.setShape(GradientDrawable.OVAL); sg.setColor(Color.WHITE); sg.setStroke(dp(5), 0xFFD32F2F);
            bSign.setBackground(sg);
            bRoot.addView(bSign, new LinearLayout.LayoutParams(dp(56), dp(56)));
            bTxt = new TextView(this); bTxt.setTextColor(Color.WHITE); bTxt.setTypeface(Typeface.DEFAULT_BOLD); bTxt.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12); bTxt.setGravity(Gravity.CENTER);
            LinearLayout.LayoutParams tl = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT); tl.topMargin = dp(3);
            bRoot.addView(bTxt, tl);
            blp = new WindowManager.LayoutParams(WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.WRAP_CONTENT,
                Build.VERSION.SDK_INT >= 26 ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY : WindowManager.LayoutParams.TYPE_PHONE,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS, PixelFormat.TRANSLUCENT);
            blp.gravity = Gravity.TOP | Gravity.START;
            android.content.SharedPreferences pr = getSharedPreferences("drive_bubble", MODE_PRIVATE);
            blp.x = pr.getInt("x", dp(12)); blp.y = pr.getInt("y", dp(160));
            final float[] st = new float[4]; final boolean[] moved = { false };
            bRoot.setOnTouchListener((v, e) -> {
                switch (e.getAction()) {
                    case MotionEvent.ACTION_DOWN: st[0] = blp.x; st[1] = blp.y; st[2] = e.getRawX(); st[3] = e.getRawY(); moved[0] = false; return true;
                    case MotionEvent.ACTION_MOVE:
                        float dx = e.getRawX() - st[2], dy = e.getRawY() - st[3];
                        if (Math.abs(dx) + Math.abs(dy) > dp(6)) moved[0] = true;
                        blp.x = (int) (st[0] + dx); blp.y = (int) (st[1] + dy);
                        try { wm.updateViewLayout(bRoot, blp); } catch (Exception ignored) { }
                        return true;
                    case MotionEvent.ACTION_UP:
                        if (!moved[0]) { // dodir – otvori aplikaciju
                            Intent li = getPackageManager().getLaunchIntentForPackage(getPackageName());
                            if (li != null) { li.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT); startActivity(li); }
                        } else pr.edit().putInt("x", blp.x).putInt("y", blp.y).apply();
                        return true;
                }
                return false;
            });
            wm.addView(bRoot, blp);
            drawBubble();
        } catch (Exception e) { bRoot = null; }
    }
    private void removeBubble() {
        try { if (bRoot != null && wm != null) wm.removeView(bRoot); } catch (Exception ignored) { }
        bRoot = null;
    }
    private void drawBubble() {
        if (bRoot == null) return;
        int col = curDist < 0 ? GREEN : (curStage >= 2 || curOver) ? RED : YELLOW;
        GradientDrawable bg = new GradientDrawable(); bg.setCornerRadius(dp(22)); bg.setColor(col); bg.setStroke(dp(2), 0x55FFFFFF);
        bRoot.setBackground(bg);
        if (inBanned) {
            GradientDrawable g2 = new GradientDrawable(); g2.setCornerRadius(dp(22)); g2.setColor(0xFF5F6368); bRoot.setBackground(g2);
            bSign.setText(String.valueOf(Math.round(speedKmh))); bSign.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20);
            bTxt.setText("isključeno"); return;
        }
        if (curDist >= 0) {
            bSign.setText(curLim > 0 ? String.valueOf(curLim) : "📷");
            bSign.setTextSize(TypedValue.COMPLEX_UNIT_SP, curLim >= 100 ? 19 : 22);
            bTxt.setText(curDist >= 1000 ? String.format(Locale.US, "%.1f km", curDist / 1000) : (Math.round(curDist / 10) * 10) + " m");
        } else {
            bSign.setText(String.valueOf(Math.round(speedKmh)));
            bSign.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20);
            bTxt.setText("km/h");
        }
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
