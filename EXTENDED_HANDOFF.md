# Continuidad
Ruta: E:\Programacion\aluminio-vidrio-carrusel
Objetivo: demo local comercial para diseño, fabricación e instalación de aluminio y vidrio en Amozoc de Mota.
## P0 · Inicio
Carpeta inspeccionada y vacía antes de crear estos documentos. Stack previsto React, Vite y TypeScript con CSS propio. Documentos iniciales AGENTS.md, DESIGN_SYSTEM.md, ASSETS_REQUIRED.md y este traspaso. Build pendiente de implementación.
Próxima tarea: preparar proyecto local, portada, catálogo y contacto.
## P0 · Estructura
Proyecto configurado con React y React DOM para la interfaz, TypeScript para tipos y Vite para servidor y build. Datos comerciales en src/data.ts, composición en src/App.tsx, utilidades visuales y diálogo en src/ui.tsx. Portada, navegación, catálogo y contacto implementados en React. Compilación pendiente de incorporar archivos de P1 y hoja visual.
## P1 · Inicio y funciones
Cotizador en src/Quote.tsx. Cinco pasos, validación local, vuelta y edición con el mismo borrador en memoria, enlace codificado para WhatsApp y correo, copia al portapapeles y alternativas de contacto. Los datos solo salen del navegador por acción del visitante. Showcase.tsx contiene el selector conceptual y la galería filtrable con diálogo, teclado y gesto horizontal. Siguiente tarea: completar estilos, instalar medios y validar build y flujos.
## P1 · Cierre de implementación y P2 · Inicio
Estilos y sistema responsive en src/styles.css. El programa ya contiene los módulos completos para P0 y P1. P2 aplica animación CSS corta, carga diferida, metadatos, foco visible y reducción de movimiento. Pendientes: medios definitivos de la demostración, comprobación del build y recorrido en navegador.
## P2 · Cierre y estado actual
Demo navegable y completa para revisión local. Portada y navegación responsive, ocho categorías con fichas, cuatro muestras de acabados, seis referencias filtrables, presentación de empresa, contacto y cotizador de cinco pasos. Las opciones de catálogo provienen de las referencias visuales y se identifican los puntos por verificar. Las imágenes son ilustrativas y el logotipo oficial sigue pendiente.
La crítica visual a 390 px y 1440 px revisó jerarquía, tamaño de encabezado, lectura de los CTA y encuadres. Se alinearon las dos imágenes principales del catálogo, se ordenó la cuadrícula de galería y se dejó el identificador tipográfico provisional. Se comprobó la carga de todos los medios de la página, incluido el contenido diferido. La animación usa CSS con reducción de movimiento.
### Archivos y arquitectura
- index.html, public/favicon.svg: entrada, metadatos, Open Graph y favicon.
- src/main.tsx, src/App.tsx: arranque y secciones principales.
- src/data.ts: catálogo tipado, acabados, galería, configuración de contacto y rutas.
- src/ui.tsx, src/Showcase.tsx, src/Quote.tsx: imágenes con respaldo, diálogo accesible, selector, galería y asistente.
- src/styles.css, public/media/: sistema visual, WebP y WOFF2 locales con licencias.
- package.json, package-lock.json, tsconfig.json y src/vite-env.d.ts: dependencias exactas, resolución y tipos.
React y React DOM 19.2.0 (MIT) renderizan la interfaz. Vite 7.3.8 (MIT) sirve y empaqueta. TypeScript 5.9.3 (Apache-2.0) comprueba el código y los paquetes @types (MIT) tipan React. Node.js 24.19.0 y npm 11.17.0 verificados. No se necesitan motores adicionales de animación. El sitio es estático y el cotizador conserva el borrador en memoria mientras está abierto.
### Verificación
npm.cmd run build completado con Vite 7.3.8 y TypeScript, salida dist/. JS de 216.20 kB (68.15 kB gzip) y CSS de 14.59 kB (4.46 kB gzip). npm.cmd audit reportó 0 vulnerabilidades al cierre. Durante la instalación npm informó sobre el script opcional de esbuild, con binario y build funcionales. Se probó tanto el servidor de desarrollo como dist/ servido localmente con Chromium: 320, 375, 390, 768, 1024 y 1440 px sin desbordamiento, consola sin errores ni advertencias, validaciones y edición del cotizador, medidas desconocidas y decimales, enlaces generados, foco, navegación móvil, selector, filtros, flechas, gesto simulado y Escape. Sin pruebas en dispositivos físicos ni verificación de recepción de mensajes. No se observan errores de aplicación en los recorridos probados.
### Ejecutar en Windows
```powershell
Set-Location -LiteralPath 'E:\Programacion\aluminio-vidrio-carrusel'
npm.cmd install
npm.cmd run dev
# Visitar http://127.0.0.1:5173/ o el puerto que imprima Vite.
npm.cmd run build
# Para revisar el build:
npm.cmd run preview
```
### Pendiente comercial
Obtener logotipo original y fotos autorizadas, confirmar catálogo de modelos (especialmente barandales y tragaluces), tonos y acabados disponibles, proceso y WhatsApp. En src/data.ts, contact.whatsapp.enabled controla si se presenta el canal y verified controla el aviso de disponibilidad. Confirmar el canal con Carrusel antes de cambiar verified. El encabezado y pie toman la marca tipográfica del componente Brand en src/ui.tsx. Revisar legibilidad y dimensiones al incorporar arte oficial. Los enlaces de redes son los suministrados en el encargo. La consulta directa de perfiles no devolvió contenido.
### Continuación con Ollama y OpenCode
Abre esta misma ruta en terminal y ejecuta opencode con tu modelo local de Ollama configurado. Lee AGENTS.md, este documento, DESIGN_SYSTEM.md y ASSETS_REQUIRED.md. Ejecuta el proyecto antes de editar. Toma los archivos y el diseño actuales como base.
Primera instrucción para OpenCode: «Continúa la demo existente de Carrusel en esta carpeta. Lee los cuatro documentos de continuidad y arranca con npm.cmd run dev. Cuando te entregue medios autorizados, sustituye el identificador provisional por el logo oficial y reemplaza una imagen piloto siguiendo ASSETS_REQUIRED.md. Actualiza únicamente la procedencia de la imagen reemplazada, comprueba 390 y 1440 px, ejecuta npm.cmd run build y registra el resultado en EXTENDED_HANDOFF.md».
## Revisión de portada, menú y catálogo · 26 de noviembre de 2026
El usuario pidió una apertura centrada y con más presencia, un menú contemporáneo con líneas centradas y un catálogo visual con separadores alineados. Se editaron src/App.tsx, src/ui.tsx y src/styles.css. La portada reutiliza hero.webp como fondo a ancho completo, con titular, descripción, botones y acceso a soluciones centrados. El menú móvil despliega enlaces centrados y conserva Escape. El catálogo usa los ocho WebP existentes y mantiene el acceso de cada ficha al cotizador. No se añadieron dependencias.
Se verificaron en Chromium 320, 375, 390, 768, 851, 900, 1024 y 1440 px, sin desbordamiento, con portada centrada y líneas de catálogo alineadas por fila. Se verificaron el menú, el cotizador, la galería y la carga de imágenes. Build npm.cmd run build válido. La siguiente revisión en OpenCode debe partir de esta composición centrada.
## Revisión de imágenes y menú
La petición de imágenes más cercanas a las capturas se resolvió con diez referencias ilustrativas nuevas en public/media, optimizadas a WebP. Se incorporó un ventanal blanco más cotidiano en la portada y se renovaron catálogo, galería y taller. Cambiaron el texto alternativo de portada y el nombre de la ventana de fachada azul en la galería. Las escenas siguen identificadas como referencias visuales. ASSETS_REQUIRED.md documenta las instrucciones de generación y las rutas vigentes.
El botón Menú conserva la etiqueta y usa un chevrón centrado que gira al desplegar. Se verificaron la carga y los recortes en Chromium, el giro, el cierre con Escape, los flujos principales y los ocho anchos de la revisión anterior. npm.cmd run build completado correctamente.
## Cierre centrado y cotización por WhatsApp
Se actualizó el bloque de contacto de src/App.tsx y src/styles.css con «Hablemos de tu espacio» centrado, un CTA que abre el cotizador, llamada directa e Instagram. Correo y Facebook permanecen accesibles. Los enlaces de fragmento funcionan también al cargar directamente la SPA. El usuario eligió mensaje prellenado y envío manual en WhatsApp. En src/Quote.tsx el resumen explica la confirmación en WhatsApp. El enlace apunta a wa.me con el número configurado y el mensaje codificado. La disponibilidad del número sigue pendiente de confirmar con Carrusel. El proyecto no incorpora servicios externos de envío.
Build correcto. Chromium comprobó el centrado en siete anchos entre 320 y 1440 px, los destinos de llamada e Instagram y el recorrido desde el CTA hasta la apertura de WhatsApp con el texto completo mediante destino simulado.
