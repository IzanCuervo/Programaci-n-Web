import Caja from './Caja'
import Seccion from './Seccion'

//Las opiniones son inventadas, igual que el producto
const opiniones = [
  {
    texto: 'Dije que veía uno y me iba a dormir. Son las cuatro de la mañana.',
    autor: 'Nora',
    detalle: '212 capítulos este mes',
  },
  {
    texto: 'Por fin puedo entrar en los comentarios sin que me cuenten el final.',
    autor: 'Teo',
    detalle: 'va por la temporada 2',
  },
  {
    texto: 'Vemos el estreno a la vez desde tres ciudades distintas. Y gritamos a la vez.',
    autor: 'Las del piso de Vigo',
    detalle: 'sala de los jueves',
  },
]

function Opiniones() {
  return (
    <Seccion id="opiniones" titulo="Lo dicen sin dormir">
      {/*Una opinión debajo de otra en móvil y las tres en fila a partir de md*/}
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {opiniones.map((opinion) => (
          <Caja key={opinion.autor} className="p-6 motion-safe:entrada-al-bajar">
            {/*Con flex-col y justify-between el nombre se queda siempre abajo, aunque la frase sea más corta*/}
            <figure className="flex h-full flex-col justify-between gap-6">
              <blockquote className="text-lg font-bold text-balance">«{opinion.texto}»</blockquote>
              <figcaption className="border-t-2 border-borde pt-4 dark:border-borde-oscuro">
                <span className="block font-black text-marca-oscuro dark:text-marca">{opinion.autor}</span>
                <span className="text-gris dark:text-gris-claro">{opinion.detalle}</span>
              </figcaption>
            </figure>
          </Caja>
        ))}
      </div>
    </Seccion>
  )
}

export default Opiniones
