import Enlaces from './Enlaces'

function Menu() {
  return (
    //Con sticky y top-0 el menú se queda arriba al bajar, pero solo a partir de md (768px). El z-10 hace que quede por encima de lo demás
    <header className="z-10 border-b-2 border-borde bg-white md:sticky md:top-0 dark:border-borde-oscuro dark:bg-tinta">
      {/*Con justify-between separamos el nombre y los enlaces a cada extremo y con flex-wrap, en caso de que no quepan, los enlaces bajan a otra línea*/}
      {/*max-w-pagina y mx-auto hacen que en pantallas grandes el menú no se estire entero y se quede centrado*/}
      <div className="mx-auto flex max-w-pagina flex-wrap items-center justify-between gap-x-6 px-4 py-3">
        {/*En claro usamos el naranja oscuro porque el normal no se lee bien sobre blanco*/}
        <a href="#portada" className="py-1.5 text-2xl font-black text-marca-oscuro dark:text-marca">
          CastAnimation
        </a>
        {/*Los enlaces van en su propia caja para que justify-between los cuente como uno solo*/}
        <Enlaces etiqueta="Menú principal" />
      </div>
    </header>
  )
}

export default Menu
