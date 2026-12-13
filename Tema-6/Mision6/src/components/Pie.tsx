//El pie tampoco tiene nada interactivo, así que también se queda en el servidor
export default function Pie() {
  return (
    <footer className="border-t-2 border-borde bg-white dark:border-borde-oscuro dark:bg-tinta">
      <div className="mx-auto max-w-pagina px-4 py-8 text-center text-gris dark:text-gris-claro">
        <p className="text-xl font-black text-marca-oscuro dark:text-marca">CastAnimation</p>
        {/*Los datos de los animes no son nuestros, así que decimos de dónde salen*/}
        <p className="mt-1">
          Datos de anime de{" "}
          <a href="https://kitsu.app" className="underline hover:text-marca-oscuro dark:hover:text-marca">
            Kitsu
          </a>
          . Misión 6 de Programación Web (U-tad).
        </p>
      </div>
    </footer>
  );
}