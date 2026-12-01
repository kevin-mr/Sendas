# Modelo de datos de Sendas

Este modelo cubre el [MVP](./PRODUCT.md) y define el contrato común entre los activos locales, Angular y la función de generación. [WORKFLOWS.md](./WORKFLOWS.md) describe cómo se usan estos datos. [ARCHITECTURE.md](./ARCHITECTURE.md) describe las responsabilidades de cada componente.

## Entidades y relaciones

| Entidad | Identidad y relación |
| --- | --- |
| Circuito | `Circuit.id` identifica un circuito preparado, generado o simulado. Contiene una lista ordenada de paradas y define el souvenir del recorrido. |
| Parada | `Stop.id` es único dentro de su circuito. Pertenece a un circuito y contiene exactamente una misión. La posición en la lista determina el orden. |
| Misión | `Mission.id` es único dentro de su circuito. Pertenece a una parada y define el sticker correspondiente. |
| Sesión de recorrido | Se crea al iniciar el circuito. Apunta al circuito activo y registra sus misiones completadas. Hay como máximo una sesión en la instancia de Angular. |
| Sticker y souvenir | Se derivan de la sesión. Cada misión completada habilita su sticker. Todas las misiones completadas habilitan el souvenir del circuito. |
| Solicitud de generación | Cuatro parámetros transitorios. Una solicitud válida produce un circuito o un error. |
| Identidad anónima | UID administrado por Firebase Authentication. Autoriza la llamada a la función. El modelo de recorrido carece de vínculos con el UID. |

## Contrato de entrada

```ts
type Weather = 'sunny' | 'cloudy' | 'rain' | 'hot' | 'cold';

interface GenerateCircuitRequest {
  availableMinutes: number; // entero positivo
  weather: Weather;
  partySize: number;        // entero positivo
  budgetTotalBob: number;   // monto total en Bs, 0 es válido
}
```

Validar las cuatro claves requeridas y sus tipos en el formulario y el servidor antes de consultar Gemini. El servidor rechaza campos adicionales. El presupuesto debe ser finito, no negativo y con hasta dos decimales. Usar los mismos límites operativos iniciales en ambos componentes, hasta 1.440 minutos, 100 personas y Bs 100.000. Las condiciones fuera de estos límites se notifican como entrada inválida. Una condición admitida pero impracticable devuelve un error de inviabilidad. Las etiquetas del clima se muestran en español. El formulario distingue el presupuesto de Bs 0 de un campo vacío.

## Contrato de circuito

```ts
interface Circuit {
  id: string;
  source: 'prepared' | 'gemini' | 'fixture';
  title: string;
  city: 'Tarija';
  theme: 'historico-cultural';
  stops: Stop[];
  estimatedMinutes: number | null;
  estimatedTotalBob: number | null;
  souvenir: Reward;
  sources?: SourceReference[];
}

interface Stop {
  id: string;
  name: string;
  location: string;
  visitReason: string;
  culturalFact: string;
  openingHours?: string;
  accessNotes?: string;
  estimatedGroupCostBob?: number;
  mission: Mission;
}

interface Mission {
  id: string;
  instruction: string;
  sticker: Reward;
}

interface Reward {
  title: string;
  description?: string;
}

interface SourceReference {
  title: string;
  url: string;
}

interface CircuitSession {
  circuit: Circuit;
  completedMissionIds: string[];
}

interface GenerateCircuitResponse {
  circuit: Circuit & {
    source: 'gemini';
    estimatedMinutes: number;
  };
}
```

- **Paradas y contenido.** El circuito preparado tiene al menos cinco paradas. Un circuito generado contiene al menos dos. Toda parada incluye ubicación en texto, relevancia, dato histórico o cultural y una misión realizable. Rechazar campos obligatorios vacíos, identificadores repetidos o contenido que exceda los límites de longitud del esquema. El orden del arreglo equivale al orden de visita.
- **Identificadores y origen.** Los activos locales usan identificadores estables y el origen correspondiente. La función asigna un identificador nuevo al circuito generado y deriva los de sus paradas y misiones. El modelo de IA no asigna identidad ni declara la procedencia.
- **Duración y costo.** La estimación de duración, obligatoria para un circuito generado, incluye visitas, traslados y misiones. Debe caber en el tiempo indicado. El costo por parada es para todo el grupo. Omitir costos de parada desconocidos y usar `estimatedTotalBob: null` cuando el total siga siendo desconocido. Mostrar los costos disponibles como estimaciones. Cero representa un costo conocido de Bs 0. Rechazar como inviable un circuito cuyo total o subtotal conocido supera el presupuesto. Si el subtotal cabe y el total es `null`, informar que el costo total no se puede confirmar.
- **Fuentes.** `sources` es opcional para la interfaz. Si se incluye, la función lo forma con URLs HTTPS configuradas y recuperadas por la herramienta. La prueba real verifica la recuperación web incluso si la interfaz todavía no muestra enlaces.

## Sesión y estado derivado

- [WF-01](./workflows/WF-01-explorar-e-iniciar.md) muestra el circuito preparado o el resultado de WF-03 como vista previa. Solo «Iniciar circuito» crea o reemplaza `CircuitSession` con `completedMissionIds: []`. Abrir el detalle conserva el circuito activo y su avance.
- [WF-02](./workflows/WF-02-completar-recorrido.md) acepta una finalización únicamente para una misión del circuito activo y añade cada ID una sola vez. El progreso muestra los IDs válidos y únicos sobre el total real de misiones. Los stickers se derivan de esos IDs. El souvenir y el resumen se habilitan al completar la última misión pendiente y se derivan de la misma sesión.
- [WF-03](./workflows/WF-03-generar-itinerario.md) conserva los cuatro datos del formulario ante errores. Cuando se abandona la espera o vence el plazo, la respuesta de esa solicitud queda descartada en el cliente. Aceptar un resultado válido para la vista previa mantiene la sesión de recorrido separada.

## Errores de generación

El contrato conserva los códigos de `HttpsError` y un mensaje público en español. Los detalles propios de la aplicación son los siguientes.

| Código | Detalle y tratamiento |
| --- | --- |
| `invalid-argument` | `details.invalidFields` puede listar las claves conocidas de `GenerateCircuitRequest` que deben corregirse. Usar el mensaje general para errores sin campo asociado. |
| `failed-precondition` | `details.reason: "NO_FEASIBLE_CIRCUIT"` indica que las condiciones son inviables. El formulario permite corregir, reintentar o abrir el circuito preparado. |
| `deadline-exceeded`, `resource-exhausted`, `unavailable` | La solicitud agotó su plazo, excedió la cuota o falló la generación. El cliente conserva los datos y ofrece reintentar o abrir el circuito preparado. |
| `unauthenticated`, `permission-denied`, `internal` | Mostrar un mensaje general y permitir el acceso al circuito preparado. |

## Estructura de persistencia

| Ubicación | Guarda | Ciclo de vida |
| --- | --- | --- |
| `public/data/tarija-historico-cultural.json` | Un `Circuit` con `source: "prepared"`. | Versionado con el código y publicado como activo estático. |
| `public/data/circuit-demo.json` en el build de ensayo | Un `Circuit` redactado para ensayo con `source: "fixture"`. | Disponible solo en la configuración local de ensayo. |
| Memoria de Angular | Formulario, estado de la solicitud, circuito en vista previa y `CircuitSession`. | Durante el uso de la app. Recargar cierra el recorrido y el circuito preparado puede volver a abrirse. Si la ruta dependía de un itinerario generado en memoria, la app vuelve al inicio con un aviso. Iniciar otro circuito reemplaza el progreso anterior. |
| Cloud Function | Solicitud y respuesta en memoria. Cloud Logging conserva metadatos operativos como duración y código de resultado. | Procesamiento por invocación. El contenido del itinerario y los datos del formulario no se guardan en registros. |
| Firebase Authentication | Identidad anónima gestionada por Firebase y sesión técnica del SDK. | Separada del progreso. La identidad se establece al usar la función de generación. |

El MVP prescinde de colecciones en Firestore, tablas, historial y sincronización entre dispositivos. Secret Manager administra la clave de Gemini como configuración del servicio.

Los circuitos que se guardan explícitamente se conservan en `sessionStorage` durante la sesión de la pestaña. La lista contiene itinerarios completos, sin el progreso de las misiones. Si el almacenamiento está indisponible, la lista se conserva en memoria hasta recargar.

Los nuevos circuitos generados usan el tema `exploracion-local`. Cada parada incluye categoría, minutos de visita con misión y minutos de traslado desde la parada anterior. La primera tiene traslado cero. La función calcula el total sumando ambos tiempos y rechaza recorridos que exceden el tiempo disponible. Los datos históricos sin ese desglose siguen siendo válidos para consulta.

Cada tramo entrante de un circuito recién generado incluye `transportFromPrevious` y `travelMinutesFromPrevious`. La primera parada no tiene tramo entrante. La ruta destacada indica tramos estimados a pie. Los itinerarios guardados previamente pueden conservar un tiempo sin medio registrado.

Un resultado con origen `fallback` se construye desde el catálogo local si Gemini falla o no propone un circuito viable. Se usa el tramo a pie más corto del catálogo si caben el traslado y ambas actividades y el clima es soleado o nublado. Para las demás condiciones se ofrece una actividad breve sin desplazamiento con una sola parada temática. El resultado queda identificado como alternativa y no acredita recuperación web de Gemini.
