import { useState } from 'react'

//Botón que cambia la web entre modo claro y modo oscuro
function BotonModo() {
  //El estado empieza con el modo que ya ha puesto index.html. En caso de que el html tenga la clase dark, empezamos en oscuro
  const [oscuro, setOscuro] = useState(document.documentElement.classList.contains('dark'))

  function cambiarModo() {
    //Ponemos o quitamos la clase dark del html, que es la que miran todos los estilos oscuros de la web
    document.documentElement.classList.toggle('dark')
    //Guardamos el modo elegido para que siga igual al recargar la página
    localStorage.setItem('modo', oscuro ? 'claro' : 'oscuro')
    setOscuro(!oscuro)
  }

  return (
    //Con size-11 mide 44px de ancho y de alto, así es cómodo de pulsar con el dedo
    <button
      type="button"
      onClick={cambiarModo}
      aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className="size-11 cursor-pointer rounded-2xl border-2 border-b-4 border-borde bg-white text-lg hover:bg-gris-suave focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-tinta active:translate-y-0.5 dark:border-borde-oscuro dark:bg-carbon dark:hover:bg-borde-oscuro dark:focus-visible:outline-white"
    >
      {/*Sale el icono del modo al que vamos a cambiar, por eso en oscuro es el sol*/}
      {oscuro ? '☀️' : '🌙'}
    </button>
  )
}

export default BotonModo
