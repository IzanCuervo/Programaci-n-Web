import Boton from './Boton'

function Final() {
  return (
    <section id="final" className="scroll-mt-20 px-4 py-8 md:py-14">
      {/*Esta caja no usa Caja porque es la única naranja. En oscuro usamos el naranja oscuro con letra blanca para que no deslumbre*/}
      <div className="mx-auto flex max-w-pagina flex-col items-center gap-8 rounded-3xl border-2 border-b-8 border-marca-oscuro bg-marca p-6 text-center text-tinta motion-safe:entrada-al-bajar md:flex-row md:p-12 md:text-left dark:border-marca dark:bg-marca-oscuro dark:text-white">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-black text-balance md:text-4xl">Vale, este sí que es el último</h2>
          <p className="mt-4 text-lg font-semibold">
            Crea tu cuenta, elige tu primera serie y que sea lo que tenga que ser. Mañana ya dormirás.
          </p>
          {/*Con max-w-xs el botón no se estira de lado a lado y con mx-auto queda centrado, pero solo en móvil*/}
          <div className="mx-auto mt-8 max-w-xs md:mx-0">
            <Boton href="#portada" tipo="secundario">
              Empieza gratis
            </Boton>
          </div>
        </div>
        <img
          src="/chibis/dormidos.svg"
          alt="Los dos chibis dormidos en el sofá con el zorrito encima de la manta"
          width="430"
          height="340"
          loading="lazy"
          className="w-full max-w-sm md:w-1/2"
        />
      </div>
    </section>
  )
}

export default Final
