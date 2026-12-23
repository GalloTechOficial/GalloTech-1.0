#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
command -v node >/dev/null || { echo 'Falta Node.js'; exit 1; }
command -v npm >/dev/null || { echo 'Falta npm'; exit 1; }
echo 'Gallo Tech beta Android: instalando dependencias'
npm install
npm test
npm run build
if [ ! -d android ]; then npx cap add android; fi
npx cap sync android
printf '\nProyecto Android listo. Abre Android Studio con: npx cap open android\n'
printf 'En Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s).\n'
printf 'No instalar con datos de producción antes de pasar la matriz de restauración.\n'
