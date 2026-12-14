import { NextResponse } from "next/server";
import { obtenerAnime } from "@/lib/kitsu";
import { guardarEnMiLista, leerMiLista, validarSlug } from "@/lib/miLista";

//Con este archivo creamos nuestra propia API en /api/mi-lista
//Cada función exportada responde a un método HTTP: GET para leer y POST para añadir

//Como GET y POST trabajn con la lista entera, utilizará eb route.ts, pero DELETE borra un anime concreto y por eso irá en otra ruta

// Con nuestra función GET, devolveremos la lista entera de animes en JSON
export async function GET() {
    return NextResponse.json(leerMiLista());
}

// Con POST nos llega un nuevo slug y añadimos ese anime a la lista

export async function POST(request: Request){
    // Leemos el cuerpo de la petición y si no es un JSON válido nos quedamos con NULL
    const cuerpo = await request.json().catch(() => null);

     //Comprobamos que traiga un slug con sentido si no devolvemos 400 (la petición está mal hecha)
    const slug = validarSlug(cuerpo);
    if (!slug) {
        return NextResponse.json({ error: "Falta el slug del anime" }, { status: 400 });
    }

    //Si ya está en la lista, 409 (conflicto): no lo guardamos dos veces
    const yaEsta = leerMiLista().some((anime) => anime.slug === slug);
    if (yaEsta) {
        return NextResponse.json({ error: "Este anime ya está en tu lista" }, { status: 409 });
    } 

    //Pedimos el anime a Kitsu y si no existe devolvemos un 404 (no encontrado)
    const anime = await obtenerAnime(slug);
    if (!anime) {
        return NextResponse.json({ error: "Ese anime no existe en Kitsu" }, { status: 404 });
    }

    //Si todo va bien lo guardamos y respondemos 201 (creado) con el anime añadido
    guardarEnMiLista(anime);
    return NextResponse.json(anime, { status: 201 });

}