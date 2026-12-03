# AmigUs — Web Oficial & Portal Luminara MC

Aplicación web oficial (SPA) de la comunidad privada de Discord **AmigUs** y su servidor de Minecraft Survival Crossplay **Luminara MC**, lista para desplegarse desde GitHub en **ZentexNode (Node.js App Hosting)**.

## Rutas de la SPA
- `/` — **Inicio**: Hero espacial con logo de la comunidad (`/images/logo-amigus.png`), sección *Nuestra Esencia*, banner destacado de Luminara MC y modal de **Solicitar Acceso al Discord**.
- `/juegos` — **Pan y Circus**: Catálogo interactivo filtrable por categoría (`Party`, `Survival`, `Competitivo`, `Eventos`).
- `/luminara` — **Luminara MC**: Estética oscura/dorada (El Faro y La Luz), panel de conexión rápida (`miamigc.zentexnode.com` · Puerto Bedrock `25066`), consulta en vivo a `api.mcsrvstat.us/3`, lore, características y galería interactiva.
- `/fundadores` — **El Alto Mando / Concilio**: Fichas estilo tripulante para los 4 Monarcas (Lia, Kevin, Thiago, Erick), Lord MasterChef (Luis / Alex) y El Bufón (Meru), con tags de Discord copiables y editables.

## Imágenes personalizadas
Revisa `public/images/README-IMAGENES.txt` para ver el nombre exacto de cada archivo `.png` en `public/images/`, `public/images/fundadores/`, `public/images/luminara/` y `public/images/juegos/`.

## Comandos locales
```bash
npm install
npm run dev       # Desarrollo local con Vite
npm run build     # Verificación TypeScript + compilación de producción en dist/
npm start         # Sirve dist/ con serve en 0.0.0.0:${PORT || 3000}
```

## Despliegue en ZentexNode (Node.js App Hosting)
1. Sube este repositorio a GitHub.
2. En ZentexNode, conecta el repositorio y configura:
   - **Install command:** `npm install`
   - **Build command:** `npm run build`
   - **Start command:** `npm start`
3. `npm start` ejecuta `scripts/start.mjs`, que levanta `serve -s dist` en `0.0.0.0` usando `process.env.PORT || 3000` (y compila automáticamente `dist/` si el host no ejecuta una fase previa de build).
