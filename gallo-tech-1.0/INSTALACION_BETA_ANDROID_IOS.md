# Preparación de compilaciones beta | Gallo Tech 1.0

## Android (APK de prueba)
Requisitos: Node.js, npm, Java/Android SDK y Android Studio. Con conexión a internet durante preparación para descargar dependencias. No se necesita internet para operar la app ya instalada.

1. Ejecutar `bash scripts/preparar-android.sh`.
2. Abrir el proyecto generado con `npx cap open android`.
3. Seleccionar dispositivo físico o emulador y ejecutar desde Android Studio.
4. Generar APK de depuración con **Build > Build Bundle(s) / APK(s) > Build APK(s)**, o ejecutar `cd android && ./gradlew assembleDebug`.
5. Localizar `android/app/build/outputs/apk/debug/app-debug.apk` si Gradle finaliza correctamente.
6. Instalar en dispositivo de pruebas mediante Android Studio o `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`.
7. Realizar checklist de restauración y prueba en modo avión.

No distribuir un APK de depuración como versión comercial. Para distribución se requiere firma de lanzamiento y gestión segura de claves.

## iPhone (instalación de desarrollo)
Requisitos: Mac, Xcode, cuenta Apple de desarrollo para firma y un iPhone compatible.

1. En Mac ejecutar `bash scripts/preparar-ios.sh`.
2. Abrir proyecto con `npx cap open ios`.
3. En Xcode configurar equipo de firma, Bundle Identifier definitivo y Signing & Capabilities.
4. Conectar iPhone, aceptar confianza y habilitar modo desarrollador si iOS lo solicita.
5. Elegir el iPhone como destino y pulsar Run. Comprobar permisos de cámara/fototeca.
6. Activar modo avión y ejecutar la lista de verificación.

## iPhone (TestFlight para otros probadores)
1. Inscribirse y configurar Apple Developer y App Store Connect.
2. En Xcode seleccionar un destino de archivo y ejecutar **Product > Archive**.
3. Distribuir el archivo a **App Store Connect** desde Organizer.
4. Crear grupo de pruebas en la pestaña TestFlight, asignar compilación e invitar usuarios.
5. Para probadores externos, atender la revisión beta de Apple cuando corresponda.
6. El probador acepta invitación e instala desde la app TestFlight.

TestFlight requiere conectividad para obtener la beta; una vez instalada, Gallo Tech debe operar sin señal para sus funciones locales.

## Estado real de esta entrega
- Se prepararon scripts y guías de compilación; **no se generó un APK ni IPA**.
- `npm install --offline` falló por ausencia de `@capacitor-community/sqlite` en la caché local.
- `npm run build` no pudo completarse sin las dependencias de Vite.
- Pruebas de dominio y esquema SQLite se ejecutaron previamente; la integración nativa aún requiere compilación y pruebas físicas.
