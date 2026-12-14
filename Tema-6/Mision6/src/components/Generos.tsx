const generos = ["Shonen", "Isekai", "Mecha", "Terror", "Deportes", "Romance", "Fantasía", "Ciencia ficción", "Comedia"];

//La cinta de géneros de la M5. Como aquí va dentro del ancho de la página, cada lista mide como mínimo ese ancho (min-w-pagina) en vez de la pantalla entera
export default function Generos() {
  return (
    //overflow-hidden esconde los géneros que se salen por los lados de la caja
    <div className="overflow-hidden rounded-2xl border-2 border-b-4 border-marca-oscuro bg-marca py-3 text-tinta dark:border-marca dark:bg-marca-oscuro dark:text-white">
      {/*Con w-max esta caja mide lo que ocupan las dos listas seguidas y con animate-cinta la vamos desplazando*/}
      <div className="motion-safe:flex motion-safe:w-max motion-safe:animate-cinta">
        {/*En caso de que el usuario tenga activado reducir movimiento, se queda quieta y centrada en varias líneas*/}
        <ul
          aria-label="Géneros de anime"
          className="flex flex-wrap justify-center gap-y-2 motion-safe:min-w-pagina motion-safe:flex-nowrap motion-safe:justify-around"
        >
          {generos.map((genero) => (
            <li key={genero} className="px-4 text-lg font-extrabold">
              {genero}
            </li>
          ))}
        </ul>
        {/*Esta es la copia que va entrando por la derecha mientras la primera se va. Con aria-hidden el lector de pantalla no la lee dos veces*/}
        <ul aria-hidden="true" className="hidden min-w-pagina justify-around motion-safe:flex">
          {generos.map((genero) => (
            <li key={genero} className="px-4 text-lg font-extrabold">
              {genero}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
