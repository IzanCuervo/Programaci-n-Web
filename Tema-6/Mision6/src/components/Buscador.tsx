import Form from "next/form";

// El Buscador del catálogo no lleva 'use client' ya que Form de Next es un formulario normal 
// Que una vez se envia nos lleva a /anime?q=lo-que-hayas-escrito sin recargar la página entera
// Aunque es cierto que hay un botón el onclick no es programado por mi por lo que lo ejecuta el navegador realmente

export default function Buscador() {
  return (
    <Form action="/anime" className="flex gap-2">
      {/*La etiqueta no se ve (sr-only), pero la leen los lectores de pantalla*/}
      <label htmlFor="buscar" className="sr-only">
        Buscar anime
      </label>
      {/*name="q" es el nombre con el que viaja en la URL: /anime?q=frieren*/}
      {/*El placeholder es el texto gris de ejemplo que desaparece al escribir */}
      <input id="buscar" name="q" type="search" required placeholder="Busca entre más de 20.000 animes: frieren, naruto…" className="min-w-0 flex-1 rounded-2xl border-2 border-borde bg-white px-4 py-2 dark:border-borde-oscuro dark:bg-tinta"/>
      <button type="submit" className="cursor-pointer rounded-2xl border-2 border-b-4 border-marca-oscuro bg-marca px-4 py-2 font-black text-tinta hover:bg-marca-claro">
        Buscar
      </button>
    </Form>
  );
}
