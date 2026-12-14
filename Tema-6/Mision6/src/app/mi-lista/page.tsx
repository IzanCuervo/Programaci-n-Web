import Image from "next/image";
import Link from "next/link";
import { leerMiLista } from "@/lib/miLista";
import TarjetaAnime from "@/components/TarjetaAnime";


//Sin esto, Next pintaría la página una sola vez al hacer el build (con la lista vacía) y la serviría siempre igual
//Con force-dynamic la vuelve a pintar en cada visita, así que siempre lee la lista actual
export const dynamic = "force-dynamic";

//Server Component: lee la lista directamente en el servidor, sin pasar por la API
export default function MiLista() {
  const lista = leerMiLista();

  //Si no hay nada guardado, enseñamos un aviso con un chibi y un enlace al catálogo
  if (lista.length === 0) {
    return (
      <section className="flex flex-col items-center gap-4 py-8 text-center">
        <Image src="/chibis/dormidos.svg" alt="" width={430} height={340} className="w-72" />
        <h1 className="text-3xl font-black">Tu lista está vacía</h1>
        <p className="text-gris dark:text-gris-claro">Entra en la ficha de un anime y pulsa «Añadir a mi lista».</p>
        <Link
          href="/anime"
          className="rounded-2xl border-2 border-b-4 border-marca-oscuro bg-marca px-4 py-2 font-black text-tinta hover:bg-marca-claro"
        >
          Ir al catálogo
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-black">Mi lista</h1>
      <p className="mt-1 text-gris dark:text-gris-claro">
        {lista.length === 1 ? "1 anime guardado" : `${lista.length} animes guardados`}
      </p>
         {/*Reutilizamos la misma tarjeta del catálogo; para quitar un anime se entra en su ficha*/}
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {lista.map((anime) => (
          <li key={anime.slug}>
            <TarjetaAnime anime={anime} />
          </li>
        ))}
      </ul>
    </section>
  );
}