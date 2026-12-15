import Image from "next/image";
import Boton from "@/components/BotonHome";

//Este not-found está en la raíz de app, así que sale con cualquier dirección que no exista (por ejemplo /loquesea)
//La 404 de las fichas sigue siendo la de anime/[slug], que es más concreta y Next usa siempre la más cercana
export default function PaginaNoEncontrada() {
  return (
    <section className="flex flex-col items-center gap-4 py-8 text-center">
      {/*El zorro perdido con la lupa es un chibi propio, hecho para esta pantalla. Es decoración, por eso alt vacío*/}
      <Image src="/chibis/perdido.svg" alt="" width={320} height={340} className="w-64" />
      {/*El código 404 ya lo manda Next. Aquí solo lo enseñamos también a la persona*/}
      <p className="font-black text-marca-oscuro dark:text-marca">Error 404</p>
      <h1 className="text-3xl font-black text-balance">Nuestro zorro ha buscado por todas partes</h1>
      <p className="max-w-md text-gris dark:text-gris-claro">
        Pero esta página no existe. Puede que la dirección esté mal escrita o que la hayamos cambiado de sitio.
      </p>
      {/*Los dos botones de la portada: volver al inicio o ir directamente al catálogo*/}
      <div className="mt-4 grid w-full max-w-xs gap-3">
        <Boton href="/">Volver al inicio</Boton>
        <Boton href="/anime" tipo="secundario">
          Ir al catálogo
        </Boton>
      </div>
    </section>
  );
}   