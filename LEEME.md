# Resaca emocional · web

Implementación de la maqueta aprobada (`referencia-autonoma.html`). Cada página se comparó píxel a píxel con la maqueta en computadora, tablet y celular, y es idéntica.

La web está hecha con la misma tecnología que la de Fluyir: páginas HTML alojadas en GitHub. Se suman dos herramientas para publicar sin tocar código:

- **Eleventy** arma las páginas a partir de tus textos.
- **Pages CMS** (app.pagescms.org) es el panel donde escribís y editás. Entrás con tu cuenta de GitHub.

Cada cambio guardado en el panel se publica solo, en uno o dos minutos.

## Páginas

| Página | Dirección | Se edita en el panel, en… |
|---|---|---|
| Inicio | `/` | Inicio |
| Escribir | `/escribir/` | Escribir |
| Leer | `/leer/` | Leer (incluye la lista de libros) |
| Cuaderno abierto | `/cuaderno-abierto/` | Cuaderno abierto: página |
| Cada publicación | `/cuaderno-abierto/nombre-del-texto/` | Cuaderno abierto (blog) |
| Sobre mí | `/sobre-mi/` | Sobre mí |

El menú, el pie y la dirección de la web están en **Menú, pie y datos generales**.

## Convenciones de los textos

- `*palabras*` quedan en *cursiva*, como en los títulos de la maqueta ("nos deja *vivir.*").
- En los títulos, cada salto de línea se respeta.
- En los textos largos, una línea en blanco separa párrafos.

## Publicar un texto nuevo en el Cuaderno abierto

1. En el panel: **Cuaderno abierto (blog) → Agregar**.
2. Completá título, fecha, resumen (se ve en la lista) y el texto.
3. Arranca como **borrador**. Cuando quieras publicarlo, desmarcá la casilla y guardá.

La lista del Cuaderno abierto se ordena sola, de la publicación más nueva a la más vieja. Cada texto usa la misma plantilla de artículo.

## Enlaces de Fluyir

Las direcciones viejas llevan a las nuevas:

| Fluyir | Resaca emocional |
|---|---|
| escritura.html | /escribir/ |
| lectura.html | /leer/ |
| blog.html | /cuaderno-abierto/ |
| sobre-mi.html | /sobre-mi/ |
| post-permanecer.html | /cuaderno-abierto/cambiar-y-permanecer/ |
| post-identidad.html | /cuaderno-abierto/recordar-quien-sos/ |
| post.html | /cuaderno-abierto/todo-va-a-fluyir/ |
| informes.html | / (inicio; pendiente de decidir si va a Numereame) |

La lista está en `src/_data/redirecciones.json`.

## Buscadores

Cada página tiene su propio título, su descripción y los datos que se usan al compartir el enlace. Los artículos además llevan los datos de publicación que lee Google. Cuando tengas el dominio, cargalo en **Dirección de la web**: con eso se activan el mapa del sitio (`sitemap.xml`) y las direcciones definitivas.

## Imágenes

Las fotos son las de la maqueta, sin recomprimir, porque recomprimirlas les quitaba calidad para ahorrar apenas un 10 %. La portada se carga primero y las imágenes de más abajo, a medida que se baja por la página.

## Puesta en marcha (cuando la apruebes)

1. Subir esta carpeta a GitHub (repositorio nuevo, o el de Fluyir si se reemplaza).
2. **Settings → Pages → Source: GitHub Actions.**
3. Entrar a app.pagescms.org con GitHub y elegir el repositorio.
4. Dominio: **Settings → Pages → Custom domain**, y cargarlo también en "Dirección de la web".

## Para quien toque el código

```
npm install
npm start      # vista previa en http://localhost:8080 (muestra también los borradores)
npm run build  # genera la web en _site/
```

`src/assets/estilos.css` es el CSS de la maqueta, copiado sin cambios.
