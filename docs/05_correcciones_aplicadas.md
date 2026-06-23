# Correcciones aplicadas

Registra las correcciones realizadas en el proyecto.

| ID bug relacionado | Archivo modificado | Descripción de la corrección | Fragmento o explicación técnica | Prueba realizada | Resultado |
|---|---|---|---|---|---|
| BUG-001 | app.js | Se corrigió el `addEventListener` del botón registrar que estaba mal escrito. | Se cambió `botonRegistro.addEventlistener` por `botonRegistro.addEventListener("click", registrarParticipante)`. | Llenar formulario y dar clic en “Registrar”. | El registro se guarda y aparece en la tabla. |
| BUG-002 | app.js | Se agregó validación de correo electrónico. | Uso de regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` para validar formato. | Ingresar correo inválido sin @. | El sistema muestra error y no guarda el dato. |
| BUG-003 | app.js | Se ajustó la función `renderTabla()` para recorrer correctamente el arreglo de participantes. | Se reemplazó el ciclo que no iteraba por `forEach` sobre el arreglo. | Registrar participante válido. | El registro aparece en la tabla. |
| BUG-004 | app.js | Se corrigió la inicialización de la variable participante. | Se cambió `let participante = undefined` por `let participante = {}`. | Abrir consola y ejecutar registro. | No aparece error en consola. |
| BUG-005 | app.js | Se corrigió condición de ciclo infinito en clasificación. | Se ajustó `while(i < participantes.length)` en lugar de condición incorrecta. | Ejecutar función de clasificación. | El ciclo termina y muestra resultados sin congelar navegador. |

## Resumen técnico

**Respuesta:**  
Después de aplicar las correcciones, el sistema ahora permite registrar participantes correctamente, valida los datos de correo, muestra los registros en la tabla y no genera errores en consola. Además, la función de clasificación ya no se queda en ciclo infinito, lo que mejora la estabilidad general del proyecto.

## Riesgos que quedaron pendientes

**Respuesta:**  
Quedaron pendientes algunos detalles de validación como edad fuera de rango y teléfono incompleto, además de mejoras visuales en CSS (botón desbordado y contraste en vista móvil). Estos no afectan la funcionalidad principal, pero sí la usabilidad y la calidad de los datos.
