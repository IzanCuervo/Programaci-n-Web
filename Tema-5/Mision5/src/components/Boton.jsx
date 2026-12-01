//Los colores son lo único que cambia entre los dos botones. Van escritos enteros porque Tailwind no encuentra las clases hechas a trozos
const colores = {
  principal: 'border-marca-oscuro bg-marca text-tinta hover:bg-marca-claro',
  secundario:
    'border-borde bg-white text-marca-oscuro hover:bg-gris-suave dark:border-borde-oscuro dark:bg-carbon dark:text-marca-claro dark:hover:bg-borde-oscuro',
}

//Aquí está lo que comparten los dos botones. Con border-b-4 el borde de abajo es más gordo y parece una tecla, y con active baja un poco al pulsarlo
//focus-visible pinta un marco alrededor cuando llegamos al botón con el tabulador. Es negro en claro y blanco en oscuro para que también se distinga en la caja naranja del final
const comun =
  'block rounded-2xl border-2 border-b-4 px-6 py-3 text-center font-extrabold active:translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-tinta dark:focus-visible:outline-white'

//children es el texto que escribimos entre <Boton> y </Boton>
//En caso de que no le pasemos el tipo, o que el tipo no exista, con ?? nos quedamos con los colores del principal
function Boton({ href, tipo, children }) {
  return (
    <a href={href} className={`${comun} ${colores[tipo] ?? colores.principal}`}>
      {children}
    </a>
  )
}

export default Boton
