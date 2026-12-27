package com.fianketo.mojvocnjak;

import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import org.json.JSONArray;
import org.json.JSONObject;

/** Aplikacija ovde ostavlja adresu prognoze i pravila; PrognozaWorker ih proverava u pozadini. */
@CapacitorPlugin(name = "Prognoza")
public class PrognozaPlugin extends Plugin {
    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("prognoza", Context.MODE_PRIVATE); }

    @PluginMethod
    public void prati(PluginCall call) {
        String url = call.getString("url", "");
        prefs(getContext()).edit().putString("url", url).putString("pravila", call.getString("pravila", "[]")).apply();
        PrognozaWorker.zakazi(getContext(), !url.isEmpty());
        call.resolve();
    }

    /** Za test: isto računanje kao u aplikaciji, nad zadatom prognozom; uz "javi" i prikazuje obaveštenja. */
    @PluginMethod
    public void oceni(PluginCall call) {
        try {
            JSONArray r = PrognozaWorker.dogadjaji(new JSONObject(call.getString("podaci")), new JSONArray(call.getString("pravila")), call.getString("sad"));
            JSObject o = new JSObject();
            o.put("broj", Boolean.TRUE.equals(call.getBoolean("javi", false)) ? PrognozaWorker.javi(getContext(), r, call.getString("sad")) : 0);
            o.put("rezultat", r.toString());
            call.resolve(o);
        } catch (Exception e) { call.reject(String.valueOf(e)); }
    }
}
