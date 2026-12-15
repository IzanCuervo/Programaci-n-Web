import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Anime } from "@/lib/kitsu";
import { leerMiLista } from "@/lib/miLista";
import { GET, POST } from "./route";
import { DELETE } from "./[slug]/route";

//No queremos que los tests dependan de Internet ni de que Kitsu esté despierto
//Con vi.mock cambiamos obtenerAnime por una versión falsa: solo "conoce" Frieren y para cualquier otro slug devuelve null
const frieren: Anime = {
  slug: "sousou-no-frieren",
  titulo: "Sousou no Frieren",
  sinopsis: "",
  nota: 8.9,
  episodios: 28,
  estado: "Finalizado",
  anio: "2023",
  poster: "",
};
vi.mock("@/lib/kitsu", () => ({
  obtenerAnime: async (slug: string) => (slug === "sousou-no-frieren" ? frieren : null),
}));

//Construye la petición POST igual que la manda BotonMiLista
function peticionPost(cuerpo: string) {
  return new Request("http://localhost/api/mi-lista", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: cuerpo,
  });
}

//El DELETE recibe el slug en params, que en Next es una promesa
function borrar(slug: string) {
  return DELETE(new Request(`http://localhost/api/mi-lista/${slug}`, { method: "DELETE" }), {
    params: Promise.resolve({ slug }),
  });
}

//Probamos la API como la usa la web: qué código de estado y qué datos devuelve en cada caso
describe("API /api/mi-lista", () => {
  beforeEach(() => {
    leerMiLista().splice(0);
  });

  it("GET devuelve la lista vacía con un 200 al empezar", async () => {
    const respuesta = await GET();

    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toEqual([]);
  });

  it("POST añade el anime con un 201 y luego aparece en el GET", async () => {
    const respuesta = await POST(peticionPost(JSON.stringify({ slug: "sousou-no-frieren" })));

    expect(respuesta.status).toBe(201);
    expect((await respuesta.json()).titulo).toBe("Sousou no Frieren");
    expect(await (await GET()).json()).toHaveLength(1);
  });

  //Casos límite: peticiones mal hechas. Ninguna debe guardar nada
  it.each([
    ["no es JSON", "esto no es json"],
    ["no trae slug", "{}"],
    ["el slug está vacío", JSON.stringify({ slug: "  " })],
  ])("POST responde 400 cuando el cuerpo %s", async (_caso, cuerpo) => {
    const respuesta = await POST(peticionPost(cuerpo));

    expect(respuesta.status).toBe(400);
    expect(leerMiLista()).toHaveLength(0);
  });

  it("POST responde 404 si el anime no existe en Kitsu", async () => {
    const respuesta = await POST(peticionPost(JSON.stringify({ slug: "esto-no-existe" })));

    expect(respuesta.status).toBe(404);
    expect(leerMiLista()).toHaveLength(0);
  });

  it("POST responde 409 si el anime ya estaba y no lo guarda dos veces", async () => {
    await POST(peticionPost(JSON.stringify({ slug: "sousou-no-frieren" })));
    const segunda = await POST(peticionPost(JSON.stringify({ slug: "sousou-no-frieren" })));

    expect(segunda.status).toBe(409);
    expect(leerMiLista()).toHaveLength(1);
  });

  it("DELETE quita el anime con un 200 y, si se repite, responde 404", async () => {
    await POST(peticionPost(JSON.stringify({ slug: "sousou-no-frieren" })));

    const primera = await borrar("sousou-no-frieren");
    expect(primera.status).toBe(200);
    expect(leerMiLista()).toHaveLength(0);

    const segunda = await borrar("sousou-no-frieren");
    expect(segunda.status).toBe(404);
  });
});
