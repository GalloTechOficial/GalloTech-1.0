# Gallo Tech 1.0 | Guía operativa de compilación APK beta

**Objetivo:** generar un APK de depuración para probar Gallo Tech en Android sin usar datos reales.
**Estado:** instrucciones y script preparados. No se ha producido un APK en este entorno.

## 1. Preparación del equipo
1. Instalar Node.js compatible con Capacitor 8 y npm, Java JDK compatible con Android Gradle Plugin y Android Studio.
2. Desde Android Studio instalar Android SDK, Platform Tools y una plataforma Android compatible.
3. Conectar el equipo a internet durante la descarga inicial de dependencias; la aplicación instalada operará sin internet.
4. Descomprimir `Gallo_Tech_Beta_Android_iPhone_Pruebas.zip` o la entrega más reciente en una carpeta sin caracteres especiales.
5. Abrir terminal en la carpeta `gallo-tech-1.0` (la que contiene `package.json`).

## 2. Construcción automatizada
Ejecutar:

    bash scripts/preparar-android.sh

El script ejecuta `npm install`, pruebas unitarias, `npm run build`, `npx cap add android` (si hace falta) y `npx cap sync android`.

## 3. Construcción manual si el script se detiene
Ejecutar en orden:

    npm install
    npm test
    npm run build
    npx cap add android
    npx cap sync android
    npx cap open android

`npx cap add android` se ejecuta solo la primera vez. Si la carpeta `android/` ya existe, omitir ese comando.

## 4. Generar APK
1. Esperar la sincronización de Gradle en Android Studio.
2. Seleccionar variante `debug` y un dispositivo de prueba.
3. Abrir **Build > Build Bundle(s) / APK(s) > Build APK(s)** (el nombre puede variar según versión).
4. Alternativamente, desde `android/`, ejecutar `./gradlew assembleDebug` en macOS/Linux o `gradlew.bat assembleDebug` en Windows.
5. Comprobar la existencia de `android/app/build/outputs/apk/debug/app-debug.apk`.
6. Instalar con Android Studio o `adb install -r android/app/build/outputs/apk/debug/app-debug.apk`.

## 5. Validación de la beta
- Abrir y registrar dos aves, añadir fotos, crear una cría vinculada a sus padres.
- Activar modo avión y comprobar lectura/escritura y reinicio.
- Exportar respaldo cifrado `.gtb` y guardarlo fuera de la aplicación.
- Restaurar con clave correcta; rechazar clave errónea y respaldo dañado.
- Anotar resultados en `LISTA_VERIFICACION_RESTAURACION.md`.

## 6. Solución de problemas
- **No encuentra Vite/TypeScript:** `npm install` no terminó; revisar red, proxy y versión Node.
- **No encuentra Android SDK:** configurarlo en Android Studio y revisar `ANDROID_HOME`/`local.properties`.
- **Error Gradle/JDK:** comprobar compatibilidad entre Android Studio, Gradle y Java; no forzar versiones al azar.
- **Permiso de cámara:** verificar permisos del sistema y configuración del complemento.
- **APK no aparece:** revisar el error de Gradle; no confundir un ZIP de código con un APK instalable.
- **SQLite no inicia:** revisar registros de Android Studio (Logcat), compatibilidad del plugin y permisos.

## 7. Condiciones antes de distribuir
No publicar ni instalar con datos de producción hasta aprobar restauración, fotografías, modo avión y manejo de interrupciones. La beta debug no está firmada para distribución comercial. Guardar la contraseña de respaldo en lugar seguro: no existe recuperación automática.
