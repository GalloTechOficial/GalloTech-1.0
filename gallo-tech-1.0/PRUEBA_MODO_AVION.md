# Protocolo de aceptación: Gallo Tech 1.0 sin internet

**Estado:** preparado; requiere APK/IPA y pruebas en teléfonos reales. No se ha ejecutado en dispositivos.

## Preparación
1. Compilar y firmar una versión de desarrollo Android y otra iOS con dependencias instaladas.
2. Instalar en dos teléfonos de prueba sin datos de producción. Conceder permisos de cámara y archivos.
3. Crear 2 aves fundadoras y 1 cría con padre y madre. Añadir 2 fotografías a cada ave.
4. Exportar un respaldo y guardarlo fuera de la aplicación, en Archivos/almacenamiento externo. Confirmar que el archivo existe y no está vacío.
5. Documentar modelo de teléfono, versión del sistema, hora, espacio disponible y cantidad de registros.

## Ejecución sin señal
1. Activar modo avión y desactivar Wi-Fi y Bluetooth. Verificar ausencia de conexión.
2. Abrir Gallo Tech; consultar los 3 expedientes y sus 6 fotografías.
3. Crear un cuarto ejemplar con una fotografía nueva; modificar una nota y elegir fotografía principal.
4. Cerrar forzosamente la aplicación, reiniciar el teléfono y reabrir manteniendo modo avión.
5. Comprobar persistencia de las 4 aves, genealogía, notas y fotografías.
6. Exportar respaldo sin internet a almacenamiento local mediante el menú Compartir/Guardar.
7. Restaurar ese respaldo desde el archivo local en una instalación vacía de prueba; comprobar conteos y fotografías.
8. Probar archivo JSON alterado y verificar que la restauración se rechaza sin perder datos.
9. Desactivar modo avión; comprobar que no hay diferencias ni duplicaciones por recuperar señal.

## Criterios de aceptación
- Ninguna operación esencial solicita red ni inicio de sesión.
- Registros, genealogías y fotografías sobreviven reinicio y cierre forzoso.
- Respaldo accesible fuera del contenedor de la aplicación.
- Restauración recupera todas las aves, relaciones y fotos; sin duplicados.
- Fallo de archivo corrupto no modifica los datos anteriores.
- No se declara aprobado hasta verificar Android e iOS por separado.

## Riesgos abiertos
- No existe compilación nativa validada en esta entrega.
- La restauración combina SQLite y sistema de archivos, sin atomicidad total frente a apagón repentino.
- Respaldo JSON con fotos en base64 puede consumir memoria elevada; límite provisional 120 MB para importación.
- Respaldo no cifrado: evitar datos personales o confidenciales hasta implementar cifrado autenticado.
- La copia de rescate es local; se debe exportar también fuera del dispositivo.
