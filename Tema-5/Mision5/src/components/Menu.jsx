import BotonModo from './BotonModo'
import Enlaces from './Enlaces'

function Menu() {
  return (
    //Con sticky y top-0 el menú se queda arriba al bajar, pero solo a partir de md (768px). El z-10 hace que quede por encima de lo demás
    <header className="z-10 border-b-2 border-borde bg-white md:sticky md:top-0 dark:border-borde-oscuro dark:bg-tinta">
      {/*En móvil, con justify-between separamos el nombre y el botón a cada extremo y con flex-wrap los enlaces bajan a otra línea*/}
      {/*max-w-pagina y mx-auto hacen que en pantallas grandes el menú no se estire entero y se quede centrado*/}
      <div className="mx-auto flex max-w-pagina flex-wrap items-center justify-between gap-x-6 px-4 py-3">
        {/*En claro usamos el naranja oscuro porque el normal no se lee bien sobre blanco*/}
        <a href="#portada" className="py-1.5 text-2xl font-black text-marca-oscuro dark:text-marca">
          CastAnimation
        </a>
        {/*En móvil los enlaces van los últimos y ocupan la línea de abajo entera, de esta manera el botón queda al lado del nombre. A partir de md vuelven a su sitio y ml-auto los empuja a la derecha*/}
        <div className="order-last w-full md:order-none md:ml-auto md:w-auto">
          <Enlaces etiqueta="Menú principal" />
        </div>
        <BotonModo />
      </div>
    </header>
  )
}

export default Menu
