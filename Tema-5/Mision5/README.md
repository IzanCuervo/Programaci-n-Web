# Programación Web — Misión 5: CastAnimation

Misión: «Pixel Perfect»
Alumno: Izan Cuervo

## Descripción

**CastAnimation** es la landing page de una app inventada para ver anime. *Cast* significa «reparto», y por eso la página la presenta su propio reparto: Ryo, Mei, el zorrito Kit y el marciano Bip. Explica qué hace la app (recordar por dónde vas, esconder los spoilers, avisar de los estrenos y ver capítulos en grupo) y lleva siempre al mismo botón, «Empieza gratis».

- Está hecha con **React 19**, **Vite** y **Tailwind CSS v4** (instalado con npm, con el plugin `@tailwindcss/vite`).
- No hay `tailwind.config.js`: toda la configuración está en `src/index.css` con `@import` y `@theme`.
- Es una página de HTML y CSS: no usa `useState`, `useEffect` ni ninguna API. React sirve para partirla en componentes.
- El código se revisa con **Oxlint** y las clases se ordenan con **Prettier** y `prettier-plugin-tailwindcss`.

| Modo claro | Modo oscuro |
|---|---|
| ![Portada en modo claro](docs/portada-claro.png) | ![Portada en modo oscuro](docs/portada-oscuro.png) |

## Cómo ejecutarlo

Hace falta tener instalado **Node.js**. Desde la carpeta `Tema-5/Mision5`:

```bash
npm install
npm run dev
```

La web queda en `http://localhost:5173`.

Para revisar el código y ordenar las clases:

```bash
npm run lint
npm run format
```

## Cómo verlo

1. **Responsive:** con las DevTools en modo dispositivo, a 360, 768 y 1280 px. La portada y las características pasan de una columna a dos a partir de `md` (768 px) y el reparto de 2 a 4 columnas a partir de `lg` (1024 px).
2. **Modo oscuro:** sigue al sistema. En Windows se cambia en *Configuración > Personalización > Colores*, y en las DevTools con *Rendering > prefers-color-scheme*.
3. **Animaciones:** la entrada de la portada, los chibis, la cinta de géneros y las cajas que aparecen al bajar. Con «reducir movimiento» activado en el sistema, se quedan todas quietas.
4. **Teclado:** con el tabulador se recorren los enlaces y los botones, y siempre se ve dónde está el foco.

## Qué pide la misión y dónde está

| Criterio | Dónde |
|---|---|
| Configuración CSS-first | `src/index.css`: `@import 'tailwindcss'` y `@theme` |
| Tokens propios | Colores (`marca`, `tinta`, `carbon`, `gris`, `borde`...), letra, ancho máximo, fondos y animaciones en `@theme` |
| Mobile-first | Las clases sin prefijo son las del móvil y se añade con `md:` y `lg:`. No hay ningún `max-md:` |
| Flexbox | Una sola dirección: el menú (`justify-between`), y la portada y las características, que pasan de columna a fila (`flex-col md:flex-row`) |
| Grid | Cuando hay que repartir columnas: los chibis de la portada (`grid-cols-7`), el reparto y las opiniones |
| Modo oscuro | `dark:` en fondos, bordes y textos. El naranja cambia de tono en cada modo para que se lea bien |
| Bonus: `@keyframes` en `@theme` | `--animate-entrada`, que da la utilidad `animate-entrada` y se usa en la portada |

### Sistema de diseño

- **Color:** un solo color de marca (el naranja) en tres tonos. El normal es para fondos, el claro para el hover y el oscuro para bordes y para texto sobre blanco, porque el naranja normal sobre blanco no llega al contraste mínimo.
- **Contraste:** todos los textos pasan el mínimo de WCAG AA (4,5) en los dos modos. El más bajo es 5,4 (el naranja oscuro sobre blanco).
- **Espaciado:** siempre dentro de la escala de Tailwind, sin valores entre corchetes.
- **Componentes base:** `Caja`, `Seccion`, `Boton` y `Enlaces`, para que los estilos que se repiten estén escritos una sola vez.

### Accesibilidad

- Anillo de foco visible en los botones (`focus-visible:`).
- Zonas para pulsar de 44 px como mínimo.
- Animaciones con `motion-safe:`, y los dibujos animados por dentro también respetan «reducir movimiento».
- Textos alternativos en los dibujos (vacíos cuando el texto de al lado ya lo dice), `aria-label` en los dos menús y títulos en orden (`h1`, `h2`, `h3`).
- Un mensaje con `<noscript>` en caso de que JavaScript esté desactivado.

## Estructura de archivos

```
Tema-5/Mision5/
├── index.html                 página base, con el fondo y los colores en el body
├── vite.config.js             plugin de Tailwind para Vite
├── docs/                      capturas del README
├── public/
│   ├── fondo-claro.svg        fondo manga sobre blanco
│   ├── fondo-oscuro.svg       fondo manga sobre negro
│   └── chibis/                los dibujos animados
└── src/
    ├── main.jsx               arranca React
    ├── App.jsx                pone las secciones en orden
    ├── index.css              Tailwind, @theme, animaciones y la utilidad entrada-al-bajar
    ├── enlaces.js             enlaces que comparten el menú y el pie
    └── components/
        ├── Boton.jsx          botón principal y secundario
        ├── Caja.jsx           borde, esquinas y fondo de todas las cajas
        ├── Seccion.jsx        título y separaciones de cada sección
        ├── Enlaces.jsx        lista de enlaces
        ├── Menu.jsx
        ├── Portada.jsx
        ├── EscenaPortada.jsx  los chibis de la portada
        ├── Generos.jsx        cinta de géneros en movimiento
        ├── Caracteristicas.jsx
        ├── Reparto.jsx
        ├── Opiniones.jsx
        ├── Final.jsx
        └── Pie.jsx
```

## Créditos

- El producto, los personajes y las opiniones son **inventados**. No se usa ningún personaje, logo ni imagen de otras marcas.
- La disposición de la portada (dibujo animado a un lado y texto con dos botones al otro) está inspirada en la de **Duolingo**, los colores en los de **Crunchyroll** y el estilo de los dibujos en **Genshin Impact** y **Dandadan**.
- Letra **Nunito**, instalada con Fontsource.
- Apuntes de la asignatura: *Unidad 5, Tailwind CSS* y el material extra de breakpoints (U-tad).

## Uso de IA

He usado **Claude** (modelo Opus 5.5, en Claude Code). En esta misión la IA ha escrito la mayor parte del código.

**Lo que ha hecho la IA:**
- La creación del proyecto con Vite y Tailwind y la limpieza de la plantilla.
- Los componentes de `src/components`, `enlaces.js` y `App.jsx`, y sus comentarios, que le pedí que escribiera con mi forma de comentar en las misiones anteriores.
- Los colores, las animaciones y la utilidad `entrada-al-bajar` de `index.css`.
- Todos los dibujos: el fondo manga, los chibis animados y el favicon, en SVG.
- El borrador de este README.

**Lo que he hecho yo:**
- Elegir el producto, el nombre, el estilo y los colores, y decidir qué se quedaba y qué no.
- Montar en mi editor el primer `Menu.jsx`, el primer `App.jsx`, los primeros colores de `@theme` y el `body` de `index.html`, copiando y probando los trozos que me iba pasando la IA para entenderlos.
- Escribir el comentario del `body` de `index.html` y el del principio de `index.css`.
- Mandar borrar la primera versión entera y empezar de cero, porque no la entendía.
- Rechazar dos versiones del fondo hasta llegar a la definitiva, y los comentarios en forma de tabla, que no eran mi estilo.

**Algunos prompts reales:**
- «Son un poco feos, inspirate en el estilo de los personajes de genshin Impact» (sobre la primera versión del fondo).
- «Haz entero. Básicamente el estilo visual que quiero es como el de Duolingo, con esas animaciones todo chulas, pero los dos personajes, bueno, de los personajes protagonistas que has creado».

**Cómo se ha verificado lo generado:**
- Yo he ido mirando cada versión en mi navegador y pidiendo los cambios.
- La IA ha pasado **Oxlint** y ha compilado con `vite build` después de cada cambio.
- La IA ha medido en el navegador, a 360, 768, 900 y 1280 px y en los dos modos, que no hubiera scroll horizontal, el contraste de todos los textos, la altura de los enlaces y que no saliera ningún error en la consola.
- Al cambiar los comentarios se comparó el JavaScript compilado de antes y de después. Así se vio que un comentario puesto detrás de `{children}` añadía un espacio dentro del botón.

## Autopsia

### Decisión 1: dibujos SVG animados en vez de GIF
Mi idea era poner GIF de personajes de Dragon Ball o Inazuma Eleven moviéndose según lo que se presenta. La descarté por tres motivos: son personajes de otros y el repositorio es público, un GIF no se puede parar si el usuario tiene activado «reducir movimiento», y se ve borroso al agrandarlo. Los SVG llevan sus animaciones dentro, se ven bien a cualquier tamaño y pesan menos de 30 KB cada uno. A cambio, son archivos largos y difíciles de editar a mano, y los fondos pesan más (unos 210 KB).

### Decisión 2: el modo oscuro sigue al sistema en vez de tener un botón
La alternativa, que viene en los apuntes, es usar `@custom-variant dark` y un botón que ponga y quite la clase `dark` en el `<html>`. La descarté porque así la página no necesita nada de JavaScript y respeta lo que el usuario ya ha elegido en su ordenador. El inconveniente es que no se puede cambiar de modo desde la propia web.

### Decisión 3: componentes en vez de `@apply`
El botón lleva muchas clases y se repite en la portada y al final. Una opción era crear una clase `.boton` con `@apply` en `index.css`. Preferí un componente `Boton` con un objeto de colores según el tipo, porque las clases siguen a la vista junto al HTML y no hay que inventar nombres de clase. Las clases están escritas enteras, ya que Tailwind no genera las que se construyen a trozos, como `bg-${color}`.

### Una decisión que cambié
La primera versión del sistema de diseño tenía cuatro paletas con nombres como `yuzu` o `sakura`. La borré porque no sabía explicar qué era cada una. Ahora los colores se llaman según para qué sirven (`marca`, `borde`, `gris`), igual que el `--color-marca` de los apuntes.

### Qué mejoraría
Añadiría el botón para cambiar de modo, una versión más pequeña del fondo para el móvil y una página de registro de verdad, porque ahora «Empieza gratis» solo lleva al principio o al final de la página.
