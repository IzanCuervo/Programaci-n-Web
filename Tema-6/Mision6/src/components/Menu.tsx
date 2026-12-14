import Image from "next/image";
import Link from "next/link";
import { enlaces } from "@/lib/enlaces";
import BotonModo from "@/components/BotonModo";

export default function Menu() {
  //No lleva use client ya que no utiliza ni useState ni onclcick por lo tanto forma parte del servidor
  // Hacemos un header que contenga un nav que será una lista desordenada de los enlaces a otros sitios de la web
  return (
    //Con sticky y top-0 el menú se queda arriba al bajar, pero solo a partir de md (en móvil ocuparía demasiado). El z-10 hace que quede por encima de lo demás
    //Con bg-white/90 y backdrop-blur el fondo es casi blanco y lo que pasa por debajo se ve borroso
    <header className="z-10 border-b-2 border-borde bg-white/90 backdrop-blur md:sticky md:top-0 dark:border-borde-oscuro dark:bg-tinta/90">
      {/*Con max-w-pagina y mx-auto el menú no se estira en pantallas grandes y se queda centrado*/}
      <div className="mx-auto flex max-w-pagina flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2">
        {/*El zorro de la M5 hace de logo al lado del nombre*/}
        <Link href="/" className="flex items-center gap-2 text-2xl font-black text-marca-oscuro dark:text-marca">
          <Image src="/chibis/zorro.svg" alt="" width={280} height={350} className="h-11 w-auto" />
          CastAnimation
        </Link>
        {/*En móvil los enlaces van los últimos y ocupan la línea de abajo entera, de esta manera el botón de modo queda al lado del nombre*/}
        {/*A partir de md vuelven a su sitio y ml-auto los empuja a la derecha, como en el menú de la M5*/}
        <nav aria-label="Menú principal" className="order-last w-full md:order-none md:ml-auto md:w-auto">
          <ul className="flex gap-1 font-bold">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                {/*Con Link cambiamos de página sin recargar la web entera*/}
                {/*Con block y el relleno, toda la pastilla se puede pulsar y al pasar el ratón se pinta de gris*/}
                <Link
                  href={enlace.href}
                  className="block rounded-xl px-3 py-2 hover:bg-gris-suave hover:text-marca-oscuro dark:hover:bg-carbon dark:hover:text-marca"
                >
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/*El menú sigue siendo de servidor: solo el botón de modo es de cliente*/}
        <BotonModo />
      </div>
    </header>
  );
}
