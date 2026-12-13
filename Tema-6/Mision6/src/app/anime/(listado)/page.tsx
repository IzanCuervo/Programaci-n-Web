import TarjetaAnime from "@/components/TarjetaAnime";
import { obtenerAnimes } from "@/lib/kitsu";

// Esta carpeta va entre parentesis, ya que no saldra en la URL, se centrará en mostrar el catalogo en la pagina principal
// Es un Server Componnent asincrono, pide la lista a kitsu en el sevidor

export default async function Catalogo(){
    const animes = await obtenerAnimes();

    return (
       <section>
            <h1 className="text-4xl font-black">Catálogo</h1>
            <p className="mt-2 text-gris dark:text-gris-claro">Los animes más populares ahora mismo en Kitsu.</p>
            {/*2 columnas en el móvil, 3 en tablet y 4 en ordenador*/}
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {/*un map que pinta una tarjeta por anime, con el slug como key porque no se repite*/}
                {animes.map((anime) => (
                <li key={anime.slug}>
                    <TarjetaAnime anime={anime} />
                </li>
                ))}
            </ul>
        </section>
    );
}