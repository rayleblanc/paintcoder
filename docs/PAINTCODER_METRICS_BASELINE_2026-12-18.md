# Paintcoder — baseline de métricas antes de la primera difusión de Reels
**Corte:** 2026-12-18  
**Ventana solicitada:** últimos 7 días (2026-12-11 a 2026-12-18, inclusive).  
**Propósito:** congelar una línea base antes de que los tres Reels publicados empiecen a acumular distribución y comparar mañana cambios, formatos y canales.

## 1. Fuentes y calidad de la medición

- **Metricool:** marca `CARPE DIEM 24`, brandId `8936626`. Conectados: Instagram `@paint_coder`, Facebook Page `Things I Think`, Pinterest `rainerblanco`, TikTok `paintcoder`, YouTube `rainerblanco405@gmail.com`.
- La marca Metricool fue creada el **2026-12-15 19:11 (Europe/Madrid)** y la primera conexión figura a las **19:16**. Por tanto, no hay cobertura completa de los siete días; gran parte de la ventana es anterior a la conexión.
- **Windsor.ai:** la lectura de GA4 y de fuentes sociales quedó bloqueada por el límite del plan Free: 13 cuentas conectadas, pero el plan incluye 1. No se obtuvieron métricas GA4 reales. No interpretar el error como cero tráfico. Enlace de autogestión indicado por Windsor: https://onboard.windsor.ai/connect?next=/app/plan-accounts&user=MjE0ODkzNzg1Mg.n3HKDn3HSLxd_IMOW_t9u4GWhj4
- **Cloudflare:** cuenta Ray; se consultó Workers Observability Usage para 2026-12-11 a 2026-12-19 UTC, agrupado por día con zona America/Havana. El endpoint devuelve eventos observados/ajustados por ABR, no visitantes únicos ni pageviews.
- Las métricas de Metricool para Instagram, Pinterest y algunas redes devolvieron ceros o filas incompletas. Dada la conexión reciente y la ingesta parcial, esos ceros se registran como **dato no consolidado**, no como prueba de que no hubo actividad.

## 2. Línea base social por plataforma

| Plataforma | Lectura devuelta | Interpretación |
|---|---|---|
| Instagram | Evolution devolvió una fila de corte 2026-12-18 con 0 para seguidores, posts del feed, alcance, vistas, reels, interacciones, guardados y contenido total. | No usar como cero real: cuenta conectada recientemente; revisar en siguiente sincronización. |
| Facebook | Page followers visibles: 5 en varios cortes iniciales y 6 en el corte 2026-12-16/17. Feed posts publicados aparecen en días del periodo; algunas filas muestran 3 y 4. Las métricas de alcance/interacción están incompletas y varían por día. | Señal de que existe base pequeña y actividad, pero no hay un total semanal fiable. No comparar todavía por formato. |
| Pinterest | Evolution devolvió 0 en impresiones, Pins, interacciones, clics, clics salientes, guardados y seguidores en el corte consultado. | Línea base no consolidada. El perfil necesita actividad visual consistente y medición de outbound clicks/saves. |
| TikTok | Se registra 1 vídeo publicado el 2026-12-15; vistas, likes, comentarios y shares devueltos en cero en el corte disponible. | No se ha podido publicar el lote reciente por restricción de dominio verificado del conector. El vídeo ya existente requiere otra lectura después de sincronización. |
| YouTube | Evolution devolvió 1 suscriptor. En el periodo aparecen 2 vídeos publicados en el corte 2026-12-15 y 8 vistas; en el corte 2026-12-18 aparece 1 vídeo publicado en rango, con métricas iniciales en cero. | Métricas muy tempranas y agregadas; separar el Short reciente de los vídeos previos en el siguiente corte. |

**Importante:** el corte social de Metricool no sirve aún para declarar qué formato gana. La cuenta se conectó a mitad del periodo y las respuestas no ofrecen un conjunto homogéneo por día/formato. El lote de Reels se publicó el 2026-12-18; esta medición se toma como línea base pre-impacto, no como evaluación de resultados.

## 3. Cloudflare — Workers Observability

- **Eventos observados de toda la cuenta:** 11,500 durante la ventana consultada.
- **Worker `paintcoder`:** 3,500 eventos registrados:
  - 2026-12-14: 1,600
  - 2026-12-15: 700
  - 2026-12-16: 300
  - 2026-12-17: 900
  - No aparecen filas de `paintcoder` en el resultado para 2026-12-11 a 2026-12-13 ni para 2026-12-18.
- El Worker `paintcoder` fue modificado/desplegado según metadata el 2026-12-18 14:43:36 UTC.
- Workers visibles en la cuenta incluyen `paintcoder`, `paintcoder-review`, `bvelt` y `bvelt-radar`.

**Qué significa:** los 3,500 son eventos de observabilidad del Worker, no 3,500 personas, sesiones o visitas. Pueden incluir múltiples eventos por una misma solicitud/flujo. No usar este valor como tráfico web. Para tráfico real necesitamos recuperar GA4 o una métrica de analytics de Pages/Worker que mida requests/pageviews con semántica clara.

## 4. Qué funciona / qué no podemos afirmar todavía

### Evidencia disponible
- La distribución orgánica ya está activa en Instagram y Facebook; el primer Short/Reel también se publicó en YouTube.
- El contenido anterior de texto animado sirve como primera prueba de publicación multiplataforma, pero todavía no tiene voz, música ni stock; no hay datos suficientes para afirmar que funciona mejor que una foto.
- El Worker de Paintcoder recibe eventos de producción; existe actividad técnica, pero el conteo no representa visitas humanas.

### Sin evidencia suficiente
- No se puede afirmar todavía que los Reels superen a fotos ni que Pinterest esté funcionando peor.
- No hay datos fiables de clics hacia la web, visitas de perfil, guardados o conversaciones atribuibles a los tres Reels.
- No se puede evaluar la distribución geográfica del público ni atribuir conversiones.

## 5. Acciones para el próximo corte (mañana)

1. Volver a leer Metricool para los mismos cinco canales, manteniendo separadas las métricas de posts del feed, reels, historias, Pins y vídeos.
2. Revisar individualmente los tres Reels por ID en Instagram y Facebook y el Short de YouTube por URL; capturar vistas, alcance, likes, comentarios, compartidos, guardados y retención cuando estén disponibles.
3. Comparar el cambio contra esta línea base, pero marcar los canales con sincronización incompleta como **no comparables**.
4. Recuperar GA4: el plan Windsor Free bloquea lecturas por exceso de cuentas conectadas. No desconectar cuentas ni cambiar de plan sin decisión del usuario. Alternativa: revisar directamente la propiedad GA4 Paintcoder con una conexión de cuenta compatible o reducir las cuentas conectadas desde el panel si el usuario lo decide.
5. Revisar en Cloudflare métricas de requests/visitas de la ruta `paintcoder.raybg.workers.dev` con un método que distinga solicitudes de eventos observability.
6. Mantener UTMs distintos por red en las próximas publicaciones para atribuir clics: `utm_source=instagram|facebook|pinterest`, `utm_medium=organic_social`, `utm_campaign=paintcoder_story`.

## 6. Regla de comparación

Para cada plataforma calcular:
- Variación absoluta = valor de mañana − línea base.
- Variación porcentual solo si la línea base es mayor que cero.
- Engagement rate con denominador explícito (alcance o impresiones; nunca mezclar).
- Para vídeos: vistas, retención/tiempo medio, compartidos y follows.
- Para imágenes: alcance/impresiones, guardados, clics salientes y visitas al perfil.

No declarar ganador con una sola publicación ni con métricas incompletas. La meta inmediata es identificar señales repetibles, no inflar números.

## 7. Leonardo.Ai — lote fotográfico creado después del corte de métricas

- La cuenta conectada está en workspace **Personal**; no hay equipos asociados.
- El catálogo muestra muchos modelos, pero la guía de acceso personal indica que la cuenta solo puede generar con modelos **Auto**. FLUX Schnell está listado, pero el intento de generación directa fue rechazado por requerir upgrade. Leonardo Agent tampoco está incluido en el plan.
- Se generaron **4 imágenes reales con Auto Image** (1024×1536), cada una en una petición independiente. Las cuatro terminaron en estado COMPLETE.
- Coste devuelto por Leonardo: **13 créditos por imagen, 52 créditos total**. El conector no expone el saldo remanente.
- No hubo upgrade ni compra de plan.
- Las imágenes son ilustraciones conceptuales de IA, no fotografías documentales del fundador.
- Los cuatro activos y sus URLs, captions adaptados a Instagram/Facebook/Pinterest y reglas de declaración IA están registrados en [PAINTCODER_PHOTO_CONTENT_BATCH_2026-12-18.md](PAINTCODER_PHOTO_CONTENT_BATCH_2026-12-18.md).
- Estado al cierre de aquella primera revisión: pendientes de publicación. **Actualización posterior del 2026-12-18:** las cuatro imágenes se publicaron en Facebook y Pinterest; ver la sección 9. Instagram quedó pendiente por proporción de imagen.

## 8. Referencias operativas

- Web Paintcoder: https://paintcoder.raybg.workers.dev/
- Ways to help: https://paintcoder.raybg.workers.dev/ways-to-help
- Telegram: https://t.me/Rainer90
- Email: brainer397@gmail.com
- Documento de producción audiovisual: [PAINTCODER_VIDEO_PRODUCTION_AND_STOCK_MEDIA.md](PAINTCODER_VIDEO_PRODUCTION_AND_STOCK_MEDIA.md)
- Lote inicial de Reels: [PAINTCODER_REELS_BATCH_2026-12-18.md](PAINTCODER_REELS_BATCH_2026-12-18.md)


## 9. Revisión ampliada y distribución fotográfica — 2026-12-18 (corte posterior)

### Publicación confirmada
- Facebook Page **Things I Think**: 4 publicaciones fotográficas publicadas correctamente:
  - Ocean/horizon: post `847820485088678_122157325257160573`.
  - Android/software workspace: post `847820485088678_122157325395160573`.
  - Green shoot/concrete: post `847820485088678_122157325521160573`.
  - City sunrise: post `847820485088678_122157325689160573`.
- Pinterest `rainerblanco`: tablero público **Paintcoder — Building a Better Life**, ID `677721512615895833`; 4 Pins publicados:
  - https://www.pinterest.com/pin/677721443979320532/
  - https://www.pinterest.com/pin/677721443979320533/
  - https://www.pinterest.com/pin/677721443979320535/
  - https://www.pinterest.com/pin/677721443979320536/
- Las descripciones y alt text indican que son imágenes generadas con IA, no fotografías documentales.
- Instagram: no publicado. Los originales son 1024×1536 (2:3); la acción de feed requiere 4:5 a 1.91:1. No se forzó ni se deformó la imagen. Próximo paso técnico: preparar versiones 4:5 sin recortar elementos esenciales y volver a publicar con la etiqueta de contenido IA.
- YouTube: el corte de Metricool identifica tres vídeos publicados en el rango, IDs `mAwHaewvms0`, `vuUiPATKaTU`, `JEmRCe-TzX4`; métricas de vistas/retención por vídeo llegaron nulas. Esto no prueba cero vistas.
- TikTok: un vídeo listado el 2026-12-15, URL https://www.tiktok.com/@paintcoder/video/7719609568036293906 ; Metricool devolvió 0 vistas/likes/comentarios/shares en el corte.

### Lectura ampliada de Metricool
- Facebook Reels devolvió 4 filas con vistas: **8, 714, 292 y 130**; likes: **1, 203, 106 y 46**; comentarios: 0 en las cuatro filas. Son métricas de esos Reels, no total de página ni rendimiento de las cuatro fotos recién publicadas.
- Instagram Reels: la consulta de detalle devolvió 0 filas. La evolución del 18 devolvió una fila con ceros. Estado: **no consolidado**.
- Pinterest Pins: la consulta del rango 11–18 devolvió 0 filas porque los cuatro Pins nuevos se publicaron después de la lectura previa del perfil; deben medirse en el siguiente corte.
- Facebook Evolution tiene filas parciales: seguidores visibles 5–6; publicaciones/contenido, alcance e interacciones aparecen nulos en varios días. No sumar nulos como ceros ni declarar un total semanal.
- La marca Metricool se creó el 15 de diciembre, por lo que la ventana solicitada no tiene cobertura homogénea. Mantener esta limitación en toda comparación.

### Cloudflare: tráfico HTTP real medido por el edge
Se consultó `events.httpRequests` con ventana 2026-12-11 04:00 UTC a 2026-12-19 03:59 UTC. El dataset aplica Adaptive Bit Rate; se ponderó con `sum(sampleInterval)`. Son **estimaciones de solicitudes HTTP**, no usuarios únicos ni sesiones.

| Host / tipo | Solicitudes estimadas |
|---|---:|
| `paintcoder.raybg.workers.dev` — navegador (`eyeball`) | **7,821** |
| `bvelt.app` — navegador | 19,628 |
| `www.bvelt.app` — navegador | 1,188 |

Para Paintcoder:
- Filas muestreadas: 7,327; solicitudes ponderadas estimadas: 7,821.
- Estados: 200 = 5,828; 307 = 1,270; 304 = 594; 404 = 98; 405 = 7; 401 = 7; 499 = 6; 403 = 5; 500 = 4; 301 = 2; 202 = 2.
- Rutas con más solicitudes estimadas: `/` 830 (200), `/wall` 597 (307) + 163 (200), `/es/novedades` 554 (307) + 101 (200), `/es/` 378 (200), `/api/posts` 359 (200), `/ways-to-help` 260 (200), `/api/settings` 245 (200), `/es/el-proyecto-construido-en-android` 240 (200), `/the-android-built-project` 146 (200), `/es/como-ayudar` 106 (200), `/log` 66 (200).
- La mayor parte de las solicitudes devueltas fueron 200/304/307. Hay 98 solicitudes 404 estimadas y pocos errores 401/403/500; conviene identificar las rutas concretas de 404/500 en una auditoría posterior.
- `/wall` y `/es/novedades` generan redirecciones 307 importantes. Verificar si son canonicalización esperada y evitar cadenas de redirección.
- La cifra anterior de **3,500 eventos de Workers Observability** sigue siendo distinta: no es tráfico web. No mezclarla con las 7,821 solicitudes HTTP estimadas.

### Bloqueo de GA4 / Windsor
- El intento de lectura de Pinterest en Windsor fue rechazado porque el plan Free tiene límite de 1 cuenta, mientras hay 13 cuentas conectadas (Bing Webmaster 1, Facebook Organic 1, GBP 1, GA4 4, Instagram 1, Pinterest 1, Search Console 2, TikTok 1, YouTube 1).
- El bloqueo es de cuota de lectura, no falta de datos ni error de Paintcoder. No desconectar cuentas ni cambiar de plan sin autorización.
- GA4 sigue sin una lectura utilizable desde Windsor. Por ello no hay usuarios, sesiones, conversiones ni atribución de redes confirmados. Cloudflare aporta solicitudes HTTP estimadas, no usuarios.
- Autogestión Windsor: https://onboard.windsor.ai/connect?next=/app/plan-accounts&user=MjE0ODkzNzg1Mg.n3HKDn3HSLxd_IMOW_t9u4GWhj4

### Prioridades concretas del siguiente corte
1. Preparar y publicar las cuatro versiones 4:5 en Instagram; etiquetar contenido IA.
2. Leer métricas individuales de los cuatro Pins y las cuatro fotos de Facebook después de que las plataformas procesen los datos.
3. Volver a consultar los cuatro Reels de Facebook, Reels de Instagram, TikTok y los tres vídeos de YouTube con la misma ventana móvil.
4. Revisar rutas 404/500 y redirecciones 307 de Paintcoder; confirmar si son rutas inválidas, crawlers, enlaces antiguos o normalización correcta.
5. Recuperar GA4 sin cambiar plan ni desconectar cuentas de Windsor sin aprobación; si se mantiene el bloqueo, evaluar conexión directa compatible de la propiedad Paintcoder.
6. En las próximas publicaciones mantener UTMs por plataforma y por creativo para atribuir sesiones/clics cuando GA4 esté operativo.

