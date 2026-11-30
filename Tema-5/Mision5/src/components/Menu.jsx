function Menu() {
  return (
    /*
      flex            -> display: flex;                    pone los hijos en la misma línea
      justify-between -> justify-content: space-between;   los separa, uno a cada extremo
      p-4             -> padding: 1rem;                    16px de aire por los cuatro lados
    */
   
    <header className="flex justify-between p-4">
      <p>CastAnimation</p>
      <a href="#portada">Empezar</a>
    </header>
  )
}

export default Menu