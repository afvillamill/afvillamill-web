# afvillamill.com

Sitio profesional de Andrés F. Villamil-Lozano, construido con [Astro](https://astro.build) y desplegado en GitHub Pages bajo el dominio `afvillamill.com`.

## Estructura

```
src/
├── layouts/BaseLayout.astro   # layout común (nav + footer + fuentes)
├── components/                # NavBar, Footer
├── styles/global.css          # tema de colores tierra + Libre Baskerville
└── pages/
    ├── index.astro             # Presentación
    ├── investigacion/
    ├── publicaciones/
    ├── docencia/
    ├── actividades/
    ├── divulgacion/
    ├── cv/
    └── contacto/
```

## Comandos

| Comando           | Acción                                      |
| ------------------ | -------------------------------------------- |
| `npm install`       | Instala dependencias                         |
| `npm run dev`        | Servidor local en `localhost:4321`           |
| `npm run build`      | Compila el sitio en `./dist/`                |
| `npm run preview`     | Previsualiza el build localmente             |

## Despliegue

El workflow `.github/workflows/deploy.yml` compila y publica `./dist` en GitHub Pages en cada push a `main`. El archivo `public/CNAME` fija el dominio custom `afvillamill.com`; en el repositorio de GitHub debe configurarse Settings → Pages → Source: GitHub Actions, y el DNS del dominio debe apuntar a GitHub Pages.
