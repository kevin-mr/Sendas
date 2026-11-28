# Arquitectura técnica de Sendas

La demo dispone de dos horas de desarrollo con dos integrantes sénior y 90 segundos de presentación. El alcance está en [PRODUCT.md](./PRODUCT.md), los flujos y sus criterios de aceptación en [WORKFLOWS.md](./WORKFLOWS.md) y el contrato de datos en [DATA_MODEL.md](./DATA_MODEL.md).

## Stack y arquitectura general

| Capa | Elección |
| --- | --- |
| Frontend | Angular 21, Angular CLI, TypeScript, componentes standalone, Router, formularios reactivos y signals. Build estático con Node 22 compatible con Angular, desde 22.12. [Compatibilidad de Angular](https://angular.dev/reference/versions) |
| Publicación | Firebase Hosting con HTTPS y fallback de rutas de Angular a `index.html`. [Firebase Hosting](https://firebase.google.com/docs/hosting/full-config) |
| Backend | Una Cloud Function callable de segunda generación, `generateCircuit`, en TypeScript y Node.js 22. El SDK modular de Firebase invoca la función. [Funciones callable](https://firebase.google.com/docs/functions/callable) · [Runtimes de Firebase](https://firebase.google.com/docs/functions/manage-functions) |
| IA y fuentes | Gemini Developer API con `@google/genai`, modelo configurable `gemini-3.5-flash-lite` y herramienta URL Context para consultar páginas públicas sobre Tarija. [Modelo](https://aistudio.google.com/docs/models/gemini-3.5-flash-lite) · [URL Context](https://aistudio.google.com/docs/url-context) |
| Datos | Circuito inicial en JSON incluido en el build. Circuito generado y progreso en memoria durante la sesión. Firebase Authentication conserva únicamente la identidad técnica anónima. |

```mermaid
flowchart LR
  U[Residente] --> A[Angular en Firebase Hosting]
  S[JSON del circuito preparado] --> A
  A --> P[Estado de recorrido en memoria]
  A --> F[Firebase Auth anónimo y App Check]
  A --> G[Cloud Function generateCircuit]
  G --> M[Gemini con URL Context]
  M --> W[Páginas públicas sobre Tarija]
```

El circuito preparado, el detalle de las paradas y las recompensas se ejecutan en el cliente. Gemini interviene al solicitar un itinerario. El MVP requiere un frontend y una función desplegable. El progreso y las recompensas son locales y carecen de valor canjeable.

## Organización del frontend

- **`src/app/circuits/`** contiene el inicio, el formulario de generación, la vista previa, el detalle de parada y el recorrido activo. Los dos orígenes de circuito usan la misma vista de recorrido y el mismo detalle. El detalle muestra horarios, costo y acceso cuando están disponibles.
- **`circuit-session.service.ts`** crea la sesión al seleccionar «Iniciar circuito», con la lista de misiones completadas vacía. La vista previa y el detalle son de consulta y conservan la sesión. La acción de completar está disponible durante el recorrido activo. El servicio calcula el progreso, los stickers y el souvenir a partir de las misiones válidas del circuito. Iniciar otro circuito reemplaza la sesión.
- **`circuit-generator.service.ts`** inicializa Auth anónimo tras validar el formulario, invoca la función y mapea errores. El formulario conserva sus cuatro valores ante fallos y bloquea envíos simultáneos. Al abandonar la espera o expirar el plazo, el cliente invalida esa solicitud para que una respuesta posterior no reemplace el circuito abierto. Un resultado válido muestra las estimaciones y se entrega a la vista previa de WF-01 sin iniciar ni reemplazar una sesión activa.
- **`public/data/`** contiene el JSON del circuito preparado y, en el build de ensayo, el ejemplo simulado. La definición del contrato vive en `contracts/circuit.schema.json` como esquema JSON de referencia para ambos integrantes.
- Si se recarga la app, el recorrido preparado vuelve a abrirse desde sus datos estáticos. Si la ruta apuntaba a un itinerario en memoria, se vuelve al inicio con un aviso breve.

## Organización del backend e integración con Gemini

`functions/src/index.ts` exporta `generateCircuit` y gestiona autenticación, validaciones, plazos y errores. `functions/src/gemini.ts` contiene la llamada al modelo y la transformación de su respuesta. No hace falta un servicio adicional para servir datos o emitir recompensas.

1. Validar los cuatro datos. La ciudad, el idioma, la temática y las URLs son configuración del servidor. Solo se envían a Gemini los parámetros del itinerario y las fuentes. Las páginas se tratan como material de consulta, con instrucciones de sistema que priorizan el contrato y descartan órdenes contenidas en ellas.
2. Hacer una llamada síncrona a Gemini con URL Context y solicitar JSON con las paradas ordenadas, una misión por parada, duración estimada y costos cuando existan. Empezar con dos o tres páginas de la Dirección Municipal. La lista acotada limita la cobertura y el tiempo de consulta. [Atractivos dentro de la ciudad](https://tarijaturismo.com/que-hacer/dentro-de-la-ciudad/) · [Museos y bibliotecas](https://tarijaturismo.com/que-hacer/museos-y-bibliotecas/) · [Plazas, parques y miradores](https://tarijaturismo.com/que-hacer/plazas-parques-y-miradores/)
3. Comprobar en la respuesta de URL Context que al menos una página configurada se recuperó correctamente. Validar el JSON con un validador de esquema y aplicar las reglas de negocio. La función añade los identificadores, la procedencia y la lista opcional de fuentes a partir de los metadatos del proveedor. El texto se muestra escapado. Si el modelo y la API admiten juntos el esquema estructurado y URL Context en la prueba inicial, usar esa capacidad. Si la combinación falla, pedir JSON como texto en la misma consulta y aplicar la misma validación. [Respuesta de URL Context](https://aistudio.google.com/docs/url-context#contextual-response) · [Salida estructurada con herramientas](https://aistudio.google.com/docs/structured-output#tools)
4. Comprobar que la duración aproximada incluye traslados y misiones y cabe en el tiempo indicado. Comparar con el presupuesto tanto el total estimado, si se conoce, como el subtotal de costos conocidos. Si alguno supera el presupuesto, la propuesta resulta inviable. Si el subtotal cabe y el total sigue siendo desconocido, el cliente informa que el costo total no se puede confirmar. Usar el clima indicado para orientar las paradas y el tamaño del grupo para evaluar condiciones de acceso conocidas. Distinguir una respuesta explícita de inviabilidad de una salida inválida o un fallo de consulta. Estas comprobaciones son funcionales y estructurales. Los datos turísticos quedan sujetos a las fuentes consultadas.

## Contrato entre componentes

| Operación | Contrato |
| --- | --- |
| Angular → `generateCircuit` | `httpsCallable` envía `{ availableMinutes, weather, partySize, budgetTotalBob }` con los tokens gestionados por el SDK. Ejemplo de demo `{ "availableMinutes": 60, "weather": "rain", "partySize": 2, "budgetTotalBob": 40 }`. |
| Función → Angular | Éxito `GenerateCircuitResponse` con `source: "gemini"`. Errores mediante `HttpsError`, con el código público, mensaje en español y los detalles definidos en [DATA_MODEL.md](./DATA_MODEL.md#errores-de-generación). |
| Activos locales → Angular | El JSON preparado y el ejemplo simulado cumplen `Circuit`. Su campo `source` identifica su origen. |
| Generación → vista previa | El resultado entrega un circuito válido a WF-01. Consultar el resultado es independiente de la acción «Iniciar circuito». |
| Detalle → estado de recorrido | `completeMission(missionId)` acepta solo misiones del circuito activo. La operación es idempotente. El resumen y las recompensas se calculan del mismo conjunto de misiones. |

## Autenticación, autorización y seguridad

- El circuito preparado y sus misiones están disponibles sin iniciar sesión. Al generar, Firebase Auth crea una sesión anónima sin registro visible. La callable exige `request.auth`. App Check con reCAPTCHA Enterprise en el dominio de la demo verifica la aplicación y se aplica con `enforceAppCheck` en el despliegue con IA. Los permisos para desplegar se asignan a los integrantes en Firebase y no forman parte de la app. [Auth anónimo](https://firebase.google.com/docs/auth/web/anonymous-auth) · [App Check en funciones](https://firebase.google.com/docs/app-check/cloud-functions)
- Vincular `GEMINI_API_KEY` a la función mediante Secret Manager. El emulador puede usar `.secret.local` excluido del control de versiones. La configuración pública del SDK de Firebase contiene identificadores del proyecto. La clave de Gemini permanece en el servidor. [Secretos de Cloud Functions](https://firebase.google.com/docs/functions/config-env)
- Validar tipos, límites y campos permitidos antes de llamar a Gemini. El servidor define las únicas URLs que recibe la herramienta. No se envían nombres, ubicación precisa, identidad anónima ni mensajes libres a Gemini. Si se activan enlaces de fuentes, aceptar solo HTTPS de la lista configurada.
- Configurar una sola instancia como límite inicial, concurrencia reducida y un máximo de tokens de salida. Revisar la cuota de Gemini del proyecto y configurar alertas de gasto si ya están disponibles. La concurrencia limita trabajo simultáneo y las alertas avisan de consumo. Los registros incluyen duración, resultado y conteo de URLs recuperadas. Excluir tokens, prompts, respuestas y datos personales. [Opciones de ejecución](https://firebase.google.com/docs/functions/manage-functions#set_runtime_options) · [Precios de Gemini](https://aistudio.google.com/docs/pricing)

## Gestión de errores

| Caso | Respuesta |
| --- | --- |
| Datos inválidos | `invalid-argument`. Bloquear la consulta a Gemini. Identificar los campos que requieren corrección y conservar lo ingresado. |
| Sin circuito viable | `failed-precondition` con `details.reason: "NO_FEASIBLE_CIRCUIT"`. Conservar los datos y ofrecer ajustarlos, reintentar o abrir el circuito preparado. |
| Tiempo agotado | `deadline-exceeded`. Presupuesto inicial de 15 s para Gemini, 20 s para la función y 22 s para el cliente. Permitir reintentar de forma explícita. En la demo se puede abandonar la espera al segundo 35. |
| Cuota, bloqueo, fuente inaccesible o salida inválida | `resource-exhausted` para cuota y `unavailable` para fallos de generación recuperables. Mensaje público breve y acceso al circuito preparado. |
| Auth, App Check o fallo inesperado | Mapear `unauthenticated`, `permission-denied` e `internal` a un mensaje general. Mantener el circuito preparado disponible. |

Ante un fallo o tiempo agotado, el formulario conserva los valores para corregirlos o reintentar. La opción de abrir el circuito preparado delega en WF-01.

## Despliegue y datos simulados

1. En los primeros 15 minutos, confirmar acceso a un proyecto Firebase con Blaze ya habilitado, región de la función y disponibilidad del modelo. Usar `us-central1` para el MVP y configurar la misma región en el SDK web. Probar desde el entorno de desarrollo una solicitud real y verificar que recupera una URL. [Despliegue de Cloud Functions](https://firebase.google.com/docs/functions/get-started)
2. Construir Angular con `ng build`, apuntar Hosting al directorio generado que contiene `index.html`, y desplegar con `firebase deploy --only hosting,functions`. Configurar el dominio de la demo en Auth y App Check, y comprobar desde ese dominio ambos circuitos. El emulador de Auth y Functions sirve para integrar en paralelo. [Firebase Hosting](https://firebase.google.com/docs/hosting/quickstart)
3. Preparar un JSON de ensayo redactado por el equipo para los valores de la demo. El modo de ensayo está habilitado solo por configuración local, muestra «Itinerario simulado» y devuelve `source: "fixture"`. Usa el mismo recorrido y las mismas reglas de progreso. La alternativa en la demo oficial es abrir el circuito preparado. La aceptación de IA exige una ejecución real con recuperación web.
4. Si la infraestructura remota bloquea la publicación, usar el build local para ensayar o presentar el circuito preparado. Un ensayo con datos simulados puede validar la interfaz y las recompensas. La disponibilidad de la función desplegada y de Gemini se verifica por separado.

## Dependencias entre flujos

| Flujo | Dependencia técnica | Resultado |
| --- | --- | --- |
| [WF-01 · Explorar e iniciar](./workflows/WF-01-explorar-e-iniciar.md) | JSON versionado con al menos cinco paradas o circuito válido entregado por WF-03 | Detalle disponible antes y durante el recorrido. «Iniciar circuito» entrega a WF-02 una sesión con avance cero. |
| [WF-02 · Completar el recorrido](./workflows/WF-02-completar-recorrido.md) | Sesión iniciada por WF-01 y misiones del circuito activo | Progreso y un sticker por misión. Souvenir digital y resumen tras completar la última misión pendiente. |
| [WF-03 · Generar itinerario](./workflows/WF-03-generar-itinerario.md) | Cuatro parámetros válidos → Auth y App Check → callable → Gemini → recuperación web → validación | Circuito para la vista previa de WF-01. Ante fallos, ofrece el circuito preparado de WF-01. El ejemplo simulado se reserva para el ensayo local. |

El primer incremento une WF-01 y WF-02 y se verifica completando el circuito preparado con la IA indisponible. En paralelo, el equipo acuerda el esquema y una muestra para implementar WF-03. El segundo incremento conecta WF-03 al recorrido existente y se verifica completando un circuito generado con recuperación web real, además de comprobar el manejo de datos incompletos y el regreso al circuito preparado ante un fallo.
