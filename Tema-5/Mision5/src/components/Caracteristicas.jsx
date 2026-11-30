import Caja from './Caja'
import Seccion from './Seccion'

//Guardamos los textos en un array para no repetir la misma caja cuatro veces
const caracteristicas = [
  {
    titulo: 'Sigue por donde lo dejaste',
    texto:
      'Da igual que empieces en la tele y acabes en el móvil: cada capítulo se queda en el segundo exacto en el que lo paraste.',
    imagen: '/chibis/continuar.svg',
    alt: 'El chico chibi en el sofá con palomitas y la barra de un capítulo avanzando',
  },
  {
    titulo: 'Cero spoilers',
    texto:
      'Los comentarios de los capítulos que aún no has visto se quedan sellados. Cuando llegues a ese capítulo, se abren solos.',
    imagen: '/chibis/spoilers.svg',
    alt: 'La chica chibi sellando un mensaje con un talismán',
  },
  {
    titulo: 'No te pierdas un estreno',
    texto: 'Marca tus series y te avisamos en cuanto salga el capítulo nuevo, con la hora de aquí y no la de Japón.',
    imagen: '/chibis/estrenos.svg',
    alt: 'El zorrito junto a un calendario y un ovni con una campana',
  },
  {
    titulo: 'Mejor en compañía',
    texto: 'Abre una sala, pasa el enlace y ved el mismo capítulo a la vez, aunque cada uno esté en su casa.',
    imagen: '/chibis/juntos.svg',
    alt: 'El chico y la chica chibi chocando los cinco',
  },
]

function Caracteristicas() {
  return (
    <Seccion id="caracteristicas" titulo="Hecha para maratonear">
      <div className="grid gap-6 md:gap-8">
        {/*Con even las cajas pares (la segunda y la cuarta) ponen el dibujo al otro lado, pero solo a partir de md*/}
        {caracteristicas.map((caracteristica) => (
          <Caja
            key={caracteristica.titulo}
            className="flex flex-col items-center gap-6 p-6 motion-safe:entrada-al-bajar md:flex-row md:gap-12 md:p-10 md:even:flex-row-reverse"
          >
            <img
              src={caracteristica.imagen}
              alt={caracteristica.alt}
              width="430"
              height="350"
              loading="lazy"
              className="w-full max-w-sm md:w-1/2"
            />
            <div className="text-center md:w-1/2 md:text-left">
              <h3 className="text-2xl font-black text-balance text-marca-oscuro md:text-3xl dark:text-marca">
                {caracteristica.titulo}
              </h3>
              <p className="mt-3 text-lg text-gris dark:text-gris-claro">{caracteristica.texto}</p>
            </div>
          </Caja>
        ))}
      </div>
    </Seccion>
  )
}

export default Caracteristicas
