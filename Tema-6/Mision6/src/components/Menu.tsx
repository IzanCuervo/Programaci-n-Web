import Link from "next/link";

//Lista de enlaces a los q nos podremos mover
const enlaces = [
    { href: "/", texto: "Inicio" },
    { href: "/anime", texto: "Catálogo" },
    { href: "/mi-lista", texto: "Mi lista" },
]

export default function Menu() {
    //No lleva use client ya que no utiliza ni useState ni onclcick por lo tanto forma parte del servidor
    // Hacemos un header que contenga un nav que será una lista desordenada de los enlaces a otros sitios de la web
    return (
        <header className="border-b-2 border-borde bg-white dark:border-borde-oscuro dark:bg-tinta">
        {/*Con max-w-pagina y mx-auto el menú no se estira en pantallas grandes y se queda centrado*/}
        <div className="mx-auto flex max-w-pagina flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
            <Link href="/" className="text-2xl font-black text-marca-oscuro dark:text-marca">
            CastAnimation
            </Link>
            <nav aria-label="Menú principal">
            <ul className="flex gap-4 font-bold">
                {enlaces.map((enlace) => (
                <li key={enlace.href}>
                    {/*Con Link cambiamos de página sin recargar la web entera*/}
                    <Link href={enlace.href} className="hover:text-marca-oscuro dark:hover:text-marca">
                    {enlace.texto}
                    </Link>
                </li>
                ))}
            </ul>
            </nav>
        </div>
        </header>
    );
}