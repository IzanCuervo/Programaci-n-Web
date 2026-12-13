// En este archivo irá toda ls conversación con la API
// De esta manera, las paginas solo tendran que llamar a una funcion

const KITSU_URL = "https://kitsu.app/api/edge";

// Así nos llega un anime desde Kitsu 
// Solo escribimos los campos que usamos, y con ? los que pueden faltar así la página no se rompe

type AnimeKitsu = {
  attributes: {
    slug: string;
    canonicalTitle: string;
    synopsis?: string | null;
    averageRating?: string | null;
    episodeCount?: number | null;
    status?: string | null;
    startDate?: string | null;
    posterImage?: { medium?: string } | null; //Solo utilizaremos el tamaño medio de los poster y es string porq se manda el enlace de la imagen
  };
};

//Así es un anime dentro de nuestra app: con nombres en castellano y sin la estructura de Kitsu
export type Anime = {
  slug: string;
  titulo: string;
  sinopsis: string;
  nota: number | null;
  episodios: number | null;
  estado: string;
  anio: string | null;
  poster: string;
};

//Kitsu da el estado en inglés, con este objeto lo traducimos
const ESTADOS: Record<string, string> = {
  finished: "Finalizado",
  current: "En emisión",
  upcoming: "Próximamente",
  unreleased: "Sin estrenar",
  tba: "Por anunciar",
};

//Convierte un anime de Kitsu en un anime de nuestra app
// Con ?? ponemos un valor por defecto cuando falta un dato
export function adaptarAnime(dato: AnimeKitsu): Anime {
  const a = dato.attributes;
  return {
    slug: a.slug,
    titulo: a.canonicalTitle,
    sinopsis: a.synopsis ?? "Este anime todavía no tiene sinopsis.",
    //Kitsu da la nota sobre 100 y como texto ("84.01"). La pasamos a número sobre 10 con un decimal (8.4)
    nota: a.averageRating ? Math.round(Number(a.averageRating)) / 10 : null,
    episodios: a.episodeCount ?? null,
    estado: ESTADOS[a.status ?? ""] ?? "Desconocido",
    //De "1999-10-20" nos quedamos solo con el año
    anio: a.startDate?.slice(0, 4) ?? null, //Me quedo con los 4 primeros numeros de la fecha q son el año
    // En caso de que Kitsu no tenga póster, ponemos el de nuestro marciano para que la ficha nunca quede vacía
    poster: a.posterImage?.medium ?? "/chibis/marciano.svg",
  };
}

//Hace la petición a Kitsu y devuelve la lista de animes tal cual llega
//Es la parte común de obtenerAnime y obtenerAnimes, así el fetch solo está escrito una vez
//No lleva export: solo se usa dentro de este archivo
async function pedirAKitsu(consulta: string): Promise<AnimeKitsu[]> {
  const respuesta = await fetch(`${KITSU_URL}/anime?${consulta}`, {
    //Guardamos la respuesta una hora, así no preguntamos a Kitsu cada vez que alguien abre la ficha
    next: { revalidate: 3600 },
    //Si Kitsu tarda más de 8 segundos, cortamos la petición y salta el error
    signal: AbortSignal.timeout(8000),
  });

  //En caso de que Kitsu responda con un error (500, 429...), lanzamos un error para que lo recoja error.tsx
  if (!respuesta.ok) {
    throw new Error(`Kitsu ha respondido con el estado ${respuesta.status}`);
  }
  // AnimeKitsu[] es la lista de animes
  // data es el campo de AnimeKitsu que nos interesa, con él obtendremos los datos y los parsearemos a json
  const json: { data?: AnimeKitsu[] } = await respuesta.json();
  // Kitsu siempre devuelve una lista
  //Si data no viniera, devolvemos una lista vacía para que nada se rompa
  return json.data ?? [];
}

//Pide a Kitsu el anime que tiene ese slug
// Devuelve null si no existe y lanza un error si Kitsu falla
// ObtenerAnime nos servirá para ver la información de un anime concreto, mientras que ObtenerAnimes, pide todos para llenar el catálogo
export async function obtenerAnime(slug: string): Promise<Anime | null> {
  const lista = await pedirAKitsu(`filter[slug]=${encodeURIComponent(slug)}`);
  // Si el slug no existe, la lista viene vacía, por eso cojemos el primero
  // Como solo solicitamos un anime, el data solo devuelve ese, así que será ese ek que adaptaremos a la web
  const primero = lista[0];
  return primero ? adaptarAnime(primero) : null;
}

// A continuacion haremos lo mismo que obtener anime pero ahora con los 20 más populares que ofrece la API
// También permitiremos que nos permita realizar busquedas de todo el catalogo de la API
export async function obtenerAnimes(busqueda?: string): Promise<Anime[]> {
  //sort=popularityRank los ordena de más a menos popular y page[limit]=20 nos trae 20 (el máximo que deja Kitsu)
 
  //Si hay búsqueda, filter[text] busca por parecido entre todos los animes de Kitsu
  const consulta = busqueda ? `filter[text]=${encodeURIComponent(busqueda)}&page[limit]=20` : "sort=popularityRank&page[limit]=20";
 
  const lista = await pedirAKitsu(consulta)
  //Aquí sí convertimos la lista entera: map pasa cada anime de Kitsu por adaptarAnime
  return lista.map(adaptarAnime);
}