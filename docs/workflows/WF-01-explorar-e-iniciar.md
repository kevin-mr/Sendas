# WF-01 · Explorar e iniciar un circuito

## Objetivo

Que el residente pueda decidir si un circuito le interesa, consultar sus paradas e iniciar el recorrido con la información necesaria.

## Actor e historia de usuario

**Actor principal** Residente de Tarija.

**Historia de usuario** Como residente, quiero ver dónde están las paradas, qué las hace interesantes y qué actividad propone cada una, para decidir si empiezo el recorrido.

## Precondiciones

- Para el circuito preparado, el residente tiene abierta la aplicación. El contenido forma parte del MVP.
- Para un circuito generado, [WF-03](./WF-03-generar-itinerario.md) ya entregó un itinerario válido.

## Dependencias

- Circuito histórico-cultural preparado con apoyo de ChatGPT y disponible como activo local.
- Contrato de circuito de [DATA_MODEL.md](../DATA_MODEL.md#contrato-de-circuito).
- El recorrido iniciado se entrega a [WF-02](./WF-02-completar-recorrido.md). WF-03 ofrece una segunda entrada al mismo flujo.

## Flujo principal

1. Desde el inicio, el residente abre el circuito preparado.
2. Revisa el nombre del circuito y la lista ordenada de paradas.
3. Selecciona una parada y consulta su ubicación, por qué vale la pena visitarla, el dato histórico o cultural, la misión y los datos prácticos disponibles.
4. Regresa al circuito o consulta otra parada.
5. Selecciona «Iniciar circuito». La aplicación abre el recorrido con cero misiones completadas y continúa en WF-02.

## Flujos alternativos

- **Itinerario generado.** Desde el resultado de WF-03, el residente abre el mismo detalle y puede iniciar el circuito con su lista de paradas.
- **Dato práctico ausente.** El residente puede consultar la parada e iniciar aunque falten horarios, costos o condiciones de acceso.
- **Consulta durante el recorrido.** El residente abre cualquier parada del circuito activo y vuelve al recorrido con el mismo progreso.
- **Regreso al inicio antes de empezar.** El residente puede salir de la vista previa sin crear una sesión de recorrido.

## Requerimientos funcionales

| ID | Requerimiento |
| --- | --- |
| RF-01.1 | Ofrecer acceso al circuito preparado desde el inicio, sin registro visible ni generación previa. |
| RF-01.2 | Mostrar la lista de paradas y permitir consultar el detalle de cualquiera antes de iniciar y durante el recorrido. |
| RF-01.3 | Mostrar nombre, ubicación, motivo para visitar, un dato histórico o cultural y la misión de la parada. Mostrar horarios, costo y condiciones de acceso cuando se disponga de ellos. |
| RF-01.4 | Permitir iniciar cualquiera de los dos tipos de circuito desde la vista de circuito e inicializar una sesión en el recorrido seleccionado. |

## Reglas de negocio

- La ciudad es Tarija y la temática del circuito inicial es histórico-cultural. El contenido de la experiencia está en español.
- El circuito preparado contiene como mínimo cinco paradas. Cada parada del circuito, preparado o generado, tiene exactamente una misión.
- El orden presentado es el orden del circuito. Consultar el detalle no completa misiones ni altera la sesión.

## Pantallas involucradas

Inicio, vista de circuito, detalle de parada y transición a la vista de recorrido activo.

## Funcionalidades sin interfaz

Cargar el circuito preparado desde el activo local, consumir el mismo contrato para los dos orígenes e inicializar en memoria el conjunto vacío de misiones completadas al iniciar.

## Criterios de aceptación

| ID | Escenario verificable |
| --- | --- |
| CA-01.1 | Dada la app cargada y la generación indisponible, al abrir el circuito preparado se muestran al menos cinco paradas en el orden definido. El residente puede iniciar el recorrido. |
| CA-01.2 | Dado un circuito preparado o generado, al abrir cualquiera de sus paradas aparecen los datos obligatorios y exactamente una misión. Si falta un dato práctico, el detalle sigue disponible. |
| CA-01.3 | Al iniciar un circuito válido, la aplicación muestra el recorrido elegido con cero misiones completadas sobre el total. Solo consultar su vista previa no inicia una sesión. |
| CA-01.4 | Dado un recorrido con avance, al abrir una parada y volver se conservan las misiones completadas y el circuito activo. |

## Elementos fuera de alcance

Navegación en mapa, geolocalización, consulta de horarios en tiempo real, edición o publicación de circuitos y validación editorial mediante la aplicación.
