//Esta es la página de la ruta "/", la portada de la app
// El <main> ya lo pone el layout, por eso aquí empezamos con una sección

import Image from "next/image";
import Link from "next/link";
import Boton from "@/components/BotonHome";
import Generos from "@/components/Generos";
import TarjetaAnime from "@/components/TarjetaAnime";
import { obtenerAnimes } from "@/lib/kitsu";

//Guardamos los pasos en un array para no repetir la misma tarjeta tres veces
//Cada chibi tiene su alto porque los dibujos no miden todos lo mismo
const pasos = [
  {
    titulo: "Busca cualquier anime",
    texto: "Escribe el nombre en el buscador y te enseñamos lo que hay entre más de 20.000 series y películas.",
    imagen: "/chibis/estrenos.svg",
    alto: 340,
  },
  {
    titulo: "Mira su ficha",
    texto: "Nota, estado, episodios, año y sinopsis, todo en una página antes de darle al play.",
    imagen: "/chibis/continuar.svg",
    alto: 350,
  },
  {
    titulo: "Guárdalo en tu lista",
    texto: "Pulsa «Añadir a mi lista» y lo tendrás a mano para cuando te pongas a maratonear.",
    imagen: "/chibis/juntos.svg",
    alto: 360,
  },
];

//Es la portada de la M5 adaptada a Next: los botones ya llevan a las páginas reales de la app
//Es un Server Component asíncrono: pide los populares a Kitsu en el servidor, y no tiene estado ni onClick
export default async function Inicio() {
  //Nos quedamos con los 6 más populares. Si Kitsu falla, en vez de romper la portada nos quedamos sin esta parte
  const populares = await obtenerAnimes()
    .then((lista) => lista.slice(0, 6))
    .catch(() => []);

  return (
    //El <main> ya lo pone el layout, así que aquí solo separamos las partes entre sí
    <div className="flex flex-col gap-12 md:gap-16">
      {/*Portada: en móvil los chibis van encima del texto y a partir de md se ponen uno al lado del otro*/}
      {/*La animación de entrada solo se ejecuta si el usuario no tiene activado reducir movimiento, de eso se encarga motion-safe*/}
      <section className="flex flex-col items-center gap-8 rounded-3xl border-2 border-b-8 border-borde bg-white p-6 motion-safe:animate-entrada md:flex-row md:p-10 dark:border-borde-oscuro dark:bg-carbon">
        {/*Dividimos el espacio en 7 columnas, 2 para cada chibi y 3 para la tele, y con items-end los apoyamos abajo*/}
        {/*Los chibis son decoración, por eso llevan alt vacío; con preload se cargan antes porque es lo primero que se ve*/}
        <div className="grid w-full max-w-xl grid-cols-7 items-end md:w-3/5">
          <Image src="/chibis/rebelde.svg" alt="" width={260} height={350} preload className="col-span-2 w-full motion-safe:animate-flotar" />
          <Image src="/chibis/tele.svg" alt="" width={360} height={420} preload className="col-span-3 w-full" />
          <Image src="/chibis/medium.svg" alt="" width={240} height={350} preload className="col-span-2 w-full motion-safe:animate-flotar-lento" />
        </div>

        <div className="w-full max-w-md text-center md:w-2/5">
          {/*Etiqueta en forma de pastilla con el dato que más llama la atención*/}
          <p className="mx-auto w-fit rounded-full border-2 border-marca-oscuro bg-marca-claro/25 px-3 py-1 text-sm font-extrabold text-marca-oscuro dark:border-marca dark:text-marca">
            +20.000 animes · datos de Kitsu
          </p>
          {/*Con text-balance las líneas del título quedan parecidas de largo, y la última parte va en naranja*/}
          <h1 className="mt-4 text-4xl font-black text-balance lg:text-5xl">
            Un capítulo más y <span className="text-marca-oscuro dark:text-marca">a dormir</span>
          </h1>
          <p className="mt-4 text-lg text-gris dark:text-gris-claro">
            Busca entre más de 20.000 animes, mira su ficha y guarda en tu lista los que quieres ver.
          </p>
          {/*Con grid ponemos un botón debajo del otro con la misma separación*/}
          <div className="mt-8 grid gap-3">
            <Boton href="/anime">Explorar el catálogo</Boton>
            <Boton href="/mi-lista" tipo="secundario">
              Ver mi lista
            </Boton>
          </div>
        </div>
      </section>

      {/*La cinta de géneros de la M5, entre la portada y los populares*/}
      <Generos />

      {/*Populares ahora: los 6 primeros del catálogo con la misma tarjeta, para que la portada ya enseñe animes de verdad*/}
      {populares.length > 0 && (
        <section>
          {/*En móvil el título y el enlace van uno debajo del otro y a partir de sm en la misma línea, cada uno en un extremo*/}
          <div className="mb-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <h2 className="w-fit rounded-2xl border-2 border-b-4 border-marca-oscuro bg-white px-6 py-3 text-2xl font-black text-marca-oscuro md:text-3xl dark:bg-carbon dark:text-marca">
              Populares ahora
            </h2>
            <Link href="/anime" className="font-extrabold text-marca-oscuro hover:underline dark:text-marca">
              Ver todo el catálogo →
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {populares.map((anime) => (
              <li key={anime.slug}>
                <TarjetaAnime anime={anime} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/*Así funciona: en vez de las características inventadas de la M5, contamos lo que de verdad hace la app*/}
      <section>
        <h2 className="mx-auto mb-8 w-fit rounded-2xl border-2 border-b-4 border-marca-oscuro bg-white px-6 py-3 text-center text-2xl font-black text-marca-oscuro md:text-3xl dark:bg-carbon dark:text-marca">
          Así funciona
        </h2>
        {/*Es una lista ordenada (ol) porque son pasos; en móvil van uno debajo de otro y a partir de md en tres columnas*/}
        <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
          {pasos.map((paso, i) => (
            <li
              key={paso.titulo}
              className="relative flex flex-col items-center gap-4 rounded-3xl border-2 border-b-4 border-borde bg-white p-6 pt-8 text-center dark:border-borde-oscuro dark:bg-carbon"
            >
              {/*El número va en un círculo naranja que sobresale por arriba de la tarjeta. i empieza en 0, por eso le sumamos 1*/}
              <span className="absolute -top-5 flex size-10 items-center justify-center rounded-full border-2 border-b-4 border-marca-oscuro bg-marca text-lg font-black text-tinta">
                {i + 1}
              </span>
              <Image src={paso.imagen} alt="" width={430} height={paso.alto} className="w-full max-w-64" />
              <h3 className="text-xl font-black text-marca-oscuro dark:text-marca">{paso.titulo}</h3>
              <p className="text-gris dark:text-gris-claro">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/*Final: la caja naranja de la M5. En oscuro usamos el naranja oscuro con letra blanca para que no deslumbre*/}
      <section className="flex flex-col items-center gap-6 rounded-3xl border-2 border-b-8 border-marca-oscuro bg-marca p-6 text-center text-tinta md:flex-row md:p-10 md:text-left dark:border-marca dark:bg-marca-oscuro dark:text-white">
        <div className="md:w-2/3">
          <h2 className="text-3xl font-black text-balance md:text-4xl">Vale, este sí que es el último</h2>
          <p className="mt-3 text-lg font-semibold">Empieza por los más populares y a ver hasta qué hora aguantas.</p>
          {/*Con max-w-xs el botón no se estira de lado a lado y con mx-auto queda centrado, pero solo en móvil*/}
          <div className="mx-auto mt-6 max-w-xs md:mx-0">
            <Boton href="/anime" tipo="secundario">
              Ver los más populares
            </Boton>
          </div>
        </div>
        <Image src="/chibis/dormidos.svg" alt="" width={430} height={340} className="w-full max-w-xs md:w-1/3" />
      </section>
    </div>
  );
}
