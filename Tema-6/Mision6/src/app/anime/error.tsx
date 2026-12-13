"use client"; //error.tsx siempre es de cliente: tiene un botón con onClick que vuelve a intentar la carga

// En caso de que kitsu falle o tarde demasiado
// Next enseñara esta pagina en lugar de la ficha

//Utilizamos retry en vez de reset porque en caso de que los datos no hayan llegado del servidor, el usuario podra volverlos a pedir
export default function ErrorAnime({ retry }: { retry: () => void}) {
    return (
      <section className="py-16 text-center">
        <p className="text-6xl">📡</p>
        <h1 className="mt-4 text-3xl font-black">No hemos podido hablar con Kitsu</h1>
        <p className="mt-2 text-gris dark:text-gris-claro">Puede que esté caído un momento. Prueba otra vez.</p>
        {/*retry vuelve a pedir los datos al servidor y pinta otra vez la página. Si esta vez Kitsu responde, el error desaparece*/}
        <button type="button" onClick={retry} className="mt-6 cursor-pointer rounded-2xl border-2 border-b-4 border-marca-oscuro bg-marca px-5 py-3 font-black text-tinta hover:bg-marca-claro">
            Reintentar
        </button>
      </section>
    );
}