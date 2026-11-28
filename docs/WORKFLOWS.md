# Workflows del MVP de Sendas

Sendas permite que residentes de Tarija descubran lugares histórico-culturales y completen recorridos con misiones. La experiencia se ofrece en español. El alcance funcional se toma de [IDEA.md](./IDEA.md) y [PRODUCT.md](./PRODUCT.md). Los contratos y decisiones técnicas se referencian desde [ARCHITECTURE.md](./ARCHITECTURE.md) y [DATA_MODEL.md](./DATA_MODEL.md).

## Índice y responsabilidades

| Workflow | Objetivo del residente | Entrada → salida |
| --- | --- | --- |
| [WF-01 · Explorar e iniciar un circuito](./workflows/WF-01-explorar-e-iniciar.md) | Elegir un recorrido y entender qué encontrará en cada parada. | Circuito preparado o generado → recorrido iniciado. |
| [WF-02 · Completar el recorrido y recibir recompensas](./workflows/WF-02-completar-recorrido.md) | Completar las misiones, ver el progreso y recibir las recompensas. | Recorrido iniciado → stickers por misión y souvenir digital con resumen final. |
| [WF-03 · Generar un itinerario con IA](./workflows/WF-03-generar-itinerario.md) | Encontrar un recorrido adecuado al tiempo, el clima, el grupo y su presupuesto. | Cuatro datos de la salida → circuito disponible para WF-01 o recuperación ante fallos. |

WF-01 es dueño del inicio y del detalle de las paradas. WF-02 usa ese detalle para mostrar la misión durante el recorrido y es dueño del progreso, la finalización y las recompensas. WF-03 entrega el circuito por el contrato común de datos. La recuperación utiliza la entrada preparada de WF-01.

## Implementación incremental

| Incremento vertical | Entrega funcional | Verificación de salida |
| --- | --- | --- |
| 1 · Recorrer Tarija con el circuito preparado | WF-01 + WF-02. Desde el inicio, abrir el circuito de cinco o más paradas, consultar el detalle, iniciar, marcar todas las misiones y recibir el souvenir. | Completar el recorrido en español con el servicio de IA indisponible. Confirmar un sticker por misión y el souvenir tras la última. |
| 2 · Recorrer Tarija con un itinerario personalizado | WF-03 conectado al mismo flujo de detalle, inicio y recompensas. Incluye recuperación si la IA tarda, falla o las condiciones son inviables. | Generar un circuito mediante una consulta web real, completarlo y comprobar que un fallo deja disponible el circuito preparado. |

En las dos horas de desarrollo, ambos integrantes acuerdan el contrato de circuito y hacen una prueba temprana de acceso a la web. Una persona entrega el primer incremento. La otra trabaja en paralelo en la generación y su recuperación, usando un ejemplo local conforme al contrato para integrar. La demo de 90 segundos abre con una generación y muestra el detalle, las cinco misiones y el souvenir del circuito preparado. Se aplica el punto de corte de espera del guion en [PRODUCT.md](./PRODUCT.md#6-experiencia-principal-de-la-demo).

## Capacidades técnicas transversales

| Capacidad | Aplicación |
| --- | --- |
| Contrato de circuito y validación | Usar la misma estructura de paradas, misiones y recompensas para los activos locales y la respuesta validada del servidor. Los límites de datos se definen en [DATA_MODEL.md](./DATA_MODEL.md). |
| Estado de sesión y navegación | Mantener un recorrido activo en memoria. Las pantallas de detalle conservan el avance y las operaciones de finalización son idempotentes. Las recompensas se derivan de las misiones marcadas. |
| Estados de espera y recuperación | Conservar los datos ingresados cuando corresponda, evitar solicitudes superpuestas, informar errores en español y descartar respuestas tardías al abandonar la generación. El circuito preparado funciona como respaldo. |
| Seguridad de la generación | Aplicar Firebase Auth anónimo y App Check para la función desplegada. Validar entradas y salidas en el servidor, mantener las credenciales de Gemini fuera del cliente y registrar solo metadatos operativos. |
| Publicación y ensayo | Servir la app y el circuito preparado desde Firebase Hosting. Reservar el ejemplo simulado y etiquetado para el ensayo local. Comprobar la consulta real de Gemini por separado. |

Las opciones de fuentes visibles, segunda temática y pregunta final de descubrimiento quedan en la lista opcional de [PRODUCT.md](./PRODUCT.md#4-funcionalidades-opcionales).
