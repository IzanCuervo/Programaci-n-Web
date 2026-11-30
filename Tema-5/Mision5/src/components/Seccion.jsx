//Cada sección tiene su título y debajo lo que le pasemos, de esta manera todas mantienen las mismas separaciones
function Seccion({ id, titulo, children }) {
  return (
    //Con scroll-mt-20, al pulsar un enlace del menú, la sección no se queda tapada por él
    <section id={id} className="scroll-mt-20 px-4 py-8 md:py-14">
      <div className="mx-auto max-w-pagina">
        {/*w-fit ajusta la etiqueta al tamaño del título y con mx-auto la centramos*/}
        <h2 className="mx-auto mb-8 w-fit rounded-2xl border-2 border-b-4 border-marca-oscuro bg-white px-6 py-3 text-center text-2xl font-black text-balance text-marca-oscuro md:mb-12 md:text-4xl dark:bg-carbon dark:text-marca">
          {titulo}
        </h2>
        {children}
      </div>
    </section>
  )
}

export default Seccion
