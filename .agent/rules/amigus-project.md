# Reglas Globales del Proyecto: Portal Web Comunidad AmigUs

## 1. Stack Tecnológico y Despliegue (ZentexNode Node.js App Hosting)
- **Framework:** React 18+ con Vite y TypeScript (SPA).
- **Estilos:** Tailwind CSS + Lucide React para iconografía.
- **Enrutamiento:** `react-router-dom` (usando `BrowserRouter`).
- **Servidor de Producción:** El proyecto se desplegará desde GitHub en el servicio **AI App Hosting (Node.js)** de ZentexNode.
  - Asegúrate de configurar `package.json` con `"build": "vite build"` y `"start": "vite preview --host 0.0.0.0 --port ${PORT:-3000}"` (o usar un servidor ligero como `serve -s dist -l ${PORT:-3000}`) para que el contenedor Node.js de ZentexNode levante el puerto automáticamente sin fallar.

## 2. Identidad Visual (Inspiración Among Us + Gamer Espacial)
- **Estética Principal (AmigUs):** Temática espacial oscura (*Deep Space* `#0B0D17` y paneles `#131629`), con acentos neón vibrantes inspirados en los colores clásicos de tripulantes de Among Us: Rojo Carmesí (`#C51111`), Cian (`#38FEDC`), Morado (`#6B2FBC`) y Amarillo (`#F5F557`), con bordes sutiles estilo interfaz de nave espacial (Skeld HUD) y estrellas animadas sutiles en el fondo.
- **Sub-identidad para la ruta `/luminara`:** Cuando el usuario navegue a la sección de Minecraft (**Luminara MC**), la paleta debe transicionar hacia una estética medieval mística oscura (`#0F0E13`) con acentos en **Dorado Imperial (`#D4AF37`)** y **Blanco Luminoso (`#F8FAFC`)**, respetando su temática de paz, luz y el Faro.

## 3. Reglas de Contenido y Seguridad
- **Acceso Privado a Discord:** NUNCA generes enlaces ficticios tipo `discord.gg/amigus`. El servidor es privado y gestionado por admisión directa de los administradores. Todo botón de "Unirse" debe abrir un modal interactivo con los pasos para solicitar ingreso (contactar a un Fundador/Admin en Discord o enviar solicitud).
- **Gestión de Imágenes (Placeholders):** Todas las imágenes deben apuntar a rutas locales organizadas dentro de `public/images/` (ej. `/images/logo-amigus.png`, `/images/luminara/faro.png`, `/images/fundadores/admin1.png`). Crea componentes de imagen con *fallback* visual elegante (un recuadro con borde punteado e ícono que indique el nombre exacto del archivo a reemplazar) para que la web luzca bien desde el segundo uno mientras el usuario sube sus fotos reales.