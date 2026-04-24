# Urban Threads — Migración a React (Vite)

Proyecto migrado a React/Vite replicando visualmente la maquetación objetivo.

Objetivo de entrega
- Entregar un repositorio con la migración del proyecto que cumpla los
	requisitos del ejercicio: enrutamiento con `react-router-dom`, mínimo 5
	componentes, convenciones de nombres, formulario con captura y al menos 5
	commits descriptivos.

Estado actual (resumen)
- Componentes implementados: `Navbar`, `Hero`, `FeatureCard`, `ProductCard`, `Footer`.
- Páginas: `Home`, `Products`, `Contact`.
- Router: `src/router/AppRouter.jsx` con rutas `/`, `/productos`, `/contacto`.
- Estilos en `src/styles/global.css` que intentan mantener la fidelidad visual.
- Formulario en `Contact` guarda los datos en `localStorage` y los imprime en consola.
- Script auxiliar `tools/fetch_assets.py` creado para descargar imágenes/fuentes.

Estructura del proyecto (relevante)

- `src/`
	- `assets/` — imágenes y fuentes (vacío o con placeholders)
	- `components/` — componentes reutilizables (Navbar, Footer, ProductCard...)
	- `pages/` — vistas (Home, Products, Contact)
	- `router/` — `AppRouter.jsx` (rutas)
	- `styles/` — `global.css`
	- `App.jsx`, `main.jsx`

Instalación y ejecución

```bash
# instalar dependencias
npm install

# iniciar servidor de desarrollo
npm run dev

# build para producción
npm run build
```

Descargar assets originales (opcional)

Si quieres que el proyecto use las imágenes y fuentes originales, ejecuta
localmente (requiere Python 3):

```bash
python tools\fetch_assets.py
```

Esto descargará los archivos detectados a `src/assets/`. Reemplaza manualmente
las referencias a los assets en los componentes si es necesario.

Guía de commits sugeridos (mínimo 5)

1. chore: project scaffold (Vite + React) — base inicial
2. feat: add core components (Navbar, Hero, Footer, ProductCard, FeatureCard)
3. style: add global styles (src/styles/global.css) — layout y paleta
4. feat: add pages and router (Home, Products, Contact + react-router-dom)
5. feat: contact form state + localStorage (capture inputs)
6. chore: add tools/fetch_assets.py and README

Puedes crear commits intermedios más pequeños (por ejemplo: `fix: hero styles`,
`refactor: component names`) para documentar el proceso.

Notas para entrega y comprobación
- Asegúrate de tener al menos 5 commits con mensajes descriptivos antes de
	empujar al repositorio remoto.
- Verifica rutas abriendo `/`, `/productos` y `/contacto` en la app.
- El formulario debe permitir escribir y almacenar (comprueba `localStorage` y
	la consola del navegador después de enviar).

Tareas pendientes que puedes completar localmente
- Ejecutar `tools/fetch_assets.py` para poblar `src/assets/`.
- Revisar y ajustar estilos responsivos en `src/styles/global.css`.
- Reemplazar placeholders por imágenes reales en `product-image` y `hero`.

Si quieres, puedo:
- Proponer una secuencia de commits con descripciones exactas para copiar/pegar.
- Ajustar estilos para aumentar la fidelidad visual ahora (dímelo) o generar
	un PR con los cambios sugeridos.

Contacto
- Si necesitas cambios puntuales (espaciado, tipografías, optimizaciones),
	dime cuáles y los aplicaré.

