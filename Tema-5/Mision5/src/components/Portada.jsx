import Boton from './Boton'
import Caja from './Caja'
import EscenaPortada from './EscenaPortada'

function Portada() {
  return (
    //Dejamos aire alrededor de la caja para que se vea el fondo manga
    <section id="portada" className="scroll-mt-20 px-4 py-6 md:py-12">
      {/*En móvil (flex-col) los chibis van encima del texto y a partir de md (768px) se ponen uno al lado del otro con flex-row*/}
      {/*La animación de entrada solo se ejecuta si el usuario no tiene activado reducir movimiento, de eso se encarga motion-safe*/}
      <Caja className="mx-auto flex max-w-pagina flex-col items-center gap-8 p-6 motion-safe:animate-entrada md:flex-row md:p-10">
        <EscenaPortada />

        <div className="w-full max-w-md text-center md:w-2/5">
          {/*Con text-balance las líneas del título quedan parecidas de largo*/}
          <h1 className="text-3xl font-black text-balance lg:text-4xl">Un capítulo más y a dormir</h1>

          <p className="mt-4 text-lg text-gris dark:text-gris-claro">
            CastAnimation es la app para ver anime: recuerda por dónde vas, te avisa de cada estreno y esconde los
            spoilers.
          </p>

          {/*Aquí grid nos sirve para poner un botón debajo del otro con la misma separación*/}
          <div className="mt-8 grid gap-3">
            <Boton href="#final">Empieza gratis</Boton>
            <Boton href="#caracteristicas" tipo="secundario">
              Ver cómo funciona
            </Boton>
          </div>
        </div>
      </Caja>
    </section>
  )
}

export default Portada
