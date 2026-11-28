# Prompt de Stitch · SC-05 Circuito completado

Diseña únicamente **Circuito completado** para Sendas, app web en español para residentes de Tarija. Aplica [DESIGN.md](../DESIGN.md) y [STITCH_MASTER_PROMPT.md](../STITCH_MASTER_PROMPT.md). Usa fondo `#F8FAFC`, superficie blanca, pizarra `#0F172A`, H1 Poppins 700, cuerpo DM Sans y contorno Lucide cuando corresponda.

- Muestra una barra superior blanca con la marca «Sendas». Encabeza el contenido con «Circuito completado» y resume el circuito por nombre y por total real de misiones. Usa «5 de 5 misiones completadas» como ejemplo del preparado.
- Haz protagonista el souvenir digital dentro de una tarjeta con radio de 24 px. Ilustra la medalla en amarillo sol `#FBBF24`, con cintas coral `#FF6B4A`, contorno pizarra y silueta patrimonial. Escribe el nombre de la recompensa como texto.
- Para la transición directa desde el último detalle, añade una confirmación compacta «Misión completada» con el sticker de esa misión. Distingue visualmente el sticker de la medalla final por tamaño y jerarquía. Usa «Volver al inicio» como acción jade `#00B894` con texto pizarra y borde `#047857`.
- Solo muestra esta pantalla cuando todas las misiones de la sesión se completaron. Si la sesión está incompleta, vuelve a SC-03. Si falta, vuelve a SC-01. El resumen se forma con datos locales y se muestra sin espera de red.
- Entrega el frame móvil a 390 px con una columna y margen de 16 px. Restringe la lectura a 640 px en anchos mayores. Usa confirmación con texto e icono, foco visible y una celebración estática usable con movimiento reducido. Mantén la recompensa dentro de la experiencia de recorrido, sin canje ni historial.
