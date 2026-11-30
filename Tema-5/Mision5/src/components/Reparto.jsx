import Caja from './Caja'
import Seccion from './Seccion'

//Cast significa reparto en inglés, por eso presentamos a los personajes de la web como el reparto de una serie
const reparto = [
  { nombre: 'Ryo', papel: 'Te guarda el capítulo', imagen: '/chibis/rebelde.svg' },
  { nombre: 'Mei', papel: 'Espanta los spoilers', imagen: '/chibis/medium.svg' },
  { nombre: 'Kit', papel: 'Avisa de los estrenos', imagen: '/chibis/zorro.svg' },
  { nombre: 'Bip', papel: 'Trae anime de otros planetas', imagen: '/chibis/marciano.svg' },
]

function Reparto() {
  return (
    <Seccion id="reparto" titulo="Conoce al reparto">
      {/*Aquí usamos grid porque son tarjetas iguales en columnas: 2 en móvil y 4 a partir de lg (1024px)*/}
      <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {reparto.map((personaje) => (
          //Con group, al pasar el ratón por cualquier parte de la tarjeta podemos mover el dibujo que hay dentro
          <li key={personaje.nombre} className="group motion-safe:entrada-al-bajar">
            {/*h-full hace que las cuatro tarjetas midan lo mismo aunque un texto sea más largo*/}
            <Caja className="h-full p-4 text-center">
              {/*El alt va vacío porque el nombre del personaje ya está escrito debajo*/}
              <img
                src={personaje.imagen}
                alt=""
                width="240"
                height="350"
                loading="lazy"
                className="h-40 w-full object-contain transition duration-300 group-hover:-translate-y-2 group-hover:rotate-3 motion-reduce:transition-none md:h-52"
              />
              <h3 className="mt-3 text-xl font-black text-marca-oscuro dark:text-marca">{personaje.nombre}</h3>
              <p className="text-gris dark:text-gris-claro">{personaje.papel}</p>
            </Caja>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}

export default Reparto
