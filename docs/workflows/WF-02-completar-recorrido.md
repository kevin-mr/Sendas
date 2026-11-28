# WF-02 · Completar el recorrido y recibir recompensas

## Objetivo

Que el residente pueda avanzar por las misiones, reconocer qué le falta y recibir un souvenir digital al terminar el circuito.

## Actor e historia de usuario

**Actor principal** Residente de Tarija que inició un recorrido.

**Historia de usuario** Como residente, quiero marcar las misiones que realicé y ver mis recompensas, para saber cuánto avancé y cuándo terminé el circuito.

## Precondiciones

- Existe un recorrido activo, preparado o generado.
- Las paradas del recorrido tienen sus misiones y recompensas definidas conforme al contrato del circuito.

## Dependencias

- [WF-01](./WF-01-explorar-e-iniciar.md) inicia la sesión de recorrido y ofrece el detalle de las paradas.
- La sesión en memoria y las reglas de progreso se rigen por [DATA_MODEL.md](../DATA_MODEL.md#contrato-de-circuito).

## Flujo principal

1. El residente ve cuántas misiones completó y cuántas tiene el circuito.
2. Consulta la misión de una parada y realiza la actividad.
3. Marca manualmente la misión como completada. La aplicación muestra el sticker correspondiente y actualiza el avance.
4. Repite la acción con las misiones restantes.
5. Al completar la última misión pendiente, la aplicación muestra su sticker, el souvenir digital y el resumen con el recorrido completado.

## Flujos alternativos

- **Acción repetida.** Si el residente vuelve a marcar una misión ya completada, conserva el sticker y el avance previo.
- **Consulta de otra parada.** El residente usa el detalle de WF-01 y vuelve con el mismo avance.
- **Sesión interrumpida.** Una recarga reinicia el estado en memoria. Si era el circuito preparado, el residente puede volver a abrirlo. Si era un itinerario generado, la app vuelve al inicio con un aviso.
- **Cambio de circuito.** Al iniciar otro recorrido se crea una sesión nueva con su propio avance.

## Requerimientos funcionales

| ID | Requerimiento |
| --- | --- |
| RF-02.1 | Mostrar el progreso como misiones completadas respecto del total real del circuito activo. |
| RF-02.2 | Permitir al residente marcar manualmente cada misión y mostrar el sticker asociado al completar la misión por primera vez. |
| RF-02.3 | Habilitar el souvenir digital y mostrar el resumen al completar la última misión pendiente. |

## Reglas de negocio

- Solo cuentan misiones que pertenecen al circuito activo. La marcación manual acredita la realización.
- Una misión equivale a una finalización y un sticker. El total surge de las misiones únicas completadas, sin depender del orden de consulta de las paradas.
- El souvenir se desbloquea cuando se completan todas las misiones del circuito. El progreso de un circuito no se transfiere a otro.

## Pantallas involucradas

Recorrido activo con progreso, detalle de parada con acción de completar, confirmación del sticker y resumen final con souvenir.

## Funcionalidades sin interfaz

Validar pertenencia de la misión, registrar cada identificador una sola vez y calcular progreso y recompensas a partir de las misiones registradas.

## Criterios de aceptación

| ID | Escenario verificable |
| --- | --- |
| CA-02.1 | Al marcar por primera vez una misión de un circuito de cinco paradas, el avance cambia de 0/5 a 1/5 y se muestra su sticker. Al repetir la acción, el avance sigue en 1/5 y no aparece otra recompensa para esa misión. |
| CA-02.2 | Con una misión pendiente, el souvenir sigue bloqueado. Al marcarla, el avance llega al total, se muestra su sticker y se habilita un souvenir digital con el resumen del circuito. |
| CA-02.3 | Dado un itinerario generado válido de tres paradas, al completar las tres misiones el avance llega a 3/3 y se habilita su souvenir. |
| CA-02.4 | Un intento de completar una misión ajena al circuito activo no altera el avance. Tras iniciar otro circuito, el nuevo recorrido comienza en cero. |

## Elementos fuera de alcance

Verificación mediante GPS, QR o fotos, historial y sincronización, souvenir físico, canje y la pregunta opcional sobre descubrimiento de lugares.
