#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
echo '=== GALLO TECH | DIAGNOSTICO PREVIO APK ==='
for command in node npm java; do if command -v "$command" >/dev/null; then echo "OK $command"; else echo "FALTA $command"; fi; done
if [ -d node_modules ]; then echo 'Dependencias: carpeta presente'; else echo 'Dependencias: ejecutar npm install'; fi
if [ -n "${ANDROID_HOME:-}" ] && [ -d "$ANDROID_HOME" ]; then echo "SDK: $ANDROID_HOME"; else echo 'SDK: configurar ANDROID_HOME'; fi
if [ -d android ]; then echo 'Proyecto nativo Android: presente'; else echo 'Proyecto nativo Android: pendiente npx cap add android'; fi
if [ -f android/app/build/outputs/apk/debug/app-debug.apk ]; then echo 'APK debug: presente'; else echo 'APK debug: aun no generado'; fi
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -p 'test_*.py'
