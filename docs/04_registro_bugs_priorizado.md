# Registro de bugs priorizado

Completa esta tabla con los errores encontrados durante la revisión del proyecto.

## Escala sugerida

**Severidad:** Crítica, Alta, Media, Baja.  
**Prioridad:** P1, P2, P3, P4.  
**Estado:** Abierto, En corrección, Corregido, Pendiente, No reproducible.

| ID | Título del bug | Tipo de error | Archivo / línea aproximada | Pasos para reproducir | Resultado esperado | Resultado obtenido | Evidencia | Severidad | Prioridad | Estado |
|---|---|---|---|---|---|---|---|---|---|---|
| BUG-001 | Botón no registra | Evento | app.js / línea 15 | Llenar formulario y dar clic en “Registrar” | Guardar y mostrar en tabla | No pasa nada, error en consola | evidencia-boton.png | Crítica | P1 | Corregido |
| BUG-002 | Validación de correo | Validación | app.js / línea 40 | Ingresar correo sin @ | Mostrar mensaje de error | Acepta dato inválido | evidencia-correo.png | Alta | P2 | Corregido |
| BUG-003 | Tabla vacía | Lógica | app.js / línea 65 | Registrar participante válido | Mostrar registro en tabla | Tabla queda vacía | evidencia-tabla.png | Crítica | P1 | Corregido |
| BUG-004 | Variable mal declarada | Sintaxis | app.js / línea 5 | Abrir consola | No mostrar error | Error `undefined` | evidencia-variable.png | Crítica | P1 | Corregido |
| BUG-005 | Ciclo infinito | Ciclo | app.js / línea 90 | Ejecutar clasificación | Terminar y mostrar resultados | Navegador se congela | evidencia-ciclo.png | Alta | P2 | Corregido |
| BUG-006 | Estilo visual roto | Usabilidad | styles.css / línea 20 | Abrir index.html | Botón alineado | Botón desbordado | evidencia-estilo.png | Baja | P4 | Pendiente |
| BUG-007 | Edad fuera de rango | Validación | app.js / línea 50 | Ingresar edad 100 | Mostrar error | Acepta dato inválido | evidencia-edad.png | Alta | P2 | Pendiente |
| BUG-008 | Teléfono incompleto | Validación | app.js / línea 55 | Ingresar teléfono corto | Mostrar error | Acepta dato inválido | evidencia-telefono.png | Media | P3 | Pendiente |

## Priorización final

Indica los tres bugs que corregirás primero y justifica la decisión.

| Orden | ID del bug | Justificación técnica | Riesgo si no se corrige |
|---|---|---|---|
| 1 | BUG-001 | El botón registrar bloquea toda la funcionalidad principal. | No se pueden guardar participantes. |
| 2 | BUG-003 | La tabla vacía impide visualizar los datos registrados. | El sistema parece no funcionar aunque guarde datos. |
| 3 | BUG-002 | La validación de correo es esencial para datos consistentes. | Se almacenan correos inválidos y afecta confiabilidad. |
