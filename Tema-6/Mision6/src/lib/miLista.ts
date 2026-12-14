import type { Anime } from "@/lib/kitsu";

// Mi lista se guardará en la memoria del servidor, sin necesidad de una base de datos
// En caso de que se pare el servidotr se vacia

// Utiliza globalthis y no const normal porque Next carga por separado las páginas y la API
// Es decir, lo que saliese en la API, no saldría en la página

// globalThis es un objeto que trae JavaScript de serie y como es un objeto normal le podemos añadir cosas

const almacen = globalThis as typeof globalThis & { __miLista?: Anime[] };

//  Devuelve la lista
// La primera vez todavía no existe, y ??= la crea vacía
export function leerMiLista(): Anime[] {
    return (almacen.__miLista ??= []);
}

//Añade un anime al final de la lista
export function guardarEnMiLista(anime: Anime): void {
    leerMiLista().push(anime);
}

// Quitamos el anime con ese slug
// Devuelve true si estaba y false si no, para que la API sepa responder 200 o 404
export function quitarDeMiLista(slug: string): boolean{
    // Primero nos recorremos la lista 
    const lista = leerMiLista();
    // Nos quedamos con la posicion correspondiente de la lista 
    const posicion = lista.findIndex((anime) => anime.slug === slug);

    //En caso de que no se encuentre en la lista devolvemos false
    if (posicion === -1) {
    return false;
    }
    //De lo contrario quitaremos uno desde la posicion indicada, para que luego el siguiente se mueva a la posicion vacía 
    lista.splice(posicion, 1);
    return true;

}

// Se encargrá de comprobar que el slug q se manda en el POST sea correcto
// Devuelve el slig limpio o nulo en caso de que no valga. Es una función que no toca la lista, así que se puede probar con tests

export function validarSlug(cuerpo: unknown): string | null{
    //No sabemos que es lo que nos va a mandar por eso el cuerpo es unknown
   
    // Sin el as TypeScript no nos deja escribir sobre algo que sea unknown
    // Básicamente intentamos sacar el slug sin que nada pete
    const slug = (cuerpo as { slug?: unknown} | null)?.slug;
    
    // Con el slug sacado comprobamos que sea correctos
    if (typeof slug !== "string" || slug.trim() === "") {
    return null;
    }
    
    // En caso de que si sea un slug lo devlovemos sin espacios 
    return slug.trim();
}