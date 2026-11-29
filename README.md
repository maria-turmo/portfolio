# María Turmo Peña · Portfolio

Web estática de una sola página (HTML, CSS y JavaScript sin dependencias). No necesita instalar nada ni compilar.

```
index.html              contenido de la página
assets/css/styles.css   estilos (colores en las variables de :root)
assets/js/main.js       animaciones, menú activo y menú móvil, cambio de tema, CV y año del pie
assets/img/             foto, favicon e imagen para compartir (og-image.jpg)
assets/cv/              currículum en PDF y su fuente HTML
assets/brand/           fuentes de la imagen para compartir y banner de LinkedIn
.nojekyll               evita que GitHub Pages procese el sitio con Jekyll
```

## Editar el contenido

Todo el texto está en `index.html`, ordenado por secciones (`<section id="experiencia">`, etc.).

- Para añadir una experiencia, un estudio o un curso, copia un bloque `<li class="entry">…</li>` completo y cambia la fecha y el texto. Las entradas van de la más reciente a la más antigua.
- Las fechas van dentro de `<time datetime="AAAA-MM-DD">`. El atributo es para buscadores y el texto visible puede ser cualquiera.
- Los comentarios `<!-- TODO: … -->` marcan datos pendientes de confirmar. Por ejemplo, dónde añadir el título de Psicóloga General Sanitaria y el número de colegiada.
- Para ocultar la web de los buscadores, cambia en `<head>` `content="index, follow"` por `content="noindex, nofollow"`.

Para verla en local basta con abrir `index.html` en el navegador.

## Cambiar la foto

1. Guarda la foto como **`assets/img/maria.jpg`**, con ese nombre exacto y en minúsculas.
2. Mejor si es vertical (proporción 4:5, unos 800 × 1000 px) y pesa menos de 300 KB.
3. Si la cara queda cortada, ajusta `object-position` en `.portrait img` dentro de `styles.css`. El segundo valor es la altura: un porcentaje menor muestra más la parte de arriba.

Si el archivo no existe, la cabecera muestra las iniciales «MT» sobre fondo beige.

## Subir el CV

El currículum en PDF está en **`assets/cv/cv-maria-turmo-pena.pdf`** (sin tildes ni eñes en el nombre). Lo usan el botón «Descargar CV» de la cabecera y la tarjeta «Currículum» de Contacto. Si el archivo no existe, la web publicada oculta ambos automáticamente.

El PDF se genera desde **`assets/cv/cv.html`**, que usa los mismos colores y tipografías que la web. Para actualizarlo:

1. Edita el texto en `assets/cv/cv.html`.
2. Ábrelo en Chrome o Edge, pulsa *Imprimir* (Ctrl+P), elige *Guardar como PDF*, tamaño **A4**, márgenes **Ninguno** y activa **Gráficos de fondo**.
3. Guarda el archivo encima de `assets/cv/cv-maria-turmo-pena.pdf`.

Está pensado para ocupar una sola página: si añades mucho contenido, comprueba que no se corte por abajo.

## Imagen para compartir y banner de LinkedIn

| Archivo | Tamaño | Uso | Fuente |
|---|---|---|---|
| `assets/img/og-image.jpg` | 1200 × 627 | Vista previa al compartir la web (LinkedIn «Destacado», WhatsApp…) | `assets/brand/og-image.html` |
| `assets/brand/banner-linkedin.jpg` | 1584 × 396 | Imagen de fondo del perfil de LinkedIn | `assets/brand/banner-linkedin.html` |

Para regenerarlas tras editar la fuente, haz una captura del HTML a su tamaño exacto, por ejemplo con Chrome:

```
chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,627 --screenshot=og.png assets/brand/og-image.html
```

LinkedIn guarda en caché la vista previa de los enlaces: tras publicar un cambio, pega la URL en [Post Inspector](https://www.linkedin.com/post-inspector/) para que la vuelva a leer.

## Tema claro / oscuro

El botón del sol/luna en la navegación cambia el tema y recuerda la elección en el navegador del visitante. La primera vez se usa la preferencia del sistema. Los colores del tema oscuro están en `:root[data-theme="dark"]` dentro de `styles.css`.

## Publicar en GitHub Pages

1. Sube el repositorio a GitHub con estos archivos en la raíz.
2. En el repositorio, ve a **Settings › Pages**.
3. En *Build and deployment › Source*, elige **Deploy from a branch**.
4. Branch: **main**, carpeta **/ (root)**. Pulsa *Save*.
5. Al cabo de uno o dos minutos la web estará en `https://USUARIO.github.io/NOMBRE-DEL-REPO/`.

Todas las rutas son relativas, así que funciona tanto en la raíz de un dominio como en una subcarpeta.
