import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation"; // Función que enseña la página 404
import { obtenerAnime } from "@/lib/kitsu";
import { leerMiLista } from "@/lib/miLista";
import BotonMiLista from "@/components/BotonMiLista";

// La carpeta [slug] recoge cualquier palabra que vaya después de /anime/
// Por lo que esta page será común a todos los animes que recojamos de la API 

// Se trata de un Server Component asíncrono ya que pide los datos a kitsu en el servidor y manda la ficha ya hecha al navegador
// Solicitaremos a la API un anime especifico
// params nos llega de Next con el trozo de la URL que va en [slug]. Es una promesa, por eso luego hacemos await
export default async function FichaAnime({ params, }: {params: Promise<{ slug: string}>}) {
  // Es una promesa, por eso esperamos con await
  const { slug } = await params; // Sacamos de la URL qué anime nos piden
  const anime = await obtenerAnime(slug); //Se lo pedimos a Kitsu. Nos devuelve un Anime o null

   //En caso de que Kitsu no tenga ese anime, cortamos aquí y Next enseña el not-found.tsx de esta carpeta
  if (!anime) {
    notFound();
  }

  return ( 
    <article className="flex flex-col gap-8 md:flex-row">
      <Image
        src={anime.poster}
        alt={`Póster de ${anime.titulo}`}
        width={390}
        height={554}
        className="w-full max-w-60 self-center rounded-2xl border-2 border-borde md:self-start dark:border-borde-oscuro"
      />

      <div>
        <Link href="/anime" className="font-bold text-marca-oscuro hover:underline dark:text-marca">
          ← Volver al catálogo
        </Link>
        <h1 className="mt-2 text-4xl font-black">{anime.titulo}</h1>
        {/*Datos cortos en etiquetas. Los que no existen (nota o episodios en un anime en emisión) no se pintan*/}
        <ul className="mt-4 flex flex-wrap gap-2 font-bold">
          {anime.nota !== null && <li className="rounded-xl bg-marca px-3 py-1 text-tinta">⭐ {anime.nota}</li>}
          <li className="rounded-xl border-2 border-borde px-3 py-1 dark:border-borde-oscuro">{anime.estado}</li>
          {anime.episodios !== null && (
            <li className="rounded-xl border-2 border-borde px-3 py-1 dark:border-borde-oscuro">
              {anime.episodios} episodios
            </li>
          )}
          {anime.anio && (
            <li className="rounded-xl border-2 border-borde px-3 py-1 dark:border-borde-oscuro">{anime.anio}</li>
          )}
        </ul>
        {/*La ficha sigue siendo de servidor: aquí miramos si el anime ya está en la lista y se lo pasamos al botón*/}
        <BotonMiLista slug={anime.slug} enLista={leerMiLista().some((a) => a.slug === anime.slug)} />
        {/*Con whitespace-pre-line respetamos los saltos de línea que trae la sinopsis*/}
        <p className="mt-6 max-w-prose whitespace-pre-line text-gris dark:text-gris-claro">{anime.sinopsis}</p>
      </div>
    </article>
    );
}