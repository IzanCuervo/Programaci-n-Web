import Link from "next/link";

// En caso de que el anime no exista la ficha llamará a notFound(). esto pasará si alguien escribe la url mal
export default function AnimeNoEncontrado(){
    return (
        <section className="py-16 text-center">
            <p className="text-6xl">🔍</p>
            {/*El código 404 ya lo manda Next al llamar a notFound(). Aquí solo lo enseñamos también a la persona*/}
            <p className="mt-4 font-black text-marca-oscuro dark:text-marca">Error 404</p>
            <h1 className="mt-1 text-3xl font-black">Este anime no está en nuestro reparto</h1>

            <p className="mt-2 text-gris dark:text-gris-claro">Puede que la dirección esté mal escrita.</p>
            <Link
                href="/anime"
                className="mt-6 inline-block rounded-2xl border-2 border-b-4 border-marca-oscuro bg-marca px-5 py-3 font-black text-tinta hover:bg-marca-claro"
            >
                Ir al catálogo
            </Link>
        </section>
    );

}