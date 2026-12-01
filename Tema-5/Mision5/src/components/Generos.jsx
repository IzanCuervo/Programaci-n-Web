const generos = ['Shonen', 'Isekai', 'Mecha', 'Terror', 'Deportes', 'Romance', 'Fantasía', 'Ciencia ficción', 'Comedia']

function Generos() {
  return (
    //overflow-hidden esconde los géneros que se salen por los lados de la franja
    <div className="overflow-hidden border-y-2 border-borde bg-white py-4 dark:border-borde-oscuro dark:bg-tinta">
      {/*Con w-max esta caja mide lo que ocupan las dos listas seguidas y con animate-cinta la vamos desplazando*/}
      <div className="motion-safe:flex motion-safe:w-max motion-safe:animate-cinta">
        {/*Con min-w-screen la lista mide como mínimo lo mismo que la pantalla, de esta manera nunca se queda corta. En caso de que el usuario tenga activado reducir movimiento, se queda quieta y centrada en varias líneas*/}
        <ul
          aria-label="Géneros de anime"
          className="flex flex-wrap justify-center gap-y-3 motion-safe:min-w-screen motion-safe:flex-nowrap motion-safe:justify-around"
        >
          {generos.map((genero) => (
            <li key={genero} className="px-5 text-lg font-extrabold">
              {genero}
            </li>
          ))}
        </ul>

        {/*Esta es la copia que va entrando por la derecha mientras la primera se va. Con aria-hidden el lector de pantalla no la lee dos veces*/}
        <ul aria-hidden="true" className="hidden min-w-screen justify-around motion-safe:flex">
          {generos.map((genero) => (
            <li key={genero} className="px-5 text-lg font-extrabold">
              {genero}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Generos
