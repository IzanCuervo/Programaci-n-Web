//Todas las cajas de la web comparten el borde, las esquinas y el fondo, así que las sacamos a un componente para no repetirlo
//En className le pasamos lo que cambia en cada una, como el relleno o si va en fila
function Caja({ children, className = '' }) {
  return (
    <div className={`rounded-3xl border-2 border-borde bg-white dark:border-borde-oscuro dark:bg-carbon ${className}`}>
      {children}
    </div>
  )
}

export default Caja
