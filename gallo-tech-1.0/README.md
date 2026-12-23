# Gallo Tech 1.0 | Primera entrega técnica

**Estado:** estructura inicial y primera vertical funcional nativa. No es todavía una versión comercial ni un APK/IPA compilado.

## Qué incluye
- Base única TypeScript/Vite para Android y iOS con Capacitor.
- SQLite nativo, esquema versionable de tablas principales y claves foráneas.
- Padrón de aves: alta, edición, consulta, filiación y retiro lógico con controles básicos.
- Galería fotográfica por ave: cámara o galería, selección de imagen principal y eliminación, en directorio privado del teléfono.
- Interfaz móvil inicial «Mi Palenque».
- Código original GalloGen Control conservado íntegramente en `legacy/`.
- Estructuras reservadas para camadas, evaluaciones, sanidad, inventarios, movimientos y sincronización.

- Esquema SQLite también disponible en `database/schema_v1.sql`.
- Pruebas automatizadas en `tests/` y matriz manual en `PRUEBAS_INICIALES.md`.

## Preparación
Requiere Node.js compatible, Android Studio para Android y Mac con Xcode para iOS.

1. `npm install`
2. `npm run build`
3. `npx cap add android` y/o `npx cap add ios`
4. `npx cap sync`
5. `npx cap open android` o `npx cap open ios`
6. Configurar permisos de cámara/fototeca en iOS `Info.plist` (NSCameraUsageDescription y NSPhotoLibraryUsageDescription) antes de probar.

**Importante:** el módulo SQLite inicial es nativo; `npm run dev` muestra un aviso en navegador y no es una demo funcional. La aplicación móvil no requiere internet una vez instalada. Dependencias y herramientas sí requieren conexión durante la preparación. El identificador de paquete es provisional.

## Pendientes antes de una beta
- Ejecutar compilaciones y pruebas en Android/iOS reales; esta entrega no ha sido compilada ni ejecutada en esos sistemas.
- Crear migraciones incrementales, no solo `CREATE TABLE IF NOT EXISTS`.
- Importador validado desde respaldos JSON de GalloGen; **aún no está implementado**.
- Conectar interfaces para camadas, cruces, evaluaciones, sanidad e inventarios.
- Motor de consanguinidad revisado con pruebas de referencia; el algoritmo legado **no se ha trasladado** todavía.
- Respaldo cifrado que incluya SQLite y archivos de imágenes; cifrado de la base en producción.
- Transacciones para archivos + registros, recuperación de fallos y política de imágenes huérfanas.
- Seguridad, borrado lógico, permisos, pruebas de estrés, accesibilidad y sincronización.
- Política de privacidad y revisión de marca antes de publicar.

## Diseño de evolución
Separar UI (`src/main.ts` por ahora), persistencia (`src/data`), dominio (`src/domain`) y capacidades del dispositivo (`src/native`). En siguientes iteraciones, dividir la UI en pantallas y el dominio en servicios verificables. No agregar sensores/IoT al núcleo de 1.0.

## Pruebas locales
- `npm test` (6 casos de reglas de dominio).
- `python -m unittest discover -s tests -p test_schema.py -v` (4 casos de integridad SQLite).

Las 10 pruebas se ejecutaron correctamente en el entorno de desarrollo; no equivalen a pruebas en dispositivos.

## Entrega de expediente y recuperación
Consulta `EXPEDIENTE_Y_MIGRACION.md`. Se agregaron un visor inicial de expediente, transformador de respaldo legado y pruebas unitarias de integridad. **Aún no existe restauración real en la aplicación móvil.**

## Importación, respaldo y restauración (entrega 4)
- `src/data/transfer.ts` implementa inserción real de respaldo legado en SQLite vacío mediante transacción y orden de progenitores.
- Exportación de todas las tablas y fotografías en un JSON con huella SHA-256; se abre el menú nativo para guardar una copia externa.
- Restauración desde JSON con validación, copia local previa, fotos en rutas nuevas y transacción SQLite.
- La interfaz tiene botones para importar legado, exportar y restaurar.
- **Limitaciones:** no cifrado, archivos grandes pueden agotar memoria, restauración no es atómica entre archivos y SQLite frente a pérdida brusca de energía. Requiere pruebas nativas y auditoría antes de producción.
- Consultar `PRUEBA_MODO_AVION.md` para el protocolo de aceptación.

## Cifrado de respaldos (entrega 6)
- Exportación `.gtb` cifrada con AES-256-GCM y derivación PBKDF2-HMAC-SHA256, 310000 iteraciones, sal aleatoria e IV aleatorio.
- Contraseña solicitada al exportar y al restaurar; no se guarda. Si se pierde, no se recupera el respaldo.
- Copia local de rescate antes de restauración cifrada con la misma contraseña suministrada.
- Cinco pruebas de cifrado añadidas. El respaldo cifrado NO cifra la base SQLite activa.
- Guion iPhone: `GUION_PRUEBAS_IPHONE.md`.
- El APK sigue pendiente: faltan Android SDK/Gradle y dependencias npm descargables en este entorno.
