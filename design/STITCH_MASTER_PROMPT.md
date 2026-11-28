# Prompt maestro para Google Stitch

Diseña **Sendas**, una app web en español para residentes de Tarija, Bolivia. La experiencia permite descubrir lugares histórico-culturales, consultar paradas e iniciar un circuito. Cada parada tiene una misión. Completarla manualmente otorga un sticker digital y completar todas las misiones desbloquea un souvenir digital. El circuito preparado tiene al menos cinco paradas. El itinerario generado con IA usa el mismo flujo de consulta, inicio y recompensas.

Usa `DESIGN.md` como sistema de diseño y, si se adjunta la lámina visual, toma de ella la paleta, el carácter de los titulares, las fotografías de patrimonio y la ilustración plana. Usa siempre el nombre **Sendas**. Genera una familia de pantallas que parezca un solo producto, con componentes y estados reutilizables.

## Identidad

- Personalidad cercana, curiosa y alegre, con fotografías locales y celebración contenida. Prioriza instrucciones y acciones útiles.
- Verde jade `#00B894` para acciones del recorrido, hover `#00A886`, texto pizarra `#0F172A` y borde verde oscuro `#047857`. Índigo eléctrico `#6366F1` para acentos de IA. Usa índigo profundo `#4338CA` con blanco en el botón de IA, y para enlaces y foco sobre claro. Reserva coral `#FF6B4A` para acentos y cintas, y amarillo sol `#FBBF24` para stickers y souvenir, con texto pizarra.
- Fondo `#F8FAFC`, tarjetas blancas `#FFFFFF`, texto secundario `#475569`, divisores suaves `#E2E8F0` y borde de controles `#64748B`. Estados con icono y etiqueta: éxito `#047857` sobre `#ECFDF5`, aviso `#92400E` sobre `#FFFBEB`, error `#B91C1C` sobre `#FEF2F2` e información `#4338CA` sobre `#EEF2FF`.
- Usa Poppins 700 para H1 de 28/36 px en móvil y 36/44 px desde 1024 px. Usa Poppins 600 para H2 de 22/30 y títulos de tarjeta de 18/26. Usa DM Sans 400 para cuerpo de 16/24 y metadatos de 14/20. Etiquetas de 14/20 a 600 y botones de 16/24 a 700.
- Usa espaciados de 4, 8, 12, 16, 24, 32, 48 y 64 px. Radios de 12 px en controles, 16 px en tarjetas, 24 px en la tarjeta de IA y el souvenir, y formas de píldora en etiquetas y progreso. Borde de 1 px y sombra de tarjeta `0 2px 8px rgb(15 23 42 / 0.06)`. Botones sólidos de mínimo 48 px de alto.
- Usa iconos Lucide de contorno de 2 px y tamaño de 20 a 24 px. Fotos de lugares reales de Tarija con luz natural, recorte 16:9 en circuitos y 4:3 en detalle. Para fotos no disponibles, permite una ilustración temática sin atribuirla a un sitio real. Ilustra adultos con mochilas en colores planos y contorno pizarra. Para la IA, usa un robot blanco con ribetes índigo y cara pizarra con jade. Para recompensas, usa un sticker con check y una medalla amarilla con cintas coral y silueta patrimonial como souvenir.

## Pantallas conectadas

Genera cinco pantallas únicas. La vista previa y el recorrido activo son variantes de Circuito. El resultado de IA abre esa misma pantalla en vista previa.

1. **Inicio.** Barra superior blanca con «Sendas». Tarjeta de generación con robot, superficie índigo clara y acción «Generar con IA». Tarjeta del circuito preparado con foto, título, Tarija, cinco paradas de ejemplo y «Ver circuito».
2. **Formulario de IA.** Muestra cuatro campos con etiquetas persistentes: «Tiempo disponible» en minutos, «Clima previsto» como selector, «Cantidad de personas» y «Presupuesto total» en Bs. Usa «Generar circuito». Para la demo, muestra 60 min, lluvia, 2 personas y Bs 40. Durante la espera conserva los valores y ofrece «Ver circuito preparado».
3. **Circuito.** Comparte cabecera y lista ordenada para el circuito preparado o generado. En vista previa, muestra las estimaciones disponibles y destaca «Iniciar circuito». Si el costo del generado es desconocido, muestra «No podemos confirmar el costo total». En modo activo, muestra los estados de las misiones, la barra de 8 px con pista `#E2E8F0` y relleno `#047857`, y el texto «N de M misiones completadas».
4. **Detalle de parada.** Muestra nombre, ubicación en texto, motivo de visita, dato histórico o cultural y una misión. Incluye horarios, costo y acceso cuando exista información. El estado de vista previa permite consultar. Durante el recorrido presenta «Marcar como completada». El botón «Volver» retorna a la lista sin alterar el avance.
5. **Circuito completado.** Haz visible la medalla de souvenir digital, el nombre de la recompensa, el resumen con el total real de misiones y la acción «Volver al inicio». La recompensa aparece al completar la última misión pendiente. Si la transición desde el detalle es directa, muestra también la confirmación y el sticker de la última misión.

Genera variantes reutilizables para carga («Buscando lugares para tu recorrido…»), campo inválido con texto específico, error («No pudimos generar el circuito»), falta de propuesta viable («No encontramos un circuito para estas condiciones»), costo desconocido, misión completada y circuito completado. En un error, conserva los datos y muestra «Reintentar» y «Ver circuito preparado». En una propuesta inviable, ofrece también «Ajustar datos». Para un itinerario que ya no está disponible, muestra un aviso al volver a Inicio y acceso al circuito preparado. Antes de generar, el formulario es el contenido útil.

## Adaptación y entrega

- Crea las pantallas en móvil de 390 px y adapta Inicio, vista previa y recorrido a escritorio de 1440 px. Verifica reflujo a 320 px. Móvil en una columna con margen de 16 px. Desde 768 px usa margen de 24 px, Inicio en dos columnas con separación de 24 px y formularios y detalle en columna de hasta 640 px. Desde 1024 px usa contenedor de hasta 1120 px con margen lateral de al menos 32 px si cabe.
- Usa navegación contextual con barra superior y retorno visible. Permite fijar «Iniciar circuito» al pie solo cuando el área segura y el desplazamiento mantienen visible el contenido y el foco.
- Apunta a WCAG 2.2 AA. Contraste de 4,5:1 para texto normal, 3:1 para texto grande y elementos funcionales, y objetivos táctiles de 44 × 44 px como mínimo. Usa foco visible de 2 px con 2 px de separación, estados con icono y texto, etiquetas persistentes y orden de lectura lógico. Mantén la información visible con movimiento reducido.
- Limita los destinos al alcance del MVP. Excluye mapa navegable, GPS, QR, buscador, perfiles, registro, historial, comparación de rutas, funciones sociales y canje. Evita copiar texto de muestra, la maqueta de teléfono y el fondo de escritorio de la lámina. Etiqueta cualquier resultado ficticio usado para un ensayo como «Itinerario simulado».
- Entrega las pantallas como una secuencia navegable y conserva las variantes al exportar o iterar el diseño. Usa el mismo sistema para circuitos preparados y generados.
