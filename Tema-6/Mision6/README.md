# Programación Web — Misión 6: CastAnimation

Misión: «Boss Final: Next.js»
Alumno: Izan Cuervo

## Descripción

**CastAnimation** es la app de anime que en la Misión 5 solo era una landing. Ahora funciona de verdad:

- **Catálogo** con los 20 animes más populares de [Kitsu](https://kitsu.app), una API pública con más de 20.000 animes.
- **Buscador** que busca en todo Kitsu, no solo entre los 20 populares.
- **Ficha** de cada anime con su póster, nota, estado, episodios, año y sinopsis.
- **Mi lista**: desde la ficha se añade o se quita un anime, y en la página «Mi lista» se ven todos los guardados. Funciona con una **API propia** (`/api/mi-lista`) hecha con Route Handlers.
- Portada con los animes del momento, modo claro y oscuro, y pantallas propias para cargar, para los errores y para las páginas que no existen.

Está hecha con **Next.js 16** (App Router), **React 19**, **TypeScript** y **Tailwind CSS v4**, y tiene tests con **Vitest**.

**Desplegada en Vercel:** https://programaci-n-web-xxyu.vercel.app (Mi lista allí no funciona bien; ver «Limitación conocida»).

La portada adapta la landing de mi Misión 5 (CastAnimation, hecha con React + Vite) a Next.js: los componentes pasan a ser Server Components, el botón de modo oscuro pasa a ser un Client Component y los botones llevan a las rutas reales de la app. También se reutilizan los colores de `@theme`, el fondo manga, la cinta de géneros y los chibis.

## Cómo arrancarlo

Hace falta **Node.js 20.9 o superior** (yo uso el 24). Desde la carpeta `Tema-6/Mision6`:

```bash
npm install
npm run dev
```

La web queda en `http://localhost:3000`. No hace falta ninguna clave: Kitsu es una API abierta.

Otros comandos:

```bash
npm test          # tests con Vitest
npm run lint      # ESLint
npm run build     # versión de producción
npm start         # arranca la versión de producción (después del build)
```

## Rutas

| Ruta | Qué es | Tipo |
|---|---|---|
| `/` | Portada con los 6 animes más populares | Server Component, estático y se renueva cada hora |
| `/anime` | Catálogo con los 20 más populares | Server Component, dinámico |
| `/anime?q=frieren` | Resultados del buscador | El mismo `page.tsx`, que lee `searchParams` |
| `/anime/[slug]` | Ficha de un anime (`/anime/sousou-no-frieren`) | Ruta dinámica; `notFound()` si Kitsu no lo tiene |
| `/mi-lista` | Animes guardados | Server Component con `force-dynamic` |
| cualquier otra | Página 404 con el zorro perdido | `app/not-found.tsx` |

### API propia: `/api/mi-lista`

| Método y ruta | Qué hace | Respuestas |
|---|---|---|
| `GET /api/mi-lista` | Devuelve la lista en JSON | `200` |
| `POST /api/mi-lista` con `{ "slug": "..." }` | Añade ese anime a la lista | `201` creado · `400` cuerpo mal hecho o sin slug · `404` el anime no existe en Kitsu · `409` ya estaba en la lista |
| `DELETE /api/mi-lista/[slug]` | Quita ese anime de la lista | `200` quitado · `404` no estaba en la lista |

La usa el botón «Añadir a mi lista» de la ficha: hace el `POST` o el `DELETE` con `fetch` desde el navegador. La página `/mi-lista` no pasa por la API, porque ya está en el servidor y lee la lista directamente.

## Decisiones

### Layouts y rutas
- **Layout raíz** (`app/layout.tsx`): `<html>`, `<body>`, el menú, el `<main>` y el pie. Es el único con `<main>`.
- **Layout anidado** (`app/anime/layout.tsx`): pone el buscador encima del catálogo y de las fichas. Al pasar del catálogo a una ficha, el buscador no se vuelve a pintar y conserva lo que se había escrito.
- **Grupo de rutas** `(listado)`: los paréntesis no salen en la URL. Sirve para que el `loading.tsx` (el zorro rebobinando) afecte solo al catálogo y no a las fichas. Si lo pusiera en `anime/`, la ficha empezaría a enviarse antes de saber si el anime existe, y una ficha que no existe respondería 200 en vez de 404.

### Servidor y cliente
Todo es **Server Component** salvo tres archivos, que llevan `'use client'` porque necesitan ejecutar JavaScript nuestro en el navegador:

| Archivo | Por qué es de cliente |
|---|---|
| `components/BotonMiLista.tsx` | Tiene estado (`useState`: guardado, cargando, error), reacciona al clic y llama a la API con `fetch` |
| `components/BotonModo.tsx` | Reacciona al clic y usa `document` y `localStorage`, que solo existen en el navegador |
| `app/anime/error.tsx` | Next obliga a que `error.tsx` sea de cliente; su botón «Reintentar» llama a `retry()` |

La frontera está lo más abajo posible: la ficha y el menú siguen siendo de servidor y solo el botón que llevan dentro es de cliente. El buscador **no** lleva `'use client'`: es un formulario normal (`<Form action="/anime">` con un `input name="q"`) que envía el navegador, sin JavaScript nuestro.

### Datos
- Todo lo que habla con Kitsu está en `src/lib/kitsu.ts`. Las páginas solo llaman a `obtenerAnime(slug)` o a `obtenerAnimes(busqueda?)`.
- `adaptarAnime` pasa el anime de Kitsu (en inglés, con la nota sobre 100 como texto) a nuestro formato: castellano, nota sobre 10 y valores por defecto cuando falta algo.
- Las peticiones se guardan una hora (`revalidate: 3600`) y se cortan a los 8 segundos (`AbortSignal.timeout`).
- Si Kitsu falla, salta `app/anime/error.tsx`. Usa `retry` y no `reset`: desde Next 16.3 `reset` solo vuelve a pintar lo que ya había, mientras que `retry` vuelve a pedir los datos al servidor, que es lo que hace falta si Kitsu ha fallado.
- En la portada, si Kitsu falla, simplemente no sale la sección de populares y el resto se ve igual.

### Limitación conocida: Mi lista vive en memoria
La lista se guarda en un array en la memoria del servidor, como en el ejemplo de los apuntes. Va en `globalThis` y no en un `const` del módulo, porque Next carga por separado las páginas y la API, y cada una tendría su propia copia del array. Por eso:
- se vacía al reiniciar el servidor;
- es la misma para todos los que entren, porque no hay cuentas de usuario;
- **en Vercel no funciona bien.** Vercel no tiene un servidor encendido todo el rato: reparte la app en funciones separadas (una para la API, otra para la página `/mi-lista`, otra para la ficha) y cada una tiene su propia memoria. Lo comprobé en la web desplegada: el `POST` responde 201 y el `GET /api/mi-lista` devuelve el anime, pero la página `/mi-lista` sale vacía y la ficha sigue diciendo «Añadir», porque leen otro array. En local (`npm run dev` o `npm start`) es un solo servidor y funciona todo.

En una app real iría en una base de datos (por ejemplo Redis o Postgres, que se pueden conectar desde Vercel), y así todas las funciones leerían la misma lista.

## Tests

Hay 25 tests con Vitest en tres archivos (`npm test`):

- `src/lib/kitsu.test.ts`: `adaptarAnime` con un anime completo, con un anime al que le falta casi todo (valores por defecto), con notas que hay que redondear (`"84.01"` → 8.4, `"79.96"` → 8, `""` → sin nota) y con un estado que no conocemos.
- `src/lib/miLista.test.ts`: `validarSlug` con todo lo que se podría mandar mal (vacío, solo espacios, un número, sin slug, `null`), y la lista. Quitar el anime del medio no deja huecos ni toca a los demás, y quitar uno que no está devuelve `false`.
- `src/app/api/mi-lista/route.test.ts`: la API como la usa la web, comprobando el código de estado de cada caso (200, 201, 400, 404, 409) y que una petición mal hecha no guarda nada. `obtenerAnime` se sustituye con `vi.mock` por una versión falsa, para que los tests no dependan de Internet ni de Kitsu.

Para comprobar que los tests sirven, se rompió el código a propósito de cinco formas y cada vez falló al menos un test:
- aceptar slugs vacíos;
- quitar la comprobación del 409;
- no redondear la nota;
- un `splice` que borra hasta el final de la lista;
- responder 200 en vez de 201.

## Estructura de archivos

```
Tema-6/Mision6/
├── next.config.ts             permite las imágenes de media.kitsu.app
├── vitest.config.mts          atajo @/ para los tests
├── public/
│   ├── fondo-claro.svg        fondo manga (de la M5)
│   ├── fondo-oscuro.svg
│   └── chibis/                dibujos de la M5 + cargando.svg y perdido.svg, nuevos
└── src/
    ├── app/
    │   ├── layout.tsx         layout raíz: menú, main, pie, letra y script del modo
    │   ├── page.tsx           portada
    │   ├── not-found.tsx      404 general
    │   ├── globals.css        Tailwind, @theme y animaciones
    │   ├── anime/
    │   │   ├── layout.tsx     layout anidado con el buscador
    │   │   ├── error.tsx      error de Kitsu con «Reintentar»
    │   │   ├── (listado)/
    │   │   │   ├── page.tsx   catálogo y resultados del buscador
    │   │   │   └── loading.tsx
    │   │   └── [slug]/
    │   │       ├── page.tsx   ficha
    │   │       └── not-found.tsx
    │   ├── mi-lista/page.tsx
    │   └── api/mi-lista/
    │       ├── route.ts       GET y POST
    │       ├── route.test.ts
    │       └── [slug]/route.ts DELETE
    ├── components/            Menu, Pie, Buscador, TarjetaAnime, BotonHome, Generos, BotonMiLista, BotonModo
    └── lib/
        ├── kitsu.ts           todo lo que habla con Kitsu
        ├── miLista.ts         la lista en memoria y validarSlug
        ├── enlaces.ts         enlaces del menú
        └── *.test.ts
```

## Créditos

- Datos e imágenes de los animes: **[Kitsu](https://kitsu.app)** (API pública).
- Chibis y fondo manga: propios, hechos con IA en SVG para la M5 y esta misión (ver «Uso de IA»).
- Letras **Nunito** y **Mochiy Pop One**, cargadas con `next/font/google`.
- Apuntes de la asignatura: *Unidad 6, Framework Next.js* (U-tad).

## Uso de IA

He usado **Claude** (modelo Opus 5.5, en Claude Code). La IA me ha ido pasando el código por el chat paso a paso, explicándolo, y yo lo he ido pegando, probando y comentando. Al final, para el diseño, el modo oscuro y los tests, le pedí que lo metiera directamente en el proyecto.

**Lo que ha hecho la IA:**
- El código de `kitsu.ts`, de las páginas, de la API, de `miLista.ts` y de los componentes, que me pasaba por el chat.
- Las explicaciones de cada parte (`globalThis`, `params` como promesa, `retry` frente a `reset`, por qué un componente es de cliente o no) y los apartados de los apuntes donde repasarlo.
- Los dibujos nuevos, `cargando.svg` y `perdido.svg`.
- El diseño de la portada, el menú y el pie, la adaptación del modo oscuro a Next y los tests.


**Lo que he hecho yo:**
- Escribir y montar en mi editor cada archivo, y escribir con mis palabras los comentarios de `kitsu.ts`, `miLista.ts`, la API, el buscador y `error.tsx`.
- El `Buscador.tsx`.
- Los commits, uno por cada paso.
- Decidir que `obtenerAnimes` fuese una sola función con la búsqueda opcional, en vez de dos funciones.
- Pedir que la 404 de la ficha enseñase el código «Error 404».
- Pedir que las pantallas especiales tuviesen chibis propios en vez de emojis.
- Quitar el botón «Quitar» que la IA había puesto en Mi lista, porque repetía lo que ya hace el botón de la ficha.
- Decidir que el pie no repitiese los enlaces del menú.

**Algunos prompts reales:**
- «Mete todo el HTML a page.tsx del listado sin borrar los comentarios que ya hay. O sea, añade solo lo nuevo de búsqueda.»
- «En vez de hacerlo tan cutre el del loading […] estas pantallitas sí que quiero que sean un poco originales. Crea un chibi original de cargando»
- «veo el home muy soso y el pie y el menu tmbn ocupate del css»

**Cómo se ha verificado lo generado:**
- La IA probaba cada cambio primero en una copia del proyecto y después en el mío, siempre con ESLint, `tsc` y `next build`. El build indica si cada ruta es estática (○) o dinámica (ƒ).
- Los códigos de estado de la API se comprobaron con peticiones reales (`curl`), uno por uno, antes de existir los tests.
- La web se revisó en el navegador a 360, 768 y 1280 px, en modo claro y oscuro: que no hubiera scroll horizontal, que cargasen todas las imágenes y que la consola no tuviese errores.
- Yo he ido probando cada paso en mi `npm run dev` antes de hacer el commit.
- Los tests se comprobaron rompiendo el código a propósito (ver «Tests»).

**Dónde se equivocó la IA y cómo se vio:**
- **El dominio de Kitsu.** El primer código usaba `kitsu.io`, que ya no responde. Lo vi yo: la ficha se quedaba cargando hasta dar *timeout*. Se cambió a `kitsu.app`.
- **El tipo del póster.** La IA lo dejó como `string | null` y, al quitar la comprobación de la ficha, TypeScript dio error en `<Image src={anime.poster}>`. Ahora siempre es `string` y, si Kitsu no tiene póster, sale el chibi del marciano. Antes había puesto una imagen por defecto (`sin-poster.svg`) que no existía en el proyecto.
- **Código de más.** Propuso un botón para quitar animes desde Mi lista, con la misma lógica que el de la ficha. Yo lo vi innecesario y lo quitamos.
- **`/mi-lista` estática.** Sin `export const dynamic = "force-dynamic"`, el build la marcaba como estática (○): en producción habría enseñado siempre la lista vacía del momento del build. Se vio en la salida de `next build`.
- **`priority` de `next/image`** está desfasado en Next 16 (ahora es `preload`). Se vio en los tipos de Next.
- **Vitest 5 no se instalaba** con el `@types/node` 20 de la plantilla (pide 22 o superior). Lo avisó npm y se subió a la 24, que es mi versión de Node.

## Autopsia

### Decisión 1: Mi lista en la memoria del servidor con una API propia, en vez de `localStorage`
- **Qué hice:** la lista es un array en `globalThis` del servidor. El botón de la ficha la cambia llamando a mi API (`POST` y `DELETE`), y la página `/mi-lista` es un Server Component que la lee directamente.
- **Alternativa descartada:** guardarla en el `localStorage` del navegador, sin servidor. Era lo más sencillo para una lista personal y no se perdería al reiniciar, pero entonces la API propia no serviría para nada y `/mi-lista` tendría que ser un Client Component.
- **Lo que me cuesta:** se vacía al reiniciar el servidor, es la misma para todos y en Vercel no funciona (ver «Limitación conocida»).
- **¿La cambiaría?** Mantendría la API, porque es la parte buena de la decisión, pero cambiaría el array en memoria por una base de datos. Así el resto del código seguiría igual: solo cambiaría `src/lib/miLista.ts`.

### Decisión 2: quitar animes solo desde la ficha, sin botón en Mi lista
- **Qué hice:** el único botón para añadir o quitar está en la ficha. `/mi-lista` solo enseña las tarjetas, que llevan a la ficha.
- **Alternativa descartada:** un `BotonQuitar` en cada tarjeta de Mi lista, un Client Component que hacía `DELETE` y luego `router.refresh()` para volver a pintar la lista. Llegó a funcionar, pero repetía la misma lógica que `BotonMiLista` (estado de cargando, error, `fetch` y `try/catch`). Normalmente uno entra en el anime y lo quita desde ahí.
- **Lo que me cuesta:** quitar un anime necesita un clic más (entrar en la ficha).
- **¿La cambiaría?** No. `/mi-lista` queda como Server Component puro, sin JavaScript nuestro en el navegador, y no hay código repetido. Si hiciera falta el botón, primero sacaría la lógica a un hook (`usePeticion`) para no duplicarla.

### Otras decisiones
- **Modo oscuro sin `useState`.** En Next la página se pinta primero en el servidor, donde no existe `document`, así que el `useState` de la M5 sacaría el icono mal un instante. Ahora `BotonModo` pinta la luna y el sol, y el CSS enseña uno u otro según la clase `dark`, que pone antes de pintar un `<Script strategy="beforeInteractive">` en el layout raíz. A cambio hay que poner `suppressHydrationWarning` en el `<html>`.

### Qué mejoraría
- Paginación en el catálogo, porque Kitsu da como mucho 20 por petición.
- El título de la pestaña con el nombre de cada anime (`generateMetadata`).
- Pasar Mi lista a una base de datos, con usuarios, para que cada uno tenga la suya y funcione también en Vercel (ver «Limitación conocida»).
