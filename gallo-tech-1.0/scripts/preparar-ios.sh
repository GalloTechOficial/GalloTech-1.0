#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [ "$(uname -s)" != 'Darwin' ]; then echo 'La compilación iOS requiere macOS y Xcode'; exit 1; fi
command -v xcodebuild >/dev/null || { echo 'Falta Xcode'; exit 1; }
npm install
npm test
npm run build
if [ ! -d ios ]; then npx cap add ios; fi
npx cap sync ios
python3 - <<'PY'
from pathlib import Path
import plistlib
p=Path('ios/App/App/Info.plist')
if not p.exists():raise SystemExit('Info.plist no encontrado; revisa la plataforma iOS')
with p.open('rb') as f: d=plistlib.load(f)
d['NSCameraUsageDescription']='Gallo Tech utiliza la cámara para registrar fotografías de tus aves.'
d['NSPhotoLibraryUsageDescription']='Gallo Tech permite elegir fotografías de tus aves desde la galería.'
d['NSPhotoLibraryAddUsageDescription']='Gallo Tech puede guardar fotografías del criadero cuando lo solicites.'
with p.open('wb') as f:plistlib.dump(d,f)
print('Permisos de cámara y galería configurados')
PY
printf '\nAbre Xcode con: npx cap open ios\n'
printf 'Configura Signing & Capabilities, selecciona iPhone y pulsa Run.\n'
