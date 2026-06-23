# Matriz de pruebas de regresión

Después de corregir bugs, ejecuta nuevamente estos casos para verificar que el sistema siga funcionando.

| ID prueba | Caso | Datos de entrada | Resultado esperado | Resultado obtenido | Estado | Evidencia |
|---|---|---|---|---|---|---|
| PR-001 | Carga inicial | Abrir `index.html` | La página carga sin errores críticos en consola | Página carga correctamente, sin errores visibles | Aprobada | evidencia-carga.png |
| PR-002 | Nombre inválido | Nombre: `Al` | El sistema muestra error de nombre | Muestra mensaje de error y no guarda | Aprobada | evidencia-nombre.png |
| PR-003 | Teléfono inválido | Teléfono: `123` | El sistema muestra error de teléfono | Muestra error y bloquea registro | Aprobada | evidencia-telefono.png |
| PR-004 | Edad menor | Edad: `10` | El sistema muestra error de edad | Muestra mensaje de error | Aprobada | evidencia-edad-menor.png |
| PR-005 | Edad mayor | Edad: `81` | El sistema muestra error de edad | Muestra mensaje de error | Aprobada | evidencia-edad-mayor.png |
| PR-006 | Asistencia inválida | Asistencia: `120` | El sistema muestra error de asistencia | Muestra error y no guarda | Aprobada | evidencia-asistencia.png |
| PR-007 | Registro válido certificado | Asistencia 80, actividades 3 | Estado `Certificado` | Se guarda y muestra estado correcto | Aprobada | evidencia-certificado.png |
| PR-008 | Registro válido seguimiento | Asistencia 60, actividades 2 | Estado `En seguimiento` | Se guarda y muestra estado correcto | Aprobada | evidencia-seguimiento.png |
| PR-009 | Registro que requiere refuerzo | Asistencia 40, actividades 1 | Estado `Requiere refuerzo` | Se guarda y muestra estado correcto | Aprobada | evidencia-refuerzo.png |
| PR-010 | Pruebas automatizadas | Abrir `tests.html` | Mejoran o aprueban las pruebas | Todas las pruebas aparecen en verde | Aprobada | evidencia-tests.png |

## Resultado general

- Total pruebas ejecutadas: 10  
- Total aprobadas: 10  
- Total fallidas: 0  
- Observaciones: Todas las pruebas se ejecutaron correctamente después de las correcciones. El sistema funciona sin errores en consola y las validaciones responden como se esperaba.
