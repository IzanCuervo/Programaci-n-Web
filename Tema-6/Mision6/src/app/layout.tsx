import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import Menu from "@/components/Menu";
import Pie from "@/components/Pie";
import "./globals.css";

// Cuando Next compila la fuente se descarga de Google y la sirve desde mi web
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

//Con metadata ponemos el título de la pestaña y la descripción que leen los buscadores
export const metadata: Metadata = {
  title: "CastAnimation",
  description: "Descubre anime y guarda en tu lista lo que quieres ver",
};

//Este es el layout raíz: envuelve todas las páginas de la app y es el único que lleva <html> y <body>
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    //Mostrará la pagina en la que nos encontremos en todo momento
    // EL Laypu es el enmarcado de todas las páginas siempre tendrá Menu-contenido-pie
    <html lang="es" className={nunito.variable}>
        {/*Con flex-col y min-h-screen, y flex-1 en el main, el pie se queda abajo aunque la página tenga poco contenido*/}
        <body className="flex min-h-screen flex-col bg-white bg-manga font-sans text-tinta dark:bg-tinta dark:bg-manga-oscuro dark:text-white">
          <Menu />
          {/*children es la página en la que estemos: "/", "/anime"... El menú y el pie no cambian al navegar*/}
          <main className="mx-auto w-full max-w-pagina flex-1 px-4 py-8">{children}</main>
          <Pie />
        </body>
      </html>
  );
}
