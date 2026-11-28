---
version: alpha
name: Sendas
description: Sistema visual para explorar y completar circuitos histórico-culturales en Tarija.
colors:
  primary: "#00B894"
  primary-hover: "#00A886"
  secondary: "#6366F1"
  secondary-strong: "#4338CA"
  coral: "#FF6B4A"
  sun: "#FBBF24"
  canvas: "#F8FAFC"
  surface: "#FFFFFF"
  text: "#0F172A"
  text-muted: "#475569"
  border: "#E2E8F0"
  control-border: "#64748B"
  success: "#047857"
  success-surface: "#ECFDF5"
  warning: "#92400E"
  warning-surface: "#FFFBEB"
  error: "#B91C1C"
  error-surface: "#FEF2F2"
  info: "#4338CA"
  info-surface: "#EEF2FF"
typography:
  page-desktop: { fontFamily: Poppins, fontSize: 36px, fontWeight: 700, lineHeight: 44px, letterSpacing: "-0.02em" }
  page-mobile: { fontFamily: Poppins, fontSize: 28px, fontWeight: 700, lineHeight: 36px, letterSpacing: "-0.02em" }
  section: { fontFamily: Poppins, fontSize: 22px, fontWeight: 600, lineHeight: 30px }
  card: { fontFamily: Poppins, fontSize: 18px, fontWeight: 600, lineHeight: 26px }
  body: { fontFamily: DM Sans, fontSize: 16px, fontWeight: 400, lineHeight: 24px }
  detail: { fontFamily: DM Sans, fontSize: 14px, fontWeight: 400, lineHeight: 20px }
  label: { fontFamily: DM Sans, fontSize: 14px, fontWeight: 600, lineHeight: 20px }
  button: { fontFamily: DM Sans, fontSize: 16px, fontWeight: 700, lineHeight: 24px }
rounded:
  control: 12px
  card: 16px
  feature: 24px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
components:
  primary-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
  secondary-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
  ai-button:
    backgroundColor: "{colors.secondary-strong}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
---

# Sendas · Sistema visual

Sendas ayuda a residentes de Tarija a descubrir lugares de su ciudad y completar recorridos con misiones. La marca se siente cercana, curiosa y alegre. Las fotografías dan contexto local, los recorridos son fáciles de leer y el mayor énfasis visual se reserva para los logros. La experiencia y los textos están en español. [Alcance del MVP](./PRODUCT.md) · [Workflows](./WORKFLOWS.md)

La referencia aporta los cinco colores de marca, los titulares sans geométricos de peso alto y la ilustración plana con contorno oscuro. La lámina carece de nombres de familia tipográfica. Se eligen **Poppins** para reproducir el carácter de los titulares y **DM Sans** para la lectura y los controles.

## Colores

| Rol | Color | Aplicación |
| --- | --- | --- |
| Primario | Verde Jade Vibrante `#00B894` | Acciones del recorrido y acentos de progreso. Texto pizarra y borde verde oscuro en botones. Hover `#00A886`. |
| Secundario | Índigo Eléctrico `#6366F1` | Acento de IA, ilustraciones y detalles gráficos. Para botones de IA, enlaces y foco sobre superficies claras usar índigo profundo `#4338CA`. |
| Acentos | Coral Intenso `#FF6B4A` y Amarillo Sol `#FBBF24` | Coral para acentos de la tarjeta de IA y cintas del souvenir. Amarillo para stickers y recompensa final. Texto pizarra sobre ambos colores. |
| Texto y contraste | Azul Pizarra Oscuro `#0F172A`, texto secundario `#475569` | Pizarra para encabezados, texto principal e iconos. Texto secundario para metadatos y ayuda. |
| Fondo y superficie | Fondo `#F8FAFC`, superficie `#FFFFFF` | Fondo claro continuo y tarjetas blancas. Separador decorativo `#E2E8F0`. Contorno funcional de campos `#64748B`. |

| Estado | Texto e icono | Superficie | Señal adicional |
| --- | --- | --- | --- |
| Éxito | `#047857` | `#ECFDF5` | Check y etiqueta «Misión completada». |
| Advertencia | `#92400E` | `#FFFBEB` | Icono de alerta y mensaje sobre costos pendientes de confirmar. |
| Error | `#B91C1C` | `#FEF2F2` | Círculo de alerta, explicación y acción de recuperación. |
| Información | `#4338CA` | `#EEF2FF` | Icono informativo, contexto de IA o estado de espera. |

## Tipografía

Usar Poppins 600–700 para títulos, con `system-ui, sans-serif` como respaldo. Usar DM Sans 400, 600 y 700 para cuerpo y controles, con el mismo respaldo. Los tamaños y las interlíneas se expresan en CSS px en los tokens y pueden convertirse a rem.

| Jerarquía | Tamaño / interlínea | Peso | Uso |
| --- | --- | --- | --- |
| H1 | 28/36 móvil · 36/44 escritorio | 700 | Un título por pantalla. |
| H2 | 22/30 | 600 | Secciones y títulos de bloques de contenido. |
| H3 | 18/26 | 600 | Títulos de tarjeta y nombre de parada en listas. |
| Cuerpo | 16/24 | 400 | Instrucciones, descripción de paradas y formularios. |
| Metadato y etiqueta | 14/20 | 400 o 600 | Unidades, ayuda, errores de campo y estado. |
| Botón | 16/24 | 700 | Verbo claro con mayúscula inicial. |

Usar números tabulares para el progreso y escribir unidades en el idioma de la app, por ejemplo «60 min», «2 personas» y «Bs 40». Los nombres de lugares y las instrucciones pueden ocupar varias líneas.

## Layout, forma y elevación

- Escala de 4 px con pasos de 4, 8, 12, 16, 24, 32, 48 y 64. Separar etiquetas de campos por 8, filas relacionadas por 12, tarjetas por 16–24 y secciones por 32. Padding de tarjetas de 16 en móvil y 24 desde 768 px.
- Contorno de 1 px en tarjetas y controles. Radios de 12 px en campos y botones, 16 px en tarjetas y 24 px en la tarjeta destacada de IA y el souvenir. El radio de píldora se reserva para etiquetas, barra de progreso y medallones.
- Sombra de tarjeta `0 2px 8px rgb(15 23 42 / 0.06)`. Sombra de elemento fijo elevado cuando sea necesario `0 8px 24px rgb(15 23 42 / 0.12)`. Las filas de paradas usan separadores suaves sin sombras apiladas.
- Transiciones de color y opacidad de 160 ms. La celebración final puede aparecer con un fundido breve y debe seguir siendo comprensible sin animación.

## Iconografía, fotografías e ilustraciones

- **Iconos de interfaz.** Lucide, contorno de 2 px, tamaño usual de 20 px y 24 px en navegación o acciones aisladas. Usar flecha para volver, pin para ubicación, reloj para duración, nube o sol para clima, usuarios para grupo, billetera para presupuesto y check para completar. Mantener etiquetas visibles en acciones y estados.
- **Fotografía.** Imágenes documentales de lugares reales de Tarija, luz natural, colores cálidos moderados y encuadre que muestre el elemento reconocible. Recorte 16:9 para cabecera de circuito y 4:3 para detalle cuando haya fotografía. Si falta una foto identificada de la parada, usar una ilustración genérica del tema o dejar que el contenido textual encabece el detalle.
- **Ilustración.** Personajes adultos con mochilas, expresiones amables y diversidad de tonos de piel. Formas planas, contorno pizarra redondeado y rellenos jade, coral, sol e índigo. El robot de IA es pequeño, blanco, con ribetes índigo y cara pizarra con acentos jade, como en la referencia. Usarlo en la entrada de generación y, si aporta contexto, en el estado de espera.
- **Insignias.** Medallón compacto con check e icono de parada para el sticker. Souvenir en forma de medalla sol con cintas coral y una silueta patrimonial. Usar el templo estilizado para historia y el globo estilizado para cultura. Reservar el pincel coral y el gorro amarillo de la referencia para categorías futuras.

## Componentes reutilizables

| Componente | Anatomía y comportamiento visual |
| --- | --- |
| Barra superior | Superficie blanca, altura mínima 56 px, marca «Sendas» en pizarra y acento jade. En pantallas interiores, control «Volver» con flecha y título contextual. |
| Botones | Altura mínima 48 px, padding horizontal 16 px. Primario jade con texto pizarra y contorno `#047857`. Secundario blanco con texto y contorno índigo profundo. Acción de IA en índigo profundo con texto blanco. En cada vista, destacar la siguiente acción. |
| Tarjeta de circuito | Foto 16:9 cuando exista, título, ubicación, cantidad real de paradas y acción «Ver circuito». La vista preparada y la generada comparten estructura. |
| Tarjeta de IA | Superficie `#EEF2FF`, título y acción «Generar con IA». Robot al costado y acentos índigo y coral que no invaden el texto. |
| Campo y selector | Etiqueta persistente arriba, control de 48 px y borde de 1 px. Mostrar unidad junto al valor o en la etiqueta. El clima se elige con un selector etiquetado. Mensaje de error bajo el campo. |
| Lista y detalle de paradas | Lista ordenada vertical. Cada fila muestra ordinal funcional, nombre y acceso al detalle. El detalle muestra ubicación, motivo de visita, dato cultural, datos prácticos disponibles y un bloque de misión. |
| Misión y progreso | Una misión por parada. En recorrido activo, botón «Marcar como completada». Al completar, mostrar check, sticker y texto de confirmación. Barra de 8 px con pista `#E2E8F0` y relleno `#047857`, acompañada por «N de M misiones completadas». |
| Resumen y souvenir | Medalla dominante, título «Circuito completado», cantidad real de misiones y nombre del souvenir. La recompensa final aparece tras completar todas las misiones. |
| Aviso y placeholder | Aviso con icono, texto y acción cuando corresponda. Esqueleto con la misma geometría que la lista real. |

## Navegación y responsive

- **Flujo.** Desde Inicio se abre el circuito preparado o el formulario IA. Ambos llevan a la vista previa con la lista de paradas. «Iniciar circuito» abre el recorrido activo. El detalle usa una vista hija con retorno visible y conserva posición y avance al volver. El resumen final ofrece volver al inicio.
- **Móvil, 320–767 px.** Una columna, margen lateral de 16 px y acciones principales de ancho completo. En Inicio, tarjeta de IA y tarjeta del circuito preparado apiladas. En la vista previa puede fijarse «Iniciar circuito» al pie con área segura y espacio de desplazamiento suficiente. Si el contenido está ampliado o el panel tapa controles, la acción pasa al flujo normal.
- **Tablet, 768–1023 px.** Margen lateral de 24 px. Inicio puede mostrar las dos tarjetas en columnas, con gap de 24 px. Formulario y detalle permanecen en una columna de hasta 640 px.
- **Escritorio, desde 1024 px.** Contenedor de hasta 1120 px con 32 px de margen lateral mínimo cuando haya espacio. Desde este punto se usa el H1 de 36 px. Inicio en dos columnas, contenido de lectura de hasta 640 px y acciones junto al bloque al que responden. Verificar los anchos 320, 390, 768 y 1440 px.
- El MVP usa una barra superior y navegación contextual. La referencia aporta la estética de las tarjetas y recompensas. Buscador, mapa navegable, barra inferior con destinos ajenos al MVP, perfil y funciones sociales quedan fuera de estas pantallas.

## Estados de interfaz

| Estado | Respuesta y texto de referencia |
| --- | --- |
| Carga de generación | «Buscando lugares para tu recorrido…». Conservar los cuatro valores, desactivar envíos simultáneos y mantener la salida «Ver circuito preparado». Asociar un indicador accesible al estado. |
| Error de formulario | Mensaje específico junto al campo, por ejemplo «Ingresa el tiempo disponible en minutos». Mantener los demás datos y enfocar el primer campo inválido tras enviar. |
| Error o tiempo agotado | «No pudimos generar el circuito». Mantener los datos y ofrecer «Reintentar» y «Ver circuito preparado». |
| Sin propuesta viable | «No encontramos un circuito para estas condiciones». Conservar los valores y ofrecer «Ajustar datos», «Reintentar» y «Ver circuito preparado». |
| Costo total desconocido | Aviso en línea «No podemos confirmar el costo total». Mostrar los costos disponibles como estimaciones. |
| Contenido vacío | Antes de generar, el formulario ocupa el espacio útil. Si un itinerario en memoria ya no está disponible tras recargar, volver a Inicio con «Este itinerario ya no está disponible» y acceso al circuito preparado. Omitir secciones vacías de datos prácticos. |
| Éxito parcial y final | «Misión completada» con su sticker y avance actualizado. Al final, «Circuito completado» con el resumen y souvenir digital. |

## Accesibilidad

- Objetivo WCAG 2.2 AA. Mantener al menos 4,5:1 para texto normal, 3:1 para texto grande según WCAG y 3:1 para límites y estados de controles cuando sean necesarios para identificarlos. Pizarra sobre jade da 7,04:1, pizarra sobre coral 6,34:1, pizarra sobre sol 10,69:1 y blanco sobre índigo profundo 7,90:1. Blanco sobre índigo eléctrico da 4,47:1 y se reserva para decoraciones o iconos con contraste suficiente. [Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- Usar objetivo táctil de al menos 44 × 44 CSS px. Mantener foco visible con anillo de 2 px y separación de 2 px, índigo profundo sobre superficies claras o blanco sobre pizarra. El foco queda visible aunque haya una acción fija. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Usar etiquetas persistentes, texto junto al icono para comunicar estados, navegación por teclado y HTML semántico. Devolver el foco a la fila desde la que se abrió el detalle. Anunciar cambios de carga, error y progreso sin desviar el foco durante la espera. Usar texto alternativo para fotos informativas y alternativa vacía para ilustraciones ornamentales.
- Probar reflujo a 320 CSS px, ampliación de texto al 200 % y reducción de movimiento. Con reducción de movimiento, mantener el progreso y las recompensas visibles sin pulsos ni transiciones de entrada. [Reflujo](https://www.w3.org/WAI/WCAG22/Understanding/reflow)

Formato de tokens basado en la [especificación abierta DESIGN.md de Google Labs](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md).
