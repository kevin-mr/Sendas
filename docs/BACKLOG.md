# Sendas · Backlog de implementación del MVP

**Capacidad** Dos integrantes sénior durante 120 minutos. **Entrega** Un circuito preparado completo, un circuito real generado con IA y una demo de hasta 90 segundos. Las estimaciones son minutos de ejecución para el responsable indicado. Las tareas conjuntas ocupan ese tiempo en ambos frentes.

**Estado actual.** Están disponibles los documentos, las referencias visuales de Stitch y el esqueleto técnico de la aplicación. La implementación funcional, la integración real y el despliegue están pendientes. Los responsables A y B son asignaciones propuestas. P0 identifica trabajo imprescindible para el MVP o la demo. P1 identifica opciones condicionadas al tiempo restante.

## Orden de workflows

| Orden | Workflow | Prioridad | Depende de | Estimación y responsable | Estado | Criterio de finalización |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | WF-00 · Base técnica | P0 | Documentos | Cubierto por H-01 | Base verificada. Cierre documental pendiente. | Angular, rutas base, estilos, contrato compartido y configuración local de Firebase disponibles. Angular y Functions compilan. Falta cotejar la base con `WF-00-foundation.md` cuando esté disponible. |
| 1 | [WF-01 · Explorar e iniciar](./workflows/WF-01-explorar-e-iniciar.md) | P0 | Base técnica de WF-00 y H-01 | 30 min · A | Pendiente | Abrir el circuito preparado con cinco o más paradas ordenadas. Consultar cada detalle e iniciar con avance cero. El mismo detalle funciona para ambos orígenes y conserva el avance al volver. CA-01.1 a CA-01.4. |
| 2 | [WF-02 · Completar el recorrido](./workflows/WF-02-completar-recorrido.md) | P0 | WF-01 | 30 min · A | Pendiente | Una marcación por misión, un sticker por ID, ningún cambio ante misiones ajenas y souvenir con resumen al terminar el total real. Completar el preparado con IA indisponible y repetir con un circuito generado al integrar. CA-02.1 a CA-02.4. |
| 3 | [WF-03 · Generar itinerario con IA](./workflows/WF-03-generar-itinerario.md) | P0 | Base técnica de WF-00, H-01 y H-02 para desarrollar. WF-01 y WF-02 para la aceptación integral. | 60 min · B | Pendiente | Validar las cuatro entradas incluido Bs 0. Consultar fuentes web reales, presentar un circuito viable y completarlo mediante WF-01 y WF-02. Manejar costo parcial, inviabilidad, error, timeout y respaldo local identificado. CA-03.1 a CA-03.5. |

El incremento 1 entrega WF-01 y WF-02 con el circuito preparado. El incremento 2 conecta WF-03 al recorrido común. B puede construir y probar su parte contra el contrato y la muestra mientras A termina el primer incremento.

## Habilitadores, integración, pruebas y despliegue

| ID | Trabajo | Prioridad | Depende de | Ventana · duración · responsable | Estado inicial | Criterio de finalización |
| --- | --- | --- | --- | --- | --- | --- |
| H-01 | Inicializar la base Angular y publicar el contrato compartido en el repositorio | P0 | Documentos | 0–15 · 15 min · A | Hecho | Esqueleto Angular y Node 22 listos, contrato de circuito y cuatro entradas documentados, y una muestra técnica disponible para ambos frentes. |
| H-02 | Verificar Firebase y la lectura web de Gemini | P0 | Acceso al proyecto y a Gemini | 0–15 · 15 min · B | Pendiente de comprobación | Confirmar proyecto Firebase con Blaze habilitado, acceso a secretos, región y capacidad de configurar Auth y App Check. Ejecutar una consulta a Gemini y comprobar que URL Context recupera al menos una fuente. Si falla, registrar el bloqueo y avanzar con el emulador o la muestra. |
| I-01 | Integrar los dos orígenes en el recorrido común | P0 | WF-01 y WF-02 implementados, salida de WF-03 disponible | 75–85 · 10 min · A y B | Pendiente | El preparado y el generado usan la misma pantalla de circuito, detalle y lógica de recompensas. Abrir un resultado no inicia la sesión. El ejemplo local está etiquetado y excluido del build de demo remota. |
| QA-01 | Verificar el recorrido y la recuperación en local | P0 | I-01 | 85–105 · 20 min · A | Pendiente | Completar el preparado con IA indisponible. Comprobar regreso del detalle, reinicio al cambiar de circuito, doble marcación, campos inválidos, costos parciales y regreso al preparado tras fallo o espera agotada. Verificar teclado, foco y vista móvil. |
| DEP-01 | Compilar, publicar y probar el dominio de demo | P0 | I-01, H-02 y permisos de despliegue | 85–105 · 20 min · B | Pendiente de entorno | Pasan el build de Angular y la compilación de Functions. Publicar Hosting y Functions con Auth anónimo, App Check y secreto configurado. Abrir el preparado desde el dominio y completar un itinerario viable de Gemini con recuperación web comprobada. Registrar URL y evidencia. |
| QA-02 | Corregir fallos y revalidar el flujo afectado | P0 | QA-01 y resultado de DEP-01 | 105–112 · 7 min · A y B | Pendiente | Repetir el criterio afectado tras cada ajuste. Si hubo cambios de código, recompilar y confirmar la versión que se mostrará en la demo. |
| DEMO-01 | Ensayar y registrar el resultado | P0 | QA-02 | 112–120 · 8 min · A y B | Pendiente | Cronometrar el guion de PRODUCT.md en 90 s o menos. Pedir el itinerario de 60 min, lluvia, dos personas y Bs 40. Mostrar consulta de una parada, misiones y souvenir del preparado. Ensayar el cambio al preparado si la IA sigue pendiente al segundo 35. Dejar listo el build local. |

Entre los minutos 15 y 75, A dedica 30 minutos a WF-01 y 30 a WF-02. B usa los 60 minutos para WF-03, incluido el formulario, la callable, la validación y la recuperación. H-01 y H-02 se coordinan en la primera ventana. Si el despliegue falla, el ensayo puede continuar con el circuito preparado en local. Mantener DEP-01 pendiente o bloqueado según la causa y registrar por separado si WF-03 se verificó con Gemini real.

## Evidencia de la base técnica

- Con Node `22.23.5`, pasaron `npm run build` para Angular y `npm --prefix functions run build` para Functions. Hosting apunta a `dist/sendas/browser`, donde se verificaron el HTML y los activos generados.
- Se validó [la muestra sintética](../contracts/circuit.example.json) contra [el esquema de circuito](../contracts/circuit.schema.json). También se comprobaron el mínimo de paradas del preparado, la duración obligatoria en resultados de Gemini y el presupuesto de Bs 0. La muestra se mantiene fuera del build público.
- Para arrancar en local, usar Node 22, `npm ci`, `npm --prefix functions ci` y `npm start`. La configuración de emuladores usa el proyecto local `demo-sendas`. El proyecto remoto, el dominio de App Check, el secreto y la consulta real siguen en H-02 y DEP-01.
- En la revisión del repositorio no se encontró `WF-00-foundation.md`. Queda pendiente la comparación formal con su especificación. Algunos enlaces de AGENTS.md y Stitch conservan rutas anteriores al traslado a `docs/` y `design/`. Las opciones de mapa, perfiles y controles de demo de los prototipos quedan fuera del alcance de producto.

## Opcionales después del ensayo

| ID | Actividad | Prioridad | Estimación | Estado inicial | Criterio de finalización |
| --- | --- | --- | --- | --- | --- |
| OP-01 | Mostrar enlaces de fuentes recuperadas | P1 | 10 min | Diferido | Enlaces HTTPS de fuentes recuperadas por Gemini, sin afectar el inicio del circuito. |
| OP-02 | Incorporar una segunda temática | P1 | 15 min | Diferido | La temática adicional usa el contrato y el recorrido común. |
| OP-03 | Preguntar por el descubrimiento de un lugar | P1 | 10 min | Diferido | La pregunta opcional aparece al final y permite volver al inicio sin responder. |

Las estimaciones P1 quedan fuera de la ventana reservada de 120 minutos. Ejecutarlas si ambos incrementos y el ensayo ya están verificados y hay tiempo.

## Seguimiento y evidencia

- Usar «Pendiente», «En curso», «Bloqueado», «Diferido» y «Hecho». Al cerrar, registrar criterios verificados, comando o pasos realizados, entorno y resultado. Anotar el motivo y la condición de desbloqueo cuando corresponda.
- Separar las evidencias del recorrido preparado, la prueba con ejemplo local y la generación real. El ejemplo local ayuda a validar la interfaz. La aceptación de WF-03 requiere recuperar información de la web y completar un circuito generado en vivo.
- Para considerar listo el MVP, verificar los dos recorridos, el build aplicable y la demo. Reportar aparte la publicación, cualquier comprobación pendiente y la alternativa disponible para presentar.

Referencias. [PRODUCT.md](./PRODUCT.md) · [WORKFLOWS.md](./WORKFLOWS.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [DATA_MODEL.md](./DATA_MODEL.md) · [DESIGN.md](./DESIGN.md) · [SCREENS.md](./SCREENS.md) · [AGENTS.md](../AGENTS.md)
