import { NextResponse } from "next/server";
import { quitarDeMiLista } from "@/lib/miLista";

// Con este route quitamos un anime concreto de la lista
// El slug viene en la URL como en la ficha

// request no la usamos, pero tiene que ir la primera porque Next pasa los parámetros por posición; si no, params no llegaría en su sitio
export async function DELETE(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  //params es una promesa, así que hay que esperarla
  const { slug } = await params;

  //quitarDeMiLista nos dice si estaba (true) o no (false)
  const quitado = quitarDeMiLista(slug);
  if (!quitado) {
    return NextResponse.json({ error: "Ese anime no está en tu lista" }, { status: 404 });
  }

  //Si estaba, ya lo hemos quitado: 200 con el slug borrado
  return NextResponse.json({ quitado: slug });
}