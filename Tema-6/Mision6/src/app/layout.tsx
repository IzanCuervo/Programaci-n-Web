import type { Metadata } from "next";
import "./globals.css";

//Con metadata ponemos el título de la pestaña y la descripción que leen los buscadores
export const metadata: Metadata = {
  title: "CastAnimation",
  description: "Descubre anime y guarda en tu lista lo que quieres ver",
};

//Este es el layout raíz: envuelve todas las páginas de la app y es el único que lleva <html> y <body>
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
