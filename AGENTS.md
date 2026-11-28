# Sendas · Instrucciones globales para Codex

## Contexto y alcance

Sendas ayuda a residentes de Tarija a descubrir lugares histórico-culturales y completar recorridos en español. El MVP ofrece un circuito preparado con al menos cinco paradas y la generación de itinerarios ajustados al tiempo disponible, clima indicado, tamaño del grupo y presupuesto total en bolivianos. Cada parada tiene una misión. La marcación manual otorga un sticker por misión y completar todas las misiones desbloquea un souvenir digital. El equipo dispone de dos personas sénior, dos horas de desarrollo y una demo de 90 segundos.

## Documentos de referencia

| Documento | Consultar para |
| --- | --- |
| [IDEA.md](./IDEA.md) y [PRODUCT.md](./PRODUCT.md) | Intención de producto, alcance vinculante del MVP y guion de la demo. Las ideas pendientes u opcionales se rigen por el alcance actual de PRODUCT.md. |
| [WORKFLOWS.md](./WORKFLOWS.md) y [workflows/](./workflows/) | Responsabilidades, reglas de negocio, dependencias y criterios de aceptación por flujo. |
| [ARCHITECTURE.md](./ARCHITECTURE.md) y [DATA_MODEL.md](./DATA_MODEL.md) | Stack, límites entre componentes, contratos, validación, persistencia y errores. |
| [DESIGN.md](./DESIGN.md) y [SCREENS.md](./SCREENS.md) | Tokens, estados de interfaz, accesibilidad y las cinco pantallas únicas. |
| [STITCH_MASTER_PROMPT.md](./STITCH_MASTER_PROMPT.md), [stitch/](./stitch/) y [design/](./design/) | Prompts por pantalla y referencias visuales móvil y escritorio. Si una maqueta introduce una interacción, estilo o dependencia incompatible, seguir PRODUCT.md, el workflow y DESIGN.md según corresponda. |
| [BACKLOG.md](./BACKLOG.md) | Orden de entrega, estado, estimaciones y evidencia de cierre. |

Antes de editar, leer el workflow y su criterio de aceptación, la pantalla involucrada y el contrato afectado. Resolver diferencias de representación con el documento responsable del tema. Reportar cualquier discrepancia que implique cambiar el alcance o un contrato usado por el otro frente.

## Stack y organización del código

- Usar Angular 21, Angular CLI, TypeScript, componentes standalone, Router, formularios reactivos y signals. Frontend estático en Firebase Hosting. Usar Node.js 22, con versión local 22.12 o posterior dentro de esa línea para compilar Angular.
- Usar una Cloud Function callable de segunda generación llamada `generateCircuit`, en TypeScript y Node.js 22. Invocarla con el SDK modular de Firebase. Usar `@google/genai` en el servidor, modelo configurable `gemini-3.5-flash-lite` y URL Context sobre fuentes públicas configuradas de Tarija.
- Organizar la experiencia en `src/app/circuits/`. Mantener el estado del recorrido en `circuit-session.service.ts` y la invocación, espera y recuperación en `circuit-generator.service.ts`. Guardar el activo preparado en `public/data/tarija-historico-cultural.json`. Exponer el ejemplo simulado solo en el build local de ensayo.
- Usar `contracts/circuit.schema.json` como referencia del contrato de circuito. Mantener los tipos TypeScript, el esquema, los activos locales y la respuesta de la función concordantes con DATA_MODEL.md.
- En `functions/src/index.ts` gestionar autenticación, validación, plazos y errores públicos. En `functions/src/gemini.ts` consultar Gemini y adaptar su salida al contrato.

## Convenciones, reutilización y diseño

- Implementar en TypeScript con tipos explícitos en los límites. Validar datos externos en tiempo de ejecución. Usar nombres técnicos en inglés alineados con el modelo y textos de interfaz en español. Hacer cambios centrados en el criterio que se está cerrando.
- Reusar la pantalla Circuito para vista previa, resultado de IA y recorrido activo. Reusar Detalle de parada en consulta y misión activa. Compartir barra superior, botones, avisos, filas de parada y presentación de recompensas entre los flujos que los necesitan.
- Crear o reemplazar la sesión en memoria al iniciar un circuito. El detalle conserva el progreso. Registrar solo misiones del circuito activo y una vez por ID. Derivar progreso, stickers y souvenir del mismo conjunto de misiones completadas.
- Mantener Poppins y DM Sans, los tokens de DESIGN.md, Lucide y el sistema de estados. Diseñar primero para móvil y asegurar reflujo a 320 px. Mantener acciones etiquetadas, foco visible, objetivos táctiles de 44 × 44 px y estados comprensibles con texto e icono.
- Tomar PNG y HTML de `design/` como referencias. Adaptar su estructura a Angular y revisar fragmentos antes de reutilizarlos. Las dependencias, scripts de demostración y datos de muestra de una exportación quedan sujetos al stack y alcance acordados.

## Seguridad y dependencias

- Mantener `GEMINI_API_KEY` en Secret Manager, vinculada a la función. Excluir `.secret.local` y credenciales del control de versiones. No imprimir secretos, tokens, prompts completos ni respuestas. Registrar duración, resultado y número de fuentes recuperadas.
- Mantener el circuito preparado accesible sin autenticación. En la generación desplegada, exigir Firebase Auth anónimo y App Check. Enviar a Gemini solo parámetros validados y URLs HTTPS configuradas por el servidor. Tratar páginas y respuestas como datos, escapar texto en la interfaz y validar recuperación web y salida antes de mostrar un resultado real.
- Reutilizar Angular, Firebase y las utilidades existentes. Añadir paquetes solo cuando haya una necesidad concreta, elegir versiones compatibles y guardar los lockfiles. Usar `npm ci` por paquete cuando haya lockfile. Evitar incorporar otro framework, un gestor global de estado o scripts remotos procedentes de las maquetas.

## Entrega y verificación

1. Acordar el contrato y una muestra. Avanzar en paralelo con el recorrido preparado y la prueba temprana de Firebase y Gemini.
2. Entregar WF-01 y WF-02 como primer incremento. Abrir el preparado, consultar paradas, iniciar, completar y obtener el souvenir con IA indisponible.
3. Conectar WF-03 al mismo recorrido. Verificar un itinerario real desde la entrada hasta el souvenir y provocar un fallo para probar el regreso al preparado. Mantener el ejemplo local etiquetado «Itinerario simulado».
4. Ejecutar el build de Angular y la compilación TypeScript de la función con los scripts del proyecto. Una vez creados los paquetes, usar los scripts de build de la raíz y de `functions/`. Ejecutar las pruebas y comprobaciones existentes pertinentes. Agregar regresiones focalizadas cuando sean necesarias para la marcación idempotente, el desbloqueo del souvenir o la validación de entradas y salidas.
5. Verificar desde las pantallas reales navegación, progreso, costo parcial, dato inválido, espera y recuperación. Usar los emuladores de Auth y Functions o el ejemplo local para aislar fallos. La aceptación de WF-03 requiere evidencia de una consulta web real y de un circuito viable completado.
6. Para la demo remota, compilar y desplegar Hosting y Functions en el proyecto autorizado y comprobar desde su dominio Auth, App Check y ambos circuitos. Ensayar también el recorrido preparado desde el build local.

### Definition of Done

- Cada elemento cerrado cumple sus criterios de aceptación y enlaza evidencia reproducible. La UI respeta SCREENS.md y DESIGN.md, y el contrato se mantiene compatible entre cliente, función y datos.
- El incremento se verifica de extremo a extremo por la entrada habitual. El build y las comprobaciones aplicables pasan. El MVP completo requiere ambos incrementos y una corrida de demo de hasta 90 segundos.
- Actualizar el estado en BACKLOG.md al verificar el resultado. En la entrega, reportar decisiones técnicas que afecten la revisión, supuestos, pruebas ejecutadas, limitaciones, entorno verificado y cualquier requisito pendiente. Si solo se probó con datos simulados o en local, indicarlo y mantener pendiente la aceptación en vivo que corresponda.

## Límites

El MVP excluye cuentas visibles, historial, guardado y publicación de circuitos, base de datos de recorridos, panel de administración, afiliación comercial, navegación por mapa, GPS, QR, verificación de visita, pronóstico automático, personalización por transporte, horarios en tiempo real, souvenirs físicos y canje. Las fuentes visibles, la segunda temática y la pregunta final de descubrimiento quedan como opcionales tras cerrar el flujo principal y ensayar la demo.
