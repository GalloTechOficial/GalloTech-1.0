# Gallo Tech 1.0 | Expediente, migración y recuperación

## Expediente individual: diseño
1. Identidad: ID inmutable UUID, criadero, anillo/sensor, nombre, sexo, línea, nacimiento, peso y estado.
2. Archivo fotográfico: múltiples fotos, fecha, foto principal y eliminación controlada. Los archivos permanecen en almacenamiento privado.
3. Genealogía: progenitores, ancestros, descendencia, fuente del dato y advertencias por parentesco desconocido.
4. Reproducción: cruces planeados, camadas, fertilidad, eclosión, supervivencia.
5. Evaluaciones: etapa, uniformidad, decisión y observaciones.
6. Sanidad: consultas, tratamientos, vacunas, alertas y anexos.
7. Alimentación y costos: consumo, inventarios y movimientos.
8. Auditoría: autor, fecha, tipo de cambio y sincronización futura.

**Implementación actual:** pantalla de consulta con identidad, padres, notas y fotografías. Las secciones históricas muestran estado pendiente; todavía no consultan sus tablas.

## Migración de GalloGen Control (plan aprobado para desarrollo)
1. Exportar un JSON original y conservar una copia inmutable fuera del teléfono.
2. Leer `data` del respaldo o un objeto plano con `aves`, `libreta`, `crucesPlaneados`, `evaluaciones`.
3. Ejecutar prevalidación sin escribir: tipos, IDs, sensores, referencias, ciclos y conteos.
4. Generar UUID nuevos y tabla temporal de equivalencias entre IDs legados y nuevos.
5. Convertir `aves`, `libreta` a `camadas`, `crucesPlaneados` a `cruces`, y `evaluaciones`.
6. Mostrar informe de cantidades, advertencias y errores; bloquear importación ante errores.
7. Crear respaldo del destino y usar transacción SQLite para insertar registros en orden de dependencia (fundadores antes que descendientes).
8. Comprobar claves foráneas y conteos; confirmar transacción solo si todo es consistente.
9. Mantener archivo original y bitácora de migración para trazabilidad; comparar muestra de expedientes.
10. Solo después de validar, permitir operación normal en el destino.

**Estado:** se implementó el transformador y prevalidación `src/domain/migracion.mjs`. No está conectado todavía a SQLite ni a un botón de importación; la transacción, ordenamiento topológico y migración real siguen pendientes. Los datos originales de ejemplo no se insertan automáticamente.

## Respaldo y recuperación
Formato propuesto `gallotech-backup` v1: fecha, datos, fotografías con bytes base64 y huella SHA-256 del contenido serializado. El módulo `src/domain/respaldo.mjs` crea y valida paquetes en memoria, y exige confirmación de reemplazo si existen datos.

**Importante:** SHA-256 detecta alteraciones accidentales, no autentica al autor ni cifra el respaldo. Antes de producción: cifrado autenticado, claves protegidas, límites de tamaño, validación exhaustiva de rutas/archivos, archivo exportable, lectura de fotos reales, restauración en área temporal, respaldo previo, escritura transaccional y conmutación atómica.

## Matriz de recuperación para pruebas en dispositivos
- Respaldo vacío y con 1, 100 y 5,000 aves.
- Fotografías múltiples y fotos faltantes/corruptas.
- Archivo truncado, hash modificado y versión desconocida.
- Restauración en dispositivo vacío y en dispositivo con datos.
- Interrupción de energía durante preparación y aplicación.
- Espacio insuficiente y permiso de archivos denegado.
- Importación repetida y detección de duplicados.
- Comparación de conteos, genealogías y fotos antes/después.
- Exportación sin cobertura y traslado del archivo a otro teléfono.

Criterio de aceptación: no perder datos preexistentes en un fallo; mostrar resultado verificable; preservar genealogías y fotos; no afirmar éxito antes de finalizar la restauración.
