# Estado de la beta Android | Gallo Tech 1.0

## Avances de esta entrega
- Se recuperó el proyecto completo de la última entrega.
- Se intentó instalar dependencias npm para compilar; la descarga terminó por tiempo de espera del servidor de paquetes.
- Se incorporó `scripts/diagnostico-beta.sh` para revisar Node, npm, Java, Android SDK, proyecto nativo y presencia de APK.
- Se añadieron tres pruebas SQLite de rollback ante errores, integridad referencial y preservación genealógica.
- Las 25 pruebas JavaScript y las 7 pruebas SQLite locales finalizaron satisfactoriamente.

## Bloqueos reales
1. No hay SDK de Android/Gradle disponible en este entorno.
2. Las dependencias npm no se pudieron instalar completamente.
3. No hay APK compilado ni prueba física en modo avión.
4. El proceso de recuperación de fotos y SQLite no garantiza atomicidad completa ante pérdida brusca de energía.

## Paso ejecutable en equipo con Android Studio
1. Abrir el ZIP en equipo con acceso a internet.
2. Ejecutar `bash scripts/diagnostico-beta.sh` para registrar requisitos.
3. Ejecutar `bash scripts/preparar-android.sh` para instalar dependencias, compilar y crear el proyecto Android.
4. Abrir Android Studio, compilar `debug` y localizar `android/app/build/outputs/apk/debug/app-debug.apk`.
5. Instalar en dispositivo de pruebas; ejecutar `PRUEBA_MODO_AVION.md` y `LISTA_VERIFICACION_RESTAURACION.md`.
6. Registrar resultados, fallos y modelo del dispositivo antes de autorizar el uso con datos reales.
