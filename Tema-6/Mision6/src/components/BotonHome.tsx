import Link from "next/link";

//Los colores son lo único que cambia entre los dos botones. Van escritos enteros porque Tailwind no encuentra las clases hechas a trozos
const colores = {
  principal: "border-marca-oscuro bg-marca text-tinta hover:bg-marca-claro",
  secundario:
    "border-borde bg-white text-marca-oscuro hover:bg-gris-suave dark:border-borde-oscuro dark:bg-carbon dark:text-marca-claro dark:hover:bg-borde-oscuro",
};

//Lo que comparten los dos: el borde de abajo más gordo para que parezca una tecla y el marco al llegar con el tabulador
const comun =
  "block rounded-2xl border-2 border-b-4 px-6 py-3 text-center font-extrabold active:translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-tinta dark:focus-visible:outline-white";

//Es el Boton de la M5, pero con Link en vez de <a> para cambiar de página sin recargar la web
//keyof typeof colores significa "principal" o "secundario", así TypeScript no nos deja pasar un tipo que no existe
export default function Boton({
  href,
  tipo = "principal",
  children,
}: {
  href: string;
  tipo?: keyof typeof colores;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${comun} ${colores[tipo]}`}>
      {children}
    </Link>
  );
}