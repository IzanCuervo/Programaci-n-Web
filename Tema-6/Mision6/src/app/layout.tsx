import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import Script from "next/script";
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
    //Con scheme avisamos al navegador del modo en el que estamos, de esta manera la barra de scroll también se pone oscura
    //suppressHydrationWarning: el script de abajo pone la clase dark antes de que React arranque, y así React no se queja de que el html no coincide con el del servidor
    <html lang="es" className={`${nunito.variable} scheme-light dark:scheme-dark`} suppressHydrationWarning>
        <head>
          {/*Si el usuario ya eligió un modo con el botón lo tenemos en localStorage, y si no, usamos el de su ordenador*/}
          {/*Va en el head y antes de pintar la web, si no en oscuro se vería un momento en blanco. Es el mismo script que el index.html de la M5*/}
          <Script id="modo" strategy="beforeInteractive">
            {`const modo = localStorage.getItem("modo");
const oscuro = modo ? modo === "oscuro" : matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.classList.toggle("dark", oscuro);`}
          </Script>
        </head>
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
