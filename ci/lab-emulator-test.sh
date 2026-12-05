#!/usr/bin/env bash
# Instalira Asistent lab na emulator, proverava iscrtavanje i otvaranje preko asistentlab:// linka.
set -x
PKG=com.fianketo.asistentlab
adb install -r lab/asistent-lab-debug.apk
adb logcat -c
adb shell am start -n $PKG/.MainActivity
sleep 15
PID=$(adb shell pidof $PKG | tr -d '\r')
adb forward tcp:9222 localabstract:webview_devtools_remote_$PID
node ci/lab-probe.js; R=$?
adb exec-out screencap -p > lab-screen.png
adb shell input keyevent KEYCODE_HOME; sleep 2
adb shell am start -a android.intent.action.VIEW -d "asistentlab://open"; sleep 4
echo "===== U PRVOM PLANU ====="
adb shell dumpsys activity activities | grep -E "mResumedActivity|topResumedActivity" | head -3
echo "===== LOGCAT ====="
adb logcat -d | grep -iE "Capacitor|chromium|AndroidRuntime|$PKG" | tail -80
exit $R
