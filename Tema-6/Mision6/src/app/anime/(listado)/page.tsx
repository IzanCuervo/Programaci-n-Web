import Link from "next/link";
import TarjetaAnime from "@/components/TarjetaAnime";
import { obtenerAnimes } from "@/lib/kitsu";

// Esta carpeta va entre parentesis, ya que no saldra en la URL, se centrará en mostrar el catalogo en la pagina principal
// Es un Server Componnent asincrono, pide la lista a kitsu en el sevidor

// searchParams trae lo que va después del ? en la URL
// En /anime?q=frieren, q vale "frieren"
export default async function Catalogo({ searchParams }: { searchParams: Promise<{ q?: string }> }){
    
    //Igual que params, es una promesa y hay que esperarla
    const { q } = await searchParams;
    //trim quita los espacios de los lados. Si no hay q, busqueda se queda en undefined y pedimos los populares
    const busqueda = q?.trim();
    
    //Si hay búsqueda, Kitsu nos da los que se parecen; si no, los populares
    const animes = await obtenerAnimes(busqueda);

    return (
       <section>
            {/*El título y el texto cambian según estemos buscando o no*/}
            <h1 className="text-4xl font-black">{busqueda ? `Resultados para «${busqueda}»` : "Catálogo"}</h1>
            <p className="mt-2 text-gris dark:text-gris-claro">
                {busqueda ? `${animes.length} animes encontrados en Kitsu.` : "Los animes más populares ahora mismo en Kitsu."}
            </p>

            {/*Si la búsqueda no encuentra nada, avisamos en vez de dejar la página vacía*/}
            {animes.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-6xl">🫙</p>
                    <p className="mt-4 text-2xl font-black">No hay ningún anime con ese nombre</p>
                    <Link href="/anime" className="mt-4 inline-block font-bold text-marca-oscuro hover:underline dark:text-marca">
                        Ver los más populares
                    </Link>
                </div>
            ) : (
                //2 columnas en el móvil, 3 en tablet y 4 en ordenador
                <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                    {/*un map que pinta una tarjeta por anime, con el slug como key porque no se repite*/}
                    {animes.map((anime) => (
                    <li key={anime.slug}>
                        <TarjetaAnime anime={anime} />
                    </li>
                    ))}
                </ul>
            )}
        </section>
    );
}