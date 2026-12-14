"use client";

//Botón que cambia la web entre modo claro y modo oscuro. Es el de la M5 adaptado a Next
//Lleva use client porque tiene onClick y toca cosas que solo existen en el navegador (document y localStorage)
export default function BotonModo() {
  function cambiarModo() {
    //Ponemos o quitamos la clase dark del html, que es la que miran todos los estilos oscuros de la web. toggle nos devuelve true si la ha puesto
    const oscuro = document.documentElement.classList.toggle("dark");
    //Guardamos el modo elegido para que siga igual al recargar la página
    localStorage.setItem("modo", oscuro ? "oscuro" : "claro");
  }

  return (
    //Con size-11 mide 44px de ancho y de alto, así es cómodo de pulsar con el dedo
    <button
      type="button"
      onClick={cambiarModo}
      aria-label="Cambiar entre modo claro y oscuro"
      className="size-11 shrink-0 cursor-pointer rounded-2xl border-2 border-b-4 border-borde bg-white text-lg hover:bg-gris-suave focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-tinta active:translate-y-0.5 dark:border-borde-oscuro dark:bg-carbon dark:hover:bg-borde-oscuro dark:focus-visible:outline-white"
    >
      {/*En la M5 el icono salía de un useState, pero aquí el servidor no sabe qué modo ha elegido el usuario y pintaría el que no es*/}
      {/*Por eso pintamos los dos y el CSS enseña uno u otro según la clase dark: la luna en claro y el sol en oscuro*/}
      <span className="dark:hidden">🌙</span>
      <span className="hidden dark:inline">☀️</span>
    </button>
  );
}
