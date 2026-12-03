======================================================================
   GUÍA DE IMÁGENES PARA LA WEB OFICIAL DE AMIGUS & LUMINARA MC
======================================================================

Sube tus fotos en las carpetas correspondientes respetando EXACTAMENTE
los nombres de archivo en minúsculas. La página detectará cada imagen
automáticamente y reemplazará el placeholder visual sin tocar código.

Recomendaciones generales:
- Formatos compatibles: usa exactamente extensión `.png` (tal como se lista).
- Peso recomendado: menor a 1.5 MB por imagen para carga rápida.
- Si deseas cambiar una extensión a `.jpg` o `.webp`, actualiza la ruta en
  `src/data/` o en el componente correspondiente.

----------------------------------------------------------------------
1. LOGO PRINCIPAL (Carpeta: public/images/)
----------------------------------------------------------------------
- logo-amigus.png
  Uso: Hero principal de Inicio (`/`) y emblema de la comunidad.
  Sugerencia: Foto clásica de AmigUs en el lobby de Among Us.
  Proporción sugerida: Cuadrada (1:1) o 4:3 (ej. 1024x1024 px).

----------------------------------------------------------------------
2. EL ALTO MANDO / FUNDADORES (Carpeta: public/images/fundadores/)
----------------------------------------------------------------------
Proporción sugerida: Cuadrada (1:1), ej. 512x512 px (se recorta centrada).

- lia.png     -> Lia (Monarca)
- kevin.png   -> Kevin (Monarca)
- thiago.png  -> Thiago (Monarca)
- erick.png   -> Erick (Monarca)
- luis.png    -> Luis / Alex (Lord MasterChef - Admin)
- meru.png    -> Meru (El Bufón - Admin)

----------------------------------------------------------------------
3. LUMINARA MC - GALERÍA (Carpeta: public/images/luminara/)
----------------------------------------------------------------------
Proporción sugerida: Panorámica (16:9), ej. 1920x1080 px o 1280x720 px.

- faro.png    -> El Faro de Luminara (icono central y portada del lore)
- spawn.png   -> El Spawn / Plaza de la Luz
- aldea.png   -> Construcciones, caminos o proyectos de la comunidad
- noche.png   -> Vista nocturna iluminada por linternas y el horizonte

----------------------------------------------------------------------
4. CATÁLOGO DE JUEGOS - PAN Y CIRCUS (Carpeta: public/images/juegos/)
----------------------------------------------------------------------
Proporción sugerida: Horizontal (16:10 o 16:9), ej. 1200x750 px.

- among-us.png      -> Salas de Among Us (con Chat de Proximidad)
- minecraft.png     -> Captura de Luminara MC (Minecraft Survival Crossplay)
- roblox.png        -> Captura de sesiones de Roblox
- party-games.png   -> Drawful / Party Games / Gartic / Jackbox
- cine-karaoke.png  -> Noches de Cine, Karaoke y Chismesito

----------------------------------------------------------------------
NOTA SOBRE TAGS DE DISCORD DEL ALTO MANDO:
Puedes definir los usuarios reales permanentes en `src/data/founders.ts`
antes de subir el proyecto a GitHub / ZentexNode. Además, la página
`/fundadores` incluye un botón para editar y probar los tags en vivo.
======================================================================
