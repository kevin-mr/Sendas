# Sendas · MVP para la demo

**Fuente de producto** [IDEA.md](./IDEA.md)  
**Condiciones de entrega** 2 horas de desarrollo, 2 integrantes sénior y una demo de 90 segundos.

## 1. Objetivo del MVP

Demostrar que un residente de Tarija puede descubrir un lugar de su ciudad, iniciar un circuito y completarlo mediante misiones que le dan un sticker por etapa y un souvenir digital al final. El circuito histórico-cultural preparado y el itinerario generado con IA desembocan en el mismo flujo de recorrido y recompensas.

## 2. Usuarios objetivo

Residentes de la ciudad de Tarija que quieren encontrar una actividad recreativa breve y descubrir lugares de interés histórico o cultural. Toda la experiencia del MVP está en español.

## 3. Funcionalidades imprescindibles

| Funcionalidad | Alcance mínimo |
| --- | --- |
| Abrir el circuito preparado | Ofrecer desde el inicio un circuito histórico-cultural en Tarija, preparado con apoyo de ChatGPT, con al menos cinco paradas ordenadas. |
| Generar un itinerario con IA | Solicitar cuatro datos obligatorios: tiempo disponible, clima, cantidad de personas y presupuesto. Usarlos para proponer un circuito en Tarija con paradas históricas, culturales, actividades, cafés, restaurantes o lugares naturales. El total de tiempo suma la visita, la misión y el traslado entre paradas. Construir el circuito con información consultada en la web. Si la generación falla o no encuentra una opción viable, informar el motivo y permitir ajustar los datos, reintentar o abrir el circuito preparado. |
| Consultar cada parada | Permitir abrir el detalle de cualquier parada antes de iniciar y durante el recorrido. Mostrar el nombre, la ubicación, por qué vale la pena visitarla, un dato histórico o cultural relevante y su misión. Incluir datos prácticos como horarios, costo o condiciones de acceso cuando estén disponibles. |
| Completar misiones | Incluir exactamente una misión por parada en ambos tipos de circuito. Permitir que la persona marque cada misión como realizada, mostrar el avance respecto al total del circuito y otorgar un sticker digital por misión. |
| Completar el circuito | Entregar un souvenir digital al completar todas las misiones y mostrar el resumen del recorrido terminado. |

El mínimo de cinco paradas aplica al circuito inicial. Los circuitos generados tienen varias paradas y su cantidad se ajusta a las condiciones ingresadas. Para el MVP, la persona indica el clima previsto e ingresa el presupuesto total del grupo en bolivianos. La marcación manual es la regla de finalización.

Los circuitos generados pueden guardarse y volver a abrirse desde Inicio durante la sesión de la pestaña.

## 4. Funcionalidades opcionales

- Mostrar enlaces a las fuentes web utilizadas en el itinerario.
- Ofrecer una segunda temática al generar un circuito.
- Preguntar al final si la persona descubrió un lugar que antes desconocía.

Estas funciones se incorporan únicamente después de verificar ambos recorridos completos y cronometrar la demo.

## 5. Funcionalidades fuera de alcance

- Cuentas, historial de recorridos, guardado entre sesiones, edición manual y publicación de circuitos.
- Panel de administración, afiliación de negocios y validación editorial de contenidos.
- Mapas con navegación, geolocalización y verificación de visitas mediante GPS, QR o fotos.
- Personalización por medio de transporte. Consulta automática del clima y de horarios en tiempo real.
- Souvenirs físicos, canje de recompensas e idiomas adicionales.

## 6. Experiencia principal de la demo

| Tiempo | Qué verá el público |
| --- | --- |
| 0–15 s | Una persona que vive en Tarija quiere descubrir algo nuevo. Se solicita a la IA un recorrido de 60 minutos con lluvia, para dos personas y con un presupuesto total de Bs 40. |
| 15–35 s | Se muestra el itinerario generado y se destaca cómo una recomendación se ajusta a las condiciones ingresadas. |
| 35–50 s | Se abre el circuito preparado de cinco paradas, se consulta el detalle de una y se muestra su misión. |
| 50–80 s | Se simula la realización de las cinco misiones. Se destaca el primer sticker y se muestra el avance hasta completar el circuito. |
| 80–90 s | Aparece el souvenir digital y el resumen del circuito completado. |

Si el itinerario generado sigue pendiente al segundo 35 o devuelve un error, se pasa directamente al circuito preparado. La generación con IA debe verificarse por separado antes de dar el MVP por completo.

### Requerimientos técnicos de los flujos

| Flujo | Requerimiento técnico |
| --- | --- |
| Abrir el circuito preparado | Cargar un activo local que cumpla el contrato de circuito y contenga al menos cinco paradas. El acceso funciona sin depender de la generación ni de la sesión anónima. |
| Generar con IA | Validar los cuatro datos y usar la función de Firebase con sesión anónima y App Check en el despliegue con IA. La respuesta se habilita para el recorrido tras comprobar la consulta web y validar el contrato. |
| Consultar paradas e iniciar | Reutilizar el mismo detalle y flujo de inicio para el circuito preparado y el generado. Abrir el detalle conserva el avance de la sesión. |
| Completar y entregar recompensas | Mantener el progreso en memoria y registrar por ID una sola finalización por misión. Derivar el souvenir del conjunto completo de misiones. |
| Recuperar o ensayar | Ofrecer el circuito preparado ante fallos. Reservar el itinerario simulado, etiquetado como tal, para el ensayo local. |

Detalles de componentes, despliegue y dependencias en [ARCHITECTURE.md](./ARCHITECTURE.md). Contrato y persistencia en [DATA_MODEL.md](./DATA_MODEL.md).

## 7. Criterios generales de éxito

- El circuito preparado y un circuito generado con IA se pueden iniciar y completar de principio a fin en español.
- El circuito preparado contiene al menos cinco paradas. Se puede consultar el detalle de cada parada en ambos tipos de circuito y cada parada tiene exactamente una misión.
- En pruebas con solicitudes reales, se comprueba que la IA consulta información de la web y usa los cuatro datos. Las paradas y sus misiones deben caber razonablemente en el tiempo disponible, ser adecuadas para el clima y el tamaño del grupo, y ajustarse al presupuesto total cuando hay costos conocidos. Si faltan datos de costo, se indica que el presupuesto no se puede confirmar.
- Cada misión completada otorga un solo sticker, incluso si se repite la acción. El souvenir aparece únicamente tras completar todas las misiones.
- Un fallo de generación permite iniciar el circuito preparado y completar el recorrido.
- El ensayo dura como máximo 90 segundos y permite entender qué lugar se descubre, qué se hizo para completar el circuito y qué recompensa se obtuvo.

## 8. Restricciones, riesgos y plan de trabajo

| Tiempo | Trabajo del equipo |
| --- | --- |
| 0–15 min | Acordar los datos mínimos de cada parada y los cuatro datos de entrada. Comprobar que el servicio de IA puede consultar la web. |
| 15–75 min | Una persona prepara las cinco paradas del circuito fijo y construye la consulta de paradas y el flujo de misiones, progreso y recompensas. La otra trabaja en la generación desde la web con los cuatro datos y en la recuperación ante fallos. Usar herramientas de vibe coding para acelerar ambos frentes y revisar los resultados conforme se integren. |
| 75–105 min | Integrar ambas entradas al recorrido común y probar los criterios funcionales, incluido un fallo de generación. |
| 105–120 min | Corregir fallos del flujo principal y ensayar la demo con cronómetro. |

El principal riesgo es que la IA tarde, falle o devuelva un circuito incompleto. La prueba temprana de acceso a la web y el circuito preparado reducen el riesgo de interrumpir la demo. Como la información web puede variar y la validación editorial está fuera de alcance, la experiencia puede omitir horarios u otros datos que no estén disponibles. Si se retrasa la integración, se recortan las funciones opcionales y se conserva el recorrido común.

## 9. Supuestos pendientes de validación

- Un circuito inicial de cinco paradas permite a un residente descubrir un lugar nuevo y sigue siendo lo bastante breve como para completarlo.
- Las personas pueden indicar el clima previsto y el presupuesto total del grupo antes de pedir un itinerario. Queda por validar cuánto cambia el recorrido al variar cada uno de los cuatro datos de entrada.
- La marcación manual es suficiente para que el progreso tenga sentido en una primera prueba con residentes.
- Los stickers y el souvenir digital aportan motivación para completar el recorrido.
- El servicio de IA disponible para el equipo puede consultar la web y devolver itinerarios utilizables dentro del tiempo previsto para la demo.
