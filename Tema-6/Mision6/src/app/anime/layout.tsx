import Buscador from "@/components/Buscador";

// Este Layout, es un layout anidado, es deci envuelve todo lo que hay dentro de /anime (catalogo y las fichas)
// Irá dentro del layout raíz por lo que quedaria -> menú → buscador → página → pie

//Igual que el raíz, no se vuelve a pintar al navegar entre animes: solo cambia children
export default function LayoutAnime({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="mb-8 rounded-2xl border-2 border-borde bg-gris-suave p-4 dark:border-borde-oscuro dark:bg-carbon">
        <Buscador />
      </div>
      {children}
    </>
  );
}