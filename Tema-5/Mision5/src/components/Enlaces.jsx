import { enlaces } from '../enlaces'

//Pinta la lista de enlaces. etiqueta es el nombre que lee el lector de pantalla para distinguir el menú del pie
function Enlaces({ etiqueta }) {
  return (
    <nav aria-label={etiqueta}>
      {/*En caso de que no quepan todos en una línea, con flex-wrap bajan a la siguiente*/}
      <ul className="flex flex-wrap justify-center gap-x-5 font-bold">
        {enlaces.map((enlace) => (
          <li key={enlace.destino}>
            {/*Con block el py-2.5 también cuenta como zona que se puede pulsar, así es más cómodo con el dedo*/}
            <a href={enlace.destino} className="block py-2.5 hover:text-marca-oscuro dark:hover:text-marca">
              {enlace.texto}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Enlaces
