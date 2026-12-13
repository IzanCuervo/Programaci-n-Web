import Image from "next/image";
// Mientras el servidor espera la respuesta de Kitsu, Next enseña esto en lugar del catálogo
// Está dentro de (listado) para que solo afecte al catálogo y no a las fichas (así el 404 de la ficha sigue siendo un 404 de verdad)
export default function CargandoCatalogo() {
  return (
    <section className="flex flex-col items-center py-12 text-center">
      {/*alt vacío porque el dibujo es decorativo: el texto de abajo ya dice que está cargando*/}
      <Image src="/chibis/cargando.svg" alt="" width={320} height={340} className="w-64" />
      <p className="mt-4 animate-pulse text-2xl font-black">Cargando el catálogo…</p>
      <p className="mt-1 text-gris dark:text-gris-claro">Nuestro zorro está rebobinando los animes más populares</p>
    </section>
  );
}