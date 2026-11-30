const generos = ['Shonen', 'Isekai', 'Mecha', 'Terror', 'Deportes', 'Romance', 'Fantasía', 'Ciencia ficción', 'Comedia']

function Generos() {
  return (
    //overflow-hidden esconde los géneros que se salen por los lados de la franja
    <div className="overflow-hidden border-y-2 border-borde bg-white py-4 dark:border-borde-oscuro dark:bg-tinta">
      {/*w-max hace que la lista mida lo que ocupan todos los géneros seguidos, así la podemos ir desplazando con animate-cinta*/}
      {/*En caso de que el usuario tenga activado reducir movimiento, se quedan quietos y centrados en varias líneas*/}
      <ul
        aria-label="Géneros de anime"
        className="flex w-max motion-safe:animate-cinta motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3"
      >
        {generos.map((genero) => (
          <li key={genero} className="px-5 text-lg font-extrabold">
            {genero}
          </li>
        ))}
        {/*Repetimos la lista para que al llegar al final no se vea un hueco. Con aria-hidden el lector de pantalla no la lee dos veces*/}
        {generos.map((genero) => (
          <li key={`${genero}-copia`} aria-hidden="true" className="px-5 text-lg font-extrabold motion-reduce:hidden">
            {genero}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Generos
