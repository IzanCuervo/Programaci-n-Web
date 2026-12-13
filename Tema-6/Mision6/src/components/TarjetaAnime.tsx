import Image from "next/image";
import Link from "next/link";
import type { Anime } from "@/lib/kitsu";

// La tarjeta entera es un enlace a su ficha, que será esta misma ficha la que nos dará los datos individuales de ese anime
//Es un Server Component: solo pinta datos y un enlace, no tiene estado ni onClick
export default function TarjetaAnime({ anime }: { anime: Anime }) {
  return (
    <Link href={`/anime/${anime.slug}`} className="group block h-full overflow-hidden rounded-2xl border-2 border-borde bg-white hover:border-marca dark:border-borde-oscuro dark:bg-carbon">
      {/*Con aspect-[390/554] todas las tarjetas tienen la misma forma de póster, y object-cover recorta lo que sobre*/}
      <Image src={anime.poster} alt={`Póster de ${anime.titulo}`} width={390} height={554} className="aspect-[390/554] w-full object-cover"/>
      <div className="p-3">
        {/*line-clamp-2 corta los títulos largos a dos líneas*/}
        <h2 className="line-clamp-2 font-black group-hover:text-marca-oscuro dark:group-hover:text-marca">
          {anime.titulo}
        </h2>
        {anime.nota !== null && <p className="mt-1 text-sm font-bold text-gris dark:text-gris-claro">⭐ {anime.nota}</p>}
      </div>
    </Link>
  );
}