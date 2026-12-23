# Plan de pruebas Gallo Tech 1.0 (primera versión)

## Pruebas automatizadas ejecutadas
- `node --test tests/domain.test.mjs`: 6 pruebas superadas (genealogía y consistencia de camadas).
- `python -m unittest discover -s tests -p test_schema.py -v`: 4 pruebas superadas (SQLite, integridad, duplicados y relaciones).

## Pruebas móviles pendientes (NO ejecutadas)
| Caso | Procedimiento | Criterio de aceptación |
|---|---|---|
| Instalación | Compilar y abrir en Android/iPhone | Inicio sin fallos |
| Modo avión | Activar modo avión, registrar un ave | Guardado y consulta sin red |
| Persistencia | Cerrar aplicación y reiniciar teléfono | Datos y fotos permanecen |
| Cámara | Tomar foto de ejemplar | Imagen visible en ficha |
| Galería | Elegir foto existente | Se conserva copia privada |
| Varias fotos | Añadir 3 fotos | Las 3 aparecen en galería |
| Foto principal | Seleccionar segunda imagen | Tarjeta muestra segunda imagen |
| Borrado foto | Eliminar foto principal | Se selecciona otra o queda vacía |
| Duplicado | Repetir código de sensor | Registro rechazado |
| Genealogía | Seleccionar ascendiente circular | Operación rechazada |
| Retiro | Retirar ejemplar con descendencia | Se oculta del padrón activo, se preserva historia |
| Almacenamiento | Simular dispositivo con poco espacio | Error controlado, sin corrupción |
| Permisos | Rechazar permiso de cámara | Mensaje comprensible, app utilizable |
| Accesibilidad | Navegar con lector de pantalla | Etiquetas y controles utilizables |
| Respaldo | Exportar e importar DB + fotos | PENDIENTE DE IMPLEMENTAR |

**Bloqueos para beta:** no se ha probado compilación con SDK nativo, ni permisos iOS; cifrado, respaldo, importación del legado, transacciones entre archivos/SQLite y recuperación ante fallos aún requieren desarrollo.
