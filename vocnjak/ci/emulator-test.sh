#!/usr/bin/env bash
# Instalira APK za objavu (pokretanje), pa debug (provera iznutra): zakazivanje i obaveštenje kad je aplikacija zatvorena.
set -euo pipefail
PKG=com.fianketo.mojvocnjak
adb install -r moj-vocnjak.apk
adb shell am start -W -n $PKG/.MainActivity
sleep 10
adb shell pidof $PKG || { echo "Verzija za objavu se ugasila"; adb logcat -d | grep -A20 AndroidRuntime; exit 1; }
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell pm grant $PKG android.permission.POST_NOTIFICATIONS
adb logcat -c
adb shell am start -W -n $PKG/.MainActivity
sleep 15
PID=$(adb shell pidof $PKG | tr -d '\r')
adb forward tcp:9222 localabstract:webview_devtools_remote_$PID
adb exec-out screencap -p > ekran.png
node ci/probe.js || { adb logcat -d | grep -iE "Capacitor|chromium|AndroidRuntime" | tail -60; exit 1; }
adb shell dumpsys jobscheduler | grep -q "$PKG/androidx.work" && echo "ok   praćenje prognoze je zakazano" || { echo "LOŠE praćenje prognoze nije zakazano"; exit 1; }
adb exec-out screencap -p > ekran.png
# zatvori aplikaciju (kao kad je sistem ugasi) i sačekaj zakazano obaveštenje
adb shell input keyevent KEYCODE_HOME
sleep 2
adb shell am kill $PKG
sleep 3
echo "PID posle gašenja: $(adb shell pidof $PKG || echo nema)"
sleep 40
adb shell dumpsys notification --noredact > obavestenja.txt
grep -E "android.title=" obavestenja.txt || true
grep -q "Zakazano obaveštenje radi" obavestenja.txt || { echo "ZAKAZANO OBAVEŠTENJE NIJE STIGLO"; adb shell dumpsys alarm | grep -B2 -A4 $PKG | head -60; exit 1; }
echo "OK: obaveštenje je stiglo dok je aplikacija bila zatvorena"
