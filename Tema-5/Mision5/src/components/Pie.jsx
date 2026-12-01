import Enlaces from './Enlaces'

function Pie() {
  return (
    <footer className="border-t-2 border-borde bg-white dark:border-borde-oscuro dark:bg-tinta">
      {/*En móvil va todo centrado en una columna y a partir de md ponemos el texto a la izquierda y los enlaces a la derecha*/}
      <div className="mx-auto flex max-w-pagina flex-col items-center gap-6 px-4 py-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-2xl font-black text-marca-oscuro dark:text-marca">CastAnimation</p>
          <p className="mt-1 max-w-md text-gris dark:text-gris-claro">
            Producto inventado para la Misión 5 de Programación Web (U-tad). Los personajes también son inventados.
          </p>
        </div>
        <Enlaces etiqueta="Pie de página" />
      </div>
    </footer>
  )
}

export default Pie
