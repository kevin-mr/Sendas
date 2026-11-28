# Sendas · Inventario de pantallas

El MVP necesita **cinco pantallas únicas**. Circuito reúne la vista previa, el resultado generado y el recorrido activo como variantes. Detalle de parada se reutiliza antes y durante el recorrido. Los errores de generación y la confirmación del sticker son estados del flujo.

Fuentes de alcance y diseño. [PRODUCT.md](./PRODUCT.md) · [WORKFLOWS.md](./WORKFLOWS.md) · [DESIGN.md](./DESIGN.md) · [STITCH_MASTER_PROMPT.md](./STITCH_MASTER_PROMPT.md)

## Índice

| ID | Pantalla | Workflows | Prompt de Stitch |
| --- | --- | --- | --- |
| SC-01 | Inicio | WF-01, WF-03 | [Inicio](./stitch/SC-01-inicio.md) |
| SC-02 | Generar circuito con IA | WF-03 | [Formulario de IA](./stitch/SC-02-generar-con-ia.md) |
| SC-03 | Circuito | WF-01, WF-02, WF-03 | [Circuito](./stitch/SC-03-circuito.md) |
| SC-04 | Detalle de parada | WF-01, WF-02 | [Detalle de parada](./stitch/SC-04-detalle-de-parada.md) |
| SC-05 | Circuito completado | WF-02 | [Circuito completado](./stitch/SC-05-circuito-completado.md) |

La navegación principal es SC-01 → SC-03 para el circuito preparado y SC-01 → SC-02 → SC-03 para el generado. Desde SC-03 se abre SC-04. La última misión lleva a SC-05, desde donde se vuelve a SC-01.

## SC-01 · Inicio

| Campo | Especificación |
| --- | --- |
| Objetivo y workflows | Elegir cómo descubrir Tarija. WF-01 ofrece el circuito preparado y WF-03 abre la generación. |
| Información | Marca Sendas, opción de generar con IA y circuito histórico-cultural preparado con título, ciudad y cantidad real de paradas. Foto local identificada si está disponible. |
| Componentes | Barra superior, tarjeta de IA con robot, tarjeta de circuito y aviso en línea. |
| Acciones y navegación | Entrada inicial o retorno desde formulario, circuito o resumen. «Generar con IA» abre SC-02. «Ver circuito» abre SC-03 en vista previa del preparado. |
| Carga, error y vacío | Esqueleto en la tarjeta del preparado mientras carga. Si falla el activo, mostrar aviso localizado y reintento. Ante un itinerario perdido, mostrar «Este itinerario ya no está disponible» y acceso al preparado. El preparado es contenido base del MVP. |
| Reglas | Acceso al preparado sin cuenta ni dependencia de la generación. El preparado tiene al menos cinco paradas. Abrir una opción no inicia el recorrido. |
| Diseño | Tarjeta índigo clara, robot plano, foto 16:9 y tarjetas apiladas en móvil. [Componentes](./DESIGN.md#componentes-reutilizables) · [Responsive](./DESIGN.md#navegación-y-responsive) |

## SC-02 · Generar circuito con IA

| Campo | Especificación |
| --- | --- |
| Objetivo y workflows | Obtener una propuesta ajustada a las condiciones de la salida. WF-03. |
| Información | Tiempo disponible en minutos, clima previsto, cantidad de personas y presupuesto total del grupo en Bs. Etiquetas, unidades y mensajes junto al campo. |
| Componentes | Barra superior con retorno, campos, selector, botón de IA, aviso e indicador accesible de espera. |
| Acciones y navegación | Entra desde SC-01. «Generar circuito» abre SC-03 en vista previa del generado si hay éxito. «Ver circuito preparado» abre SC-03 con el preparado. «Volver» lleva a SC-01. En recuperación se puede «Reintentar» o «Ajustar datos» según corresponda. |
| Carga, error y vacío | El formulario vacío es el estado inicial. En espera, «Buscando lugares para tu recorrido…» con valores visibles y acceso al preparado. Error de campo en línea. Ante fallo o espera agotada, «No pudimos generar el circuito». Ante inviabilidad, «No encontramos un circuito para estas condiciones». |
| Reglas | Los cuatro datos son obligatorios. Bs 0 es válido. Conservar los valores al corregir o reintentar, bloquear envíos simultáneos y descartar resultados tardíos al abandonar la espera. |
| Diseño | Botón índigo profundo, columna de hasta 640 px, etiquetas persistentes y estados semánticos. [Componentes](./DESIGN.md#componentes-reutilizables) · [Estados](./DESIGN.md#estados-de-interfaz) |

## SC-03 · Circuito

| Campo | Especificación |
| --- | --- |
| Objetivo y workflows | Consultar paradas y empezar o continuar el recorrido. WF-03 entrega el resultado, WF-01 cubre consulta e inicio y WF-02 cubre avance. |
| Información | Título, Tarija, lista ordenada y estimaciones disponibles. En modo activo, estados de las misiones y «N de M misiones completadas». Si falta el costo total del generado, «No podemos confirmar el costo total». |
| Componentes | Barra superior, cabecera de circuito, lista ordenada con filas de parada, aviso, botón primario y barra de progreso en modo activo. |
| Acciones y navegación | Vista previa desde SC-01 o SC-02. «Iniciar circuito» cambia al modo activo de SC-03. Abrir una parada lleva a SC-04. «Volver» desde la vista previa retorna al contexto de origen. |
| Carga, error y vacío | Esqueleto de lista durante la carga del activo. Si el itinerario en memoria se perdió tras recargar, volver a SC-01 con aviso. Un circuito inválido o sin paradas ofrece volver al origen o abrir el preparado si está disponible. |
| Reglas | Consultar la vista previa no crea sesión. Iniciar abre un avance en cero y reemplaza la sesión previa si existe. Usar orden y total reales. Etiquetar el ejemplo local como «Itinerario simulado». |
| Diseño | Foto opcional 16:9, ordinales funcionales, barra semántica de 8 px y acción inferior móvil solo si deja visible el foco. [Componentes](./DESIGN.md#componentes-reutilizables) · [Responsive](./DESIGN.md#navegación-y-responsive) |

## SC-04 · Detalle de parada

| Campo | Especificación |
| --- | --- |
| Objetivo y workflows | Entender por qué visitar la parada y qué hacer. En recorrido activo, registrar la misión. WF-01 y WF-02. |
| Información | Nombre, ubicación en texto, motivo de visita, dato histórico o cultural, datos prácticos disponibles y una misión. En estado completado, sticker y confirmación. |
| Componentes | Barra superior con retorno, cabecera, datos prácticos, bloque de misión, botón primario y confirmación con sticker. |
| Acciones y navegación | Entra desde una fila de SC-03. «Volver» devuelve a la misma variante, posición y foco en la fila, con el avance conservado. En recorrido activo, «Marcar como completada» habilita el sticker. La última misión lleva a SC-05 con la confirmación y el sticker correspondiente. |
| Carga, error y vacío | El texto se carga con el circuito. Si falla o falta la foto, usar el contenido textual con ilustración temática opcional. Omitir datos prácticos ausentes. Si se pierde la parada, volver a SC-03 con aviso si el circuito existe. Si se pierde el itinerario, aplicar la recuperación de SC-03. |
| Reglas | Una misión por parada. En vista previa la misión es de solo consulta. La marcación manual cuenta una vez. |
| Diseño | Imagen opcional 4:3, pin Lucide, bloque de misión y semántica de éxito con icono y texto. [Iconografía y fotografía](./DESIGN.md#iconografía-fotografías-e-ilustraciones) · [Componentes](./DESIGN.md#componentes-reutilizables) |

## SC-05 · Circuito completado

| Campo | Especificación |
| --- | --- |
| Objetivo y workflows | Confirmar que se terminó el recorrido y mostrar el souvenir digital. WF-02. |
| Información | «Circuito completado», nombre del circuito, total real de misiones, medalla y nombre del souvenir. Si se llega directamente desde SC-04, incluir el sticker y la confirmación de la última misión. |
| Componentes | Barra superior con marca, bloque de resumen, tarjeta de souvenir, confirmación compacta de misión y botón principal. |
| Acciones y navegación | Entra al completar la última misión. «Volver al inicio» lleva a SC-01. Si se abre antes de completar, regresar a SC-03. Si falta la sesión, volver a SC-01. |
| Carga, error y vacío | Resumen derivado de datos locales, sin espera de red. Ante una sesión faltante o incompleta, usar la recuperación indicada. La medalla sigue visible con movimiento reducido. |
| Reglas | Todas las misiones del circuito activo deben estar completadas. Repetir una marcación no duplica el souvenir. |
| Diseño | Medalla amarillo sol con cintas coral, tarjeta de radio 24 px y celebración contenida. [Componentes](./DESIGN.md#componentes-reutilizables) · [Accesibilidad](./DESIGN.md#accesibilidad) |

## Componentes compartidos

| Componente | Pantallas | Variantes reutilizables |
| --- | --- | --- |
| Barra superior y retorno | Todas | Marca en inicio y resumen. Retorno contextual en pantallas interiores. |
| Botones | Todas | Jade para recorrido, índigo profundo para IA y secundario delineado para recuperación. Foco, carga y deshabilitado cuando corresponda. |
| Tarjeta y cabecera del circuito | SC-01, SC-03 | Entrada compacta y cabecera ampliada con metadatos y foto opcional. |
| Aviso en línea y esqueleto | SC-01, SC-02, SC-03, SC-04 | Avisos de información, advertencia y error. Esqueleto cuando hay espera real. |
| Estado de misión y recompensas | SC-03, SC-04, SC-05 | Pendiente, completada, confirmación con sticker y medalla final. |
| Contenedor responsive | Todas | Una columna en móvil, dos tarjetas en Inicio desde tablet y lectura de hasta 640 px. |

Aplicar teclado, foco visible, contraste, etiquetas, objetivos táctiles y reducción de movimiento en las cinco pantallas. [Accesibilidad de DESIGN.md](./DESIGN.md#accesibilidad)
