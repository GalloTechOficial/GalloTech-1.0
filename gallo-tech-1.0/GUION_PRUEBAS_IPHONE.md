# Guion de pruebas de campo | Gallo Tech beta para iPhone

**Estado:** preparado para ejecución; aún no realizado en iPhone.

## Ficha de ejecución
- Fecha y responsable: ____________________
- Modelo iPhone / versión iOS: ____________________
- Versión de app / número de compilación: ____________________
- Espacio disponible / modo de instalación (Xcode o TestFlight): ____________________
- Resultado de cada caso: Aprobado / Falló / No ejecutado; anotar evidencia (captura y hora).

## Secuencia obligatoria
1. **Instalación:** instalar mediante Xcode o TestFlight; abrir sin fallas; comprobar nombre, icono y permisos.
2. **Primer uso:** crear gallo y gallina fundadores, cada uno con foto de cámara y otra de galería.
3. **Expediente:** registrar cría, asignar ambos padres, editar notas y cambiar fotografía principal.
4. **Persistencia:** cerrar forzosamente la app, reiniciar iPhone y confirmar que siguen los 3 expedientes y 6 fotos.
5. **Sin conexión:** activar modo avión y desactivar Wi-Fi; registrar un cuarto ejemplar, editar su ficha y tomar foto.
6. **Respaldo cifrado:** generar archivo `.gtb` con contraseña de 12 o más caracteres; guardarlo en Archivos > En mi iPhone, no solo en iCloud.
7. **Verificar copia:** abrir Archivos, comprobar nombre y tamaño del archivo; transferir copia a otro medio cuando vuelva la señal.
8. **Clave errónea:** intentar restaurar con contraseña incorrecta; debe fallar sin cambiar ningún registro.
9. **Archivo alterado:** modificar copia de prueba; restauración debe rechazarla sin afectar el padrón.
10. **Restauración:** usar respaldo original y contraseña correcta; confirmar reemplazo, contar ejemplares, revisar padres y fotos.
11. **Recuperación:** reiniciar iPhone en modo avión y verificar que datos y fotografías continúan disponibles.
12. **Denegación de permisos:** revocar cámara/fototeca, comprobar error comprensible y continuidad de consulta de registros.
13. **Almacenamiento:** comprobar comportamiento con poco espacio; no debe mostrar restauración exitosa si hay fallos.
14. **TestFlight:** si se usa, comprobar instalación/actualización de beta sin borrar información local.

## Criterios de rechazo inmediato
- Se pierde una fotografía o vínculo padre-hijo.
- Se aceptan archivos corruptos o contraseña incorrecta.
- La restauración falla y elimina datos preexistentes.
- La app requiere internet para consultar o registrar ejemplares.
- El sistema indica éxito sin haber guardado efectivamente el respaldo externo.

## Resultado final
- [ ] APROBADA para continuar a beta ampliada
- [ ] RECHAZADA; corregir y repetir
- Evidencias y fallos: _______________________________________

**Avisos:** No usar datos reales hasta completar el ensayo. El cifrado protege el archivo `.gtb`, pero la base local permanece sin cifrado en esta etapa. La restauración aún requiere prueba de apagón durante la escritura de fotos y SQLite.
