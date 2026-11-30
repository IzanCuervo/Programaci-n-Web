//El dibujo de la portada, con los dos protagonistas y la tele en medio
function EscenaPortada() {
  return (
    //Dividimos el espacio en 7 columnas, 2 para cada chibi y 3 para la tele que es más grande, y con items-end los apoyamos todos abajo
    <div className="grid w-full max-w-xl grid-cols-7 items-end md:w-3/5">
      <img
        src="/chibis/rebelde.svg"
        alt="Chico chibi de pelo oscuro con una llama en la mano"
        width="260"
        height="350"
        className="col-span-2 w-full motion-safe:animate-flotar"
      />
      <img
        src="/chibis/tele.svg"
        alt="Zorrito encima de una tele naranja con un ovni al lado"
        width="360"
        height="420"
        className="col-span-3 w-full"
      />
      {/*Esta flota más despacio para que los dos chibis no suban y bajen a la vez*/}
      <img
        src="/chibis/medium.svg"
        alt="Chica chibi de pelo granate rodeada de llamas azules"
        width="240"
        height="350"
        className="col-span-2 w-full motion-safe:animate-flotar-lento"
      />
    </div>
  )
}

export default EscenaPortada
