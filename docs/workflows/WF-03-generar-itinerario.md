# WF-03 · Generar un itinerario con IA

## Objetivo

Que el residente obtenga un circuito histórico-cultural de Tarija adecuado a las condiciones de su salida.

## Actor e historia de usuario

**Actor principal** Residente de Tarija que quiere planificar una salida.

**Historia de usuario** Como residente, quiero indicar mi tiempo disponible, el clima previsto, cuántas personas vamos y nuestro presupuesto, para recibir un recorrido que podamos realizar.

## Precondiciones

- El residente puede abrir el formulario desde la aplicación.
- Para generar en vivo, la función y Gemini deben estar disponibles y poder recuperar información de fuentes web. La sesión técnica se inicia al solicitar la generación.

## Dependencias

- Contrato de entrada y salida definido en [DATA_MODEL.md](../DATA_MODEL.md).
- Firebase y Gemini con consulta de fuentes web conforme a [ARCHITECTURE.md](../ARCHITECTURE.md).
- [WF-01](./WF-01-explorar-e-iniciar.md) recibe el circuito generado y provee el circuito preparado ante fallos. Desde allí se puede iniciar y completar el recorrido mediante [WF-02](./WF-02-completar-recorrido.md).

## Flujo principal

1. El residente abre el formulario y completa el tiempo disponible, el clima previsto, la cantidad de personas y el presupuesto total en bolivianos.
2. Envía la solicitud. La aplicación valida los datos y muestra el estado de espera.
3. Gemini consulta fuentes web sobre Tarija y la función comprueba la recuperación de información y el contrato del itinerario.
4. La aplicación muestra el circuito generado, su duración estimada y el costo total estimado cuando se pueda calcular. El residente puede pasar a WF-01 para consultarlo e iniciarlo.

## Flujos alternativos

- **Faltan datos o son inválidos.** La aplicación indica qué corregir y conserva los valores ingresados. Una solicitud inválida no se envía a Gemini.
- **Condiciones inviables.** La aplicación informa que no pudo encontrar un recorrido adecuado y permite ajustar los datos, reintentar o abrir el circuito preparado.
- **Error o tiempo agotado.** La aplicación conserva los datos, comunica el problema y da acceso al reintento y al circuito preparado. Una respuesta tardía no reemplaza el circuito que abrió el residente.
- **Costos incompletos.** Si el recorrido es utilizable y los costos conocidos caben en el presupuesto, la aplicación indica que el total no se puede confirmar.

## Requerimientos funcionales

| ID | Requerimiento |
| --- | --- |
| RF-03.1 | Solicitar y validar los cuatro datos obligatorios antes de generar. |
| RF-03.2 | Generar un circuito histórico-cultural en español para Tarija, usando los cuatro datos e información recuperada de la web. |
| RF-03.3 | Ofrecer el resultado para consultar e iniciar mediante WF-01, con estimaciones y datos desconocidos identificados. |
| RF-03.4 | Informar errores e inviabilidad, conservar los parámetros para corregir o reintentar y ofrecer acceso al circuito preparado. |

## Reglas de negocio

- El residente indica el clima. El presupuesto es el total del grupo en bolivianos y admite cero.
- El circuito generado tiene varias paradas. La cantidad se ajusta a la salida y cada parada tiene una misión.
- La estimación de duración incluye paradas, traslados y misiones. Las paradas deben ser adecuadas para el clima y el tamaño del grupo según la información disponible. El costo conocido debe caber en el presupuesto y un costo desconocido se comunica como tal.
- El resultado debe cumplir el contrato y la consulta web debe estar confirmada. El ejemplo simulado se etiqueta y se reserva para el ensayo local.

## Pantallas involucradas

Inicio, formulario con estados de espera y error, resultado del itinerario y transición a la vista de circuito de WF-01.

## Funcionalidades sin interfaz

Inicializar la sesión anónima, verificar App Check en el despliegue con IA, validar la solicitud en el servidor, consultar Gemini, comprobar la recuperación web y normalizar la respuesta. Manejar expiración, errores de integración y descarte de respuestas tardías.

## Criterios de aceptación

| ID | Escenario verificable |
| --- | --- |
| CA-03.1 | Al intentar enviar sin cualquiera de los cuatro datos, el campo queda identificado y Gemini no recibe una solicitud. Si el presupuesto es cero y los otros datos son válidos, el formulario permite solicitar la generación. |
| CA-03.2 | Con una solicitud real de 60 minutos, lluvia, dos personas y Bs 40, verificar que los cuatro datos llegan al generador y que se recupera al menos una fuente web. Si el servicio devuelve una propuesta viable para el caso ensayado, revisar que las paradas, duración y costos conocidos respondan a las condiciones y completar el circuito resultante mediante WF-01 y WF-02. La salida de aceptación exige al menos un circuito real viable y completado. |
| CA-03.3 | Dada una respuesta con costos parciales y un subtotal dentro del presupuesto, el resultado indica que el total no puede confirmarse. Una propuesta por encima del presupuesto conocido no se presenta como viable. |
| CA-03.4 | Si la generación falla, expira o las condiciones son inviables, se comunica el caso y el residente puede ajustar o reintentar con los datos conservados, o completar el circuito preparado. |
| CA-03.5 | En un ensayo con datos simulados, la interfaz identifica el resultado como simulado. Esa ejecución queda separada de la prueba real de consulta web. |

## Elementos fuera de alcance

Pronóstico automático, personalización por medio de transporte, edición y publicación manual del circuito, segunda temática y enlaces visibles a las fuentes como parte de la entrega obligatoria.
