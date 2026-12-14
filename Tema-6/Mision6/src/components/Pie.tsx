import { Mochiy_Pop_One } from "next/font/google";

//Letra redondeada y gordita, con aire de manga, solo para el nombre del pie. Como Nunito, Next la descarga al compilar y la sirve desde nuestra web
const letraTitulo = Mochiy_Pop_One({ weight: "400", subsets: ["latin"] });

//El pie tampoco tiene nada interactivo, así que también se queda en el servidor
//Los enlaces ya están en el menú, así que aquí solo va el nombre y de dónde salen los datos
export default function Pie() {
  return (
    //Fondo naranja oscuro con letra blanca: el blanco sobre #b84500 tiene contraste 5,4, así que se lee bien
    <footer className="border-t-4 border-marca bg-marca-oscuro text-white">
      <div className="mx-auto max-w-pagina px-4 py-8 text-center">
        <p className={`${letraTitulo.className} text-3xl`}>CastAnimation</p>
        {/*Los datos de los animes no son nuestros, así que decimos de dónde salen*/}
        <p className="mt-2 font-semibold">
          Datos de anime de{" "}
          <a href="https://kitsu.app" className="font-extrabold underline hover:no-underline">
            Kitsu
          </a>
          . Misión 6 de Programación Web (U-tad).
        </p>
      </div>
    </footer>
  );
}
