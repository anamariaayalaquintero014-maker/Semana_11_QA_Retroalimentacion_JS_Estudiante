# Guía para foro de retroalimentación en Moodle

## Propósito del foro

El foro permite publicar hallazgos, recibir retroalimentación y construir propuestas de mejora entre pares.

## Publicación inicial sugerida

Cada estudiante o equipo debe publicar una entrada con esta estructura:
## Estudiante
Ana – Proyecto individual

## Proyecto revisado
Verificador de participación comunitaria

## Bugs principales encontrados
1. Botón no registra – P1 – El evento no dispara la función de guardar.
2. Validación de correo – P2 – Acepta correos sin @ ni dominio válido.
3. Tabla vacía – P1 – Los registros válidos no se muestran en la tabla.

## Evidencia
Capturas guardadas en la carpeta `evidencias/`:
- evidencia-boton.png
- evidencia-correo.png
- evidencia-tabla.png

## Correcciones aplicadas
- Se corrigió el `addEventListener` del botón registrar.  
- Se agregó validación de correo con regex.  
- Se ajustó la función `renderTabla()` para mostrar los registros.  
Verificado con pruebas en `tests.html` y consola sin errores.

## Pregunta para mis compañeros
¿Qué otra mejora recomiendan para fortalecer la usabilidad o la validación del sistema?


## Respuesta a un compañero

## Fortalezas observadas
El proyecto ya valida correctamente los campos principales y la tabla muestra registros.

## Bugs o riesgos detectados
El formulario no muestra mensajes claros cuando el dato es inválido, solo bloquea el registro.

## Recomendación técnica
Agregar alertas visuales (ejemplo: SweetAlert2) para que el usuario entienda por qué no se aceptó el dato.

## Pregunta de mejora
¿Cómo podrías mejorar la experiencia en dispositivos móviles para que el formulario sea más fácil de usar?

## Valoración respetuosa
Buen trabajo, se nota que aplicaste correcciones ordenadas. Solo faltan detalles de usabilidad para que sea más completo.

## Reglas de participación

- Sé específico: evita decir únicamente “está bien” o “está mal”.
- Describe pasos para reproducir el bug.
- Usa lenguaje respetuoso.
- Diferencia una falla crítica de una sugerencia estética.
- Propón mejoras posibles de implementar.
