# Lista de verificación de restauración | Gallo Tech 1.0 beta

**Registro de prueba:** Fecha: ______  Dispositivo: ______  Sistema: ______  Versión de compilación: ______  Responsable: ______

## Antes de iniciar
- [ ] Usar dispositivo de pruebas sin información de producción.
- [ ] Confirmar espacio libre suficiente para respaldo y restauración.
- [ ] Crear 3 aves, incluyendo 2 progenitores y una cría; registrar identificadores.
- [ ] Añadir 2 fotografías a cada ave y seleccionar una imagen principal.
- [ ] Registrar al menos una camada y una evaluación si sus interfaces ya están disponibles.
- [ ] Exportar JSON y guardarlo **fuera** del contenedor de la aplicación (Archivos, USB u otro medio).
- [ ] Verificar que el archivo existe y tiene tamaño mayor que cero.
- [ ] Conservar una segunda copia externa antes de probar reemplazos.

## Integridad del respaldo
- [ ] Verificar cantidad de aves, fotografías y registros asociados.
- [ ] Intentar importar un JSON truncado: debe rechazarse.
- [ ] Alterar un campo del JSON sin recalcular SHA-256: debe rechazarse.
- [ ] Alterar datos base64 de una foto: debe rechazarse.
- [ ] Intentar importar versión desconocida: debe rechazarse.
- [ ] Confirmar que un archivo rechazado NO modifica datos existentes.

## Restauración completa
- [ ] Confirmar explícitamente el reemplazo de datos existentes.
- [ ] Verificar generación de copia de rescate antes del cambio.
- [ ] Restaurar respaldo válido.
- [ ] Comparar número de ejemplares y códigos de identificación.
- [ ] Verificar padre y madre de la cría.
- [ ] Verificar cantidad de fotografías y fotografía principal.
- [ ] Verificar que las imágenes se abren sin internet.
- [ ] Cerrar forzosamente la app y reiniciar teléfono.
- [ ] Verificar nuevamente datos y fotografías.
- [ ] Repetir en un segundo teléfono o instalación limpia.

## Resistencia a fallas
- [ ] Rechazar permiso de archivos: no debe alterar la base.
- [ ] Simular falta de espacio: debe reportar error sin borrar el origen.
- [ ] Probar importación duplicada: debe evitar duplicación de registros.
- [ ] Simular interrupción antes de confirmar transacción: conservar datos anteriores.
- [ ] Registrar comportamiento ante apagado inesperado durante restauración (riesgo aún abierto).

## Modo avión
- [ ] Activar modo avión y desactivar Wi-Fi.
- [ ] Registrar ave y foto; editar notas.
- [ ] Exportar copia a Archivos local.
- [ ] Restaurar desde copia local y comprobar genealogía/fotos.
- [ ] Reiniciar y repetir consulta sin señal.

## Resultado
- [ ] APROBADO: todos los criterios esenciales pasan en Android.
- [ ] APROBADO: todos los criterios esenciales pasan en iPhone.
- [ ] RECHAZADO: anotar falla y no usar con datos reales.

**Observaciones:** _______________________________________________

**Nota:** El respaldo actual no está cifrado; la restauración no es completamente atómica entre SQLite y archivos fotográficos. No aprobar beta de producción sin resolver y ensayar estos riesgos.
