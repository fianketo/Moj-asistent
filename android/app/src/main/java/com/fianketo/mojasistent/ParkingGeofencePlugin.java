package com.fianketo.mojasistent;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import androidx.activity.result.ActivityResult;
import android.database.Cursor;
import android.net.Uri;
import android.provider.ContactsContract;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import com.google.android.gms.location.ActivityRecognition;
import com.google.android.gms.location.ActivityTransition;
import com.google.android.gms.location.ActivityTransitionRequest;
import com.google.android.gms.location.DetectedActivity;
import com.google.android.gms.location.Geofence;
import com.google.android.gms.location.GeofencingClient;
import com.google.android.gms.location.GeofencingRequest;
import com.google.android.gms.location.LocationServices;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Zapamćena parking mesta kao geofence-ovi: kad se korisnik zadrži na mestu (DWELL),
 * GeofenceReceiver šalje obaveštenje da plati parking u toj zoni – i kad je aplikacija zatvorena.
 */
@CapacitorPlugin(
    name = "ParkingGeofence",
    permissions = {
        @Permission(alias = "location", strings = { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION }),
        @Permission(alias = "background", strings = { Manifest.permission.ACCESS_BACKGROUND_LOCATION }),
        @Permission(alias = "activity", strings = { Manifest.permission.ACTIVITY_RECOGNITION }),
        @Permission(alias = "bluetooth", strings = { Manifest.permission.BLUETOOTH_CONNECT }),
        @Permission(alias = "phone", strings = { Manifest.permission.CALL_PHONE })
    }
)
public class ParkingGeofencePlugin extends Plugin {
    static final String PREFS = "parking_geofence";

    static SharedPreferences prefs(Context ctx) {
        return ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static PendingIntent pendingIntent(Context ctx) {
        Intent i = new Intent(ctx, GeofenceReceiver.class);
        i.setAction(GeofenceReceiver.ACTION_GEOFENCE);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) flags |= PendingIntent.FLAG_MUTABLE;
        return PendingIntent.getBroadcast(ctx, 4711, i, flags);
    }

    static PendingIntent activityIntent(Context ctx) {
        Intent i = new Intent(ctx, GeofenceReceiver.class);
        i.setAction(GeofenceReceiver.ACTION_ACTIVITY);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) flags |= PendingIntent.FLAG_MUTABLE;
        return PendingIntent.getBroadcast(ctx, 4712, i, flags);
    }

    static PendingIntent activityUpdatesIntent(Context ctx) {
        Intent i = new Intent(ctx, GeofenceReceiver.class);
        i.setAction(GeofenceReceiver.ACTION_ACTIVITY_UPDATE);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) flags |= PendingIntent.FLAG_MUTABLE;
        return PendingIntent.getBroadcast(ctx, 4713, i, flags);
    }

    static boolean hasActivity(Context ctx) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return true;
        return ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACTIVITY_RECOGNITION) == PackageManager.PERMISSION_GRANTED;
    }

    /** Prati izlazak iz vozila – tada se proverava da li si parkirao u zoni naplate. */
    @SuppressLint("MissingPermission")
    static String registerActivity(Context ctx) {
        try {
            ActivityRecognition.getClient(ctx).removeActivityTransitionUpdates(activityIntent(ctx));
            ActivityRecognition.getClient(ctx).removeActivityUpdates(activityUpdatesIntent(ctx));
            SharedPreferences p = prefs(ctx);
            if (!p.getBoolean("enabled", false)) return "disabled";
            if (!hasActivity(ctx)) return "no_activity_permission";
            List<ActivityTransition> t = new ArrayList<>();
            t.add(new ActivityTransition.Builder().setActivityType(DetectedActivity.IN_VEHICLE).setActivityTransition(ActivityTransition.ACTIVITY_TRANSITION_ENTER).build());
            t.add(new ActivityTransition.Builder().setActivityType(DetectedActivity.IN_VEHICLE).setActivityTransition(ActivityTransition.ACTIVITY_TRANSITION_EXIT).build());
            ActivityRecognition.getClient(ctx).requestActivityTransitionUpdates(new ActivityTransitionRequest(t), activityIntent(ctx))
                .addOnSuccessListener(v -> { p.edit().putString("lastActivityRegister", "ok:" + System.currentTimeMillis()).apply(); GeofenceReceiver.log(p, "praćenje vožnje uključeno"); })
                .addOnFailureListener(e -> { p.edit().putString("lastActivityRegister", "error:" + e.getMessage()).apply(); GeofenceReceiver.log(p, "GREŠKA praćenja vožnje: " + e.getMessage()); });
            // Rezerva: redovna provera kretanja (~30 s) – neki telefoni (Samsung) ne šalju prelaze pouzdano.
            ActivityRecognition.getClient(ctx).requestActivityUpdates(30000, activityUpdatesIntent(ctx))
                .addOnFailureListener(e -> GeofenceReceiver.log(p, "GREŠKA provere kretanja: " + e.getMessage()));
            return "ok";
        } catch (Exception e) {
            return "error:" + e.getMessage();
        }
    }

    static boolean hasFine(Context ctx) {
        return ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    static boolean hasBackground(Context ctx) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.Q) return hasFine(ctx);
        return ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_BACKGROUND_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    /** Registruje sve sačuvane geofence-ove (poziva se i posle restarta telefona). */
    @SuppressLint("MissingPermission")
    static String register(Context ctx) {
        GeofencingClient client = LocationServices.getGeofencingClient(ctx);
        client.removeGeofences(pendingIntent(ctx));
        SharedPreferences p = prefs(ctx);
        if (!p.getBoolean("enabled", false)) return "disabled";
        if (!hasFine(ctx)) return "no_location_permission";
        try {
            JSONArray spots = new JSONArray(p.getString("spots", "[]"));
            int dwellMs = p.getInt("dwellMs", 180000);
            List<Geofence> list = new ArrayList<>();
            for (int k = 0; k < spots.length() && list.size() < 95; k++) {
                JSONObject s = spots.getJSONObject(k);
                list.add(new Geofence.Builder()
                    .setRequestId(s.getString("id"))
                    .setCircularRegion(s.getDouble("lat"), s.getDouble("lng"), (float) s.optDouble("radius", 120))
                    .setExpirationDuration(Geofence.NEVER_EXPIRE)
                    .setTransitionTypes(Geofence.GEOFENCE_TRANSITION_DWELL | Geofence.GEOFENCE_TRANSITION_EXIT)
                    .setLoiteringDelay(dwellMs)
                    .setNotificationResponsiveness(60000)
                    .build());
            }
            if (list.isEmpty()) return "no_spots";
            GeofencingRequest req = new GeofencingRequest.Builder()
                .setInitialTrigger(GeofencingRequest.INITIAL_TRIGGER_DWELL)
                .addGeofences(list)
                .build();
            client.addGeofences(req, pendingIntent(ctx))
                .addOnSuccessListener(v -> p.edit().putString("lastRegister", "ok:" + System.currentTimeMillis()).apply())
                .addOnFailureListener(e -> p.edit().putString("lastRegister", "error:" + e.getMessage()).apply());
            return "registering:" + list.size();
        } catch (Exception e) {
            return "error:" + e.getMessage();
        }
    }

    /** {enabled, spots:[{id,lat,lng,radius,zone,sms}], plate, hours:{wd:[od,do], sat:[od,do], sun:[od,do]|null}, dwellMin} */
    @PluginMethod
    public void configure(PluginCall call) {
        SharedPreferences.Editor e = prefs(getContext()).edit();
        e.putBoolean("enabled", call.getBoolean("enabled", false));
        JSArray spots = call.getArray("spots", new JSArray());
        e.putString("spots", spots.toString());
        e.putString("plate", call.getString("plate", ""));
        JSObject hours = call.getObject("hours", new JSObject());
        e.putString("hours", hours.toString());
        e.putInt("dwellMs", (int) Math.round(call.getDouble("dwellMin", 3.0) * 60000));
        e.putString("city", call.getString("city", ""));
        e.putString("cityZones", call.getObject("cityZones", new JSObject()).toString());
        e.apply();
        JSObject ret = new JSObject();
        ret.put("result", register(getContext()));
        ret.put("activity", registerActivity(getContext()));
        call.resolve(ret);
    }

    /** Dok je parking plaćen u aplikaciji, ne podsećaj. */
    @PluginMethod
    public void setActiveUntil(PluginCall call) {
        prefs(getContext()).edit().putLong("activeUntil", call.getLong("until", 0L)).apply();
        call.resolve();
    }

    /** Probno: ponaša se kao da si se zadržao na mestu `id` (ignoriše radno vreme i pauzu). */
    @PluginMethod
    public void testDwell(PluginCall call) {
        String id = call.getString("id");
        prefs(getContext()).edit().remove("notified_" + id).apply();
        Intent i = new Intent(getContext(), GeofenceReceiver.class);
        i.setAction(GeofenceReceiver.ACTION_TEST);
        i.putExtra("id", id);
        getContext().sendBroadcast(i);
        call.resolve();
    }

    /** Probno: ponaša se kao da si upravo izašao iz auta (ignoriše radno vreme i pauzu). */
    @PluginMethod
    public void testVehicleExit(PluginCall call) {
        prefs(getContext()).edit().putLong("lastAutoNotify", 0).apply();
        Intent i = new Intent(getContext(), GeofenceReceiver.class);
        i.setAction(GeofenceReceiver.ACTION_TEST_EXIT);
        getContext().sendBroadcast(i);
        call.resolve();
    }

    /** Zona naplate na datoj lokaciji (katastar Novog Sada). */
    @PluginMethod
    public void zoneAt(PluginCall call) {
        ZoneLookup.Hit h = ZoneLookup.find(getContext(), call.getDouble("lat", 0.0), call.getDouble("lng", 0.0), call.getDouble("maxM", 30.0));
        JSObject r = new JSObject();
        if (h != null) { r.put("zone", h.zoneKey); r.put("code", h.code); r.put("text", h.text); r.put("dist", h.dist); }
        call.resolve(r);
    }

    /** Upareni Bluetooth uređaji (da korisnik izabere auto). */
    @SuppressLint("MissingPermission")
    @PluginMethod
    public void listBluetooth(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && getPermissionState("bluetooth") != PermissionState.GRANTED) {
            requestPermissionForAlias("bluetooth", call, "afterBluetooth");
            return;
        }
        afterBluetooth(call);
    }

    @SuppressLint("MissingPermission")
    @PermissionCallback
    private void afterBluetooth(PluginCall call) {
        JSObject r = new JSObject();
        JSArray list = new JSArray();
        try {
            android.bluetooth.BluetoothManager bm = (android.bluetooth.BluetoothManager) getContext().getSystemService(Context.BLUETOOTH_SERVICE);
            android.bluetooth.BluetoothAdapter ad = bm == null ? null : bm.getAdapter();
            if (ad != null) {
                for (android.bluetooth.BluetoothDevice d : ad.getBondedDevices()) {
                    JSObject o = new JSObject();
                    o.put("name", d.getName() == null ? d.getAddress() : d.getName());
                    o.put("address", d.getAddress());
                    list.put(o);
                }
            }
            r.put("ok", true);
        } catch (SecurityException e) {
            r.put("ok", false);
            r.put("error", "nema dozvole za Bluetooth");
        }
        r.put("devices", list);
        call.resolve(r);
    }

    /** Brzo biranje: direktan poziv (uz dozvolu za pozive), inače otvori brojčanik sa upisanim brojem. */
    @PluginMethod
    public void call(PluginCall call) {
        if (getPermissionState("phone") != PermissionState.GRANTED && !call.getBoolean("dialOnly", false)) {
            requestPermissionForAlias("phone", call, "afterPhone");
            return;
        }
        doCall(call);
    }

    @PermissionCallback
    private void afterPhone(PluginCall call) { doCall(call); }

    private void doCall(PluginCall call) {
        String num = call.getString("number", "").replaceAll("[^0-9+*#]", "");
        if (num.isEmpty()) { call.reject("nema broja"); return; }
        boolean direct = getPermissionState("phone") == PermissionState.GRANTED && !call.getBoolean("dialOnly", false);
        Intent i = new Intent(direct ? Intent.ACTION_CALL : Intent.ACTION_DIAL, Uri.parse("tel:" + Uri.encode(num)));
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { getContext().startActivity(i); } catch (Exception e) { call.reject(e.getMessage()); return; }
        JSObject r = new JSObject(); r.put("direct", direct); call.resolve(r);
    }

    /** Izbor broja iz imenika (sistemski izbornik – aplikaciji ne treba dozvola za čitanje svih kontakata). */
    @PluginMethod
    public void pickContact(PluginCall call) {
        Intent i = new Intent(Intent.ACTION_PICK, ContactsContract.CommonDataKinds.Phone.CONTENT_URI);
        startActivityForResult(call, i, "afterPickContact");
    }

    @ActivityCallback
    private void afterPickContact(PluginCall call, ActivityResult result) {
        if (call == null) return;
        if (result.getResultCode() != android.app.Activity.RESULT_OK || result.getData() == null || result.getData().getData() == null) { call.reject("otkazano"); return; }
        String[] cols = { ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME, ContactsContract.CommonDataKinds.Phone.NUMBER };
        try (Cursor c = getContext().getContentResolver().query(result.getData().getData(), cols, null, null, null)) {
            if (c != null && c.moveToFirst()) {
                JSObject r = new JSObject(); r.put("name", c.getString(0)); r.put("number", c.getString(1)); call.resolve(r); return;
            }
        } catch (Exception e) { call.reject(e.getMessage()); return; }
        call.reject("kontakt nije pronađen");
    }

    /** Subvencije: praćenje novih objava (isti pozadinski posao kao vazduh i polen). */
    @PluginMethod
    public void subvConfigure(PluginCall call) {
        SharedPreferences.Editor e = prefs(getContext()).edit()
            .putString("subvUrl", call.getString("url", ""))
            .putBoolean("subvOn", call.getBoolean("on", false))
            .putString("subvTags", call.getString("tags", ""));
        if (prefs(getContext()).getString("subvSeen", "").isEmpty())
            e.putString("subvSeen", new java.text.SimpleDateFormat("yyyy-MM-dd'T'HH:mm'Z'", java.util.Locale.US) {{ setTimeZone(java.util.TimeZone.getTimeZone("UTC")); }}.format(new java.util.Date()));
        e.apply();
        try { EnvWorker.schedule(getContext()); } catch (Exception ex) { call.reject(ex.getMessage()); return; }
        call.resolve();
    }

    /** Vazduh i polen: podešavanja upozorenja + pozadinska provera (WorkManager, svaka 2 sata). */
    @PluginMethod
    public void envConfigure(PluginCall call) {
        prefs(getContext()).edit()
            .putString("envUrl", call.getString("url", ""))
            .putInt("envAirAlert", call.getInt("airAlert", 3))
            .putString("envAllergens", call.getString("allergens", ""))
            .putBoolean("envPollenAlert", call.getBoolean("pollenAlert", true))
            .apply();
        try { EnvWorker.schedule(getContext()); } catch (Exception e) { call.reject(e.getMessage()); return; }
        call.resolve();
    }

    /** Vožnja u pozadini: upozorenja na kamere i dok se koriste druge aplikacije. */
    @PluginMethod
    public void driveStart(PluginCall call) {
        if (getPermissionState("location") != PermissionState.GRANTED) { call.reject("Nema dozvole za lokaciju"); return; }
        try { DriveService.start(getContext(), call.getString("url", ""), call.getBoolean("voice", true), call.getBoolean("bubble", false)); }
        catch (Exception e) { call.reject(e.getMessage()); return; }
        call.resolve();
    }

    @PluginMethod
    public void driveStop(PluginCall call) {
        DriveService.stop(getContext());
        call.resolve();
    }

    /** Plutajući prozor: dozvola „Prikaz preko drugih aplikacija“. */
    @PluginMethod
    public void overlayStatus(PluginCall call) {
        JSObject r = new JSObject(); r.put("granted", Build.VERSION.SDK_INT < 23 || android.provider.Settings.canDrawOverlays(getContext())); call.resolve(r);
    }

    @PluginMethod
    public void overlayRequest(PluginCall call) {
        try {
            Intent i = new Intent(android.provider.Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getContext().getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK); getContext().startActivity(i);
        } catch (Exception e) { call.reject(e.getMessage()); return; }
        call.resolve();
    }

    @Override
    protected void handleOnPause() { super.handleOnPause(); DriveService.setAppVisible(false); }

    @Override
    protected void handleOnResume() { super.handleOnResume(); DriveService.setAppVisible(true); }

    @PluginMethod
    public void driveStatus(PluginCall call) {
        JSObject r = new JSObject(); r.put("running", DriveService.running); r.put("country", DriveService.country); r.put("banned", DriveService.inBanned);
        r.put("bannedName", DriveService.inBanned ? DriveService.BANNED.get(DriveService.country) : ""); call.resolve(r);
    }

    @PluginMethod
    public void setCarDevice(PluginCall call) {
        prefs(getContext()).edit().putString("carBt", call.getString("address", "")).putString("carBtName", call.getString("name", "")).apply();
        GeofenceReceiver.log(prefs(getContext()), call.getString("address", "").isEmpty() ? "Bluetooth auta uklonjen" : "Bluetooth auta: " + call.getString("name", ""));
        call.resolve();
    }

    @PluginMethod
    public void status(PluginCall call) {
        SharedPreferences p = prefs(getContext());
        JSObject ret = new JSObject();
        ret.put("activity", hasActivity(getContext()));
        ret.put("carBtName", p.getString("carBtName", ""));
        android.location.LocationManager lm = (android.location.LocationManager) getContext().getSystemService(Context.LOCATION_SERVICE);
        ret.put("gps", lm != null && androidx.core.location.LocationManagerCompat.isLocationEnabled(lm));
        ret.put("lastActivityRegister", p.getString("lastActivityRegister", ""));
        ret.put("location", hasFine(getContext()));
        ret.put("background", hasBackground(getContext()));
        ret.put("enabled", p.getBoolean("enabled", false));
        ret.put("lastRegister", p.getString("lastRegister", ""));
        ret.put("lastEvent", p.getString("lastEvent", ""));
        ret.put("lastParkAt", p.getLong("lastParkAt", 0));
        ret.put("lastParkZone", p.getString("lastParkZone", ""));
        ret.put("lastParkLoc", p.getString("lastParkLoc", ""));
        ret.put("lastVehicle", p.getLong("lastVehicle", 0));
        ret.put("driving", p.getBoolean("driving", false));
        try { ret.put("log", new JSArray(p.getString("log", "[]"))); } catch (Exception ignored) { }
        call.resolve(ret);
    }

    @PluginMethod
    public void requestLocation(PluginCall call) {
        if (getPermissionState("location") == PermissionState.GRANTED) {
            requestBackgroundStep(call);
        } else {
            requestPermissionForAlias("location", call, "afterLocation");
        }
    }

    @PermissionCallback
    private void afterLocation(PluginCall call) {
        if (getPermissionState("location") != PermissionState.GRANTED) {
            JSObject r = new JSObject();
            r.put("location", false);
            r.put("background", false);
            call.resolve(r);
            return;
        }
        requestBackgroundStep(call);
    }

    private void requestBackgroundStep(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && getPermissionState("background") != PermissionState.GRANTED) {
            // Android 11+ ovo otvara ekran gde se bira „Dozvoli uvek“.
            requestPermissionForAlias("background", call, "afterBackground");
        } else {
            afterBackground(call);
        }
    }

    @PermissionCallback
    private void afterBackground(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && getPermissionState("activity") != PermissionState.GRANTED && !call.getBoolean("activityAsked", false)) {
            call.getData().put("activityAsked", true);
            requestPermissionForAlias("activity", call, "afterBackground");
            return;
        }
        register(getContext());
        registerActivity(getContext());
        JSObject r = new JSObject();
        r.put("location", hasFine(getContext()));
        r.put("background", hasBackground(getContext()));
        r.put("activity", hasActivity(getContext()));
        call.resolve(r);
    }
}
