# Plan de mejora

El plan de mejora permite transformar los hallazgos de QA en acciones concretas para fortalecer el proyecto.

## Objetivo del plan

Describe qué se busca mejorar en la siguiente versión del proyecto.

**Objetivo:**  
Fortalecer la validación de datos y la usabilidad del sistema, asegurando que los registros sean correctos, que el formulario sea más claro para el usuario y que la interfaz funcione bien en dispositivos móviles.

## Acciones de mejora

| ID | Mejora propuesta | Relación con bug o necesidad | Prioridad | Responsable | Criterio de aceptación | Evidencia esperada |
|---|---|---|---|---|---|---|
| PM-001 | Validar edad fuera de rango | Relacionado con BUG-007 | P2 | Ana | El sistema rechaza edades menores a 12 y mayores a 80 | Captura mostrando mensaje de error |
| PM-002 | Validar teléfono incompleto | Relacionado con BUG-008 | P3 | Ana | El sistema rechaza teléfonos con menos de 10 dígitos | Captura mostrando mensaje de error |
| PM-003 | Mejorar contraste en vista móvil | Relacionado con BUG-006 | P4 | Ana | El formulario se ve legible en pantallas pequeñas | Captura en dispositivo móvil |
| PM-004 | Confirmación al eliminar registros | Necesidad de usabilidad | P3 | Ana | Al eliminar un registro aparece alerta de confirmación | Captura de alerta funcionando |
| PM-005 | Documentar pruebas con capturas claras | Necesidad de evidencias | P2 | Ana | Carpeta `evidencias/` contiene pruebas antes y después | Archivos de evidencia guardados |

## Mejoras sugeridas por pares

| Compañero/equipo que sugirió | Recomendación recibida | ¿Se aplicó? | Justificación |
|---|---|---|---|
| Equipo A | Usar alertas visuales para validaciones | Pendiente | Se planea integrar SweetAlert2 en próxima versión |
| Equipo B | Revisar accesibilidad en móvil | Pendiente | Se aplicará ajuste de contraste en CSS |
| Equipo C | Probar casos límite en edad | Sí | Se incluyó validación de edad mínima y máxima |

## Reflexión final

Responde:

1. ¿Cuál fue el error más importante encontrado?  
**Respuesta:** El botón que no registraba, porque bloqueaba toda la funcionalidad principal.  

2. ¿Qué aprendiste sobre depuración sistemática?  
**Respuesta:** Que es mejor corregir un error a la vez y probar después de cada ajuste para evitar nuevos fallos.  

3. ¿Cómo ayudó la retroalimentación de pares a mejorar el proyecto?  
**Respuesta:** Me permitió ver detalles que no había notado, como la accesibilidad en móvil y la necesidad de mensajes más claros.  

4. ¿Qué harías diferente en una próxima entrega?  
**Respuesta:** Dedicar más tiempo a validar casos límite desde el inicio y mejorar la presentación visual para que el sistema sea más fácil de usar.
