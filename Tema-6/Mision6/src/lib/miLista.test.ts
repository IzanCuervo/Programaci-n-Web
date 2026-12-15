import { beforeEach, describe, expect, it } from "vitest";
import type { Anime } from "@/lib/kitsu";
import { guardarEnMiLista, leerMiLista, quitarDeMiLista, validarSlug } from "@/lib/miLista";

//Un anime de prueba: solo cambiamos el slug y el título, el resto da igual para estos tests
function animeDePrueba(slug: string): Anime {
  return { slug, titulo: slug, sinopsis: "", nota: null, episodios: null, estado: "Finalizado", anio: null, poster: "" };
}

describe("validarSlug", () => {
  it("devuelve el slug limpio, sin espacios a los lados", () => {
    expect(validarSlug({ slug: "one-piece" })).toBe("one-piece");
    expect(validarSlug({ slug: "  frieren  " })).toBe("frieren");
  });

  //Casos límite: todo lo que alguien podría mandar mal al POST con Postman o curl
  it.each([
    ["un slug vacío", { slug: "" }],
    ["un slug de solo espacios", { slug: "   " }],
    ["un slug que no es texto", { slug: 5 }],
    ["un objeto sin slug", {}],
    ["null (un cuerpo que no era JSON)", null],
    ["un texto suelto", "one-piece"],
  ])("devuelve null con %s", (_caso, cuerpo) => {
    expect(validarSlug(cuerpo)).toBeNull();
  });
});

describe("Mi lista", () => {
  //La lista vive en memoria y se comparte entre tests, así que la vaciamos antes de cada uno
  beforeEach(() => {
    leerMiLista().splice(0);
  });

  it("empieza vacía y guarda los animes en el orden en que se añaden", () => {
    expect(leerMiLista()).toEqual([]);

    guardarEnMiLista(animeDePrueba("naruto"));
    guardarEnMiLista(animeDePrueba("bleach"));

    expect(leerMiLista().map((anime) => anime.slug)).toEqual(["naruto", "bleach"]);
  });

  //Caso límite: quitar el del medio no debe dejar huecos ni tocar a los demás
  it("quita solo el anime pedido, aunque esté en medio de la lista", () => {
    guardarEnMiLista(animeDePrueba("naruto"));
    guardarEnMiLista(animeDePrueba("bleach"));
    guardarEnMiLista(animeDePrueba("one-piece"));

    expect(quitarDeMiLista("bleach")).toBe(true);
    expect(leerMiLista().map((anime) => anime.slug)).toEqual(["naruto", "one-piece"]);
  });

  it("devuelve false y no cambia nada si el anime no estaba", () => {
    guardarEnMiLista(animeDePrueba("naruto"));

    expect(quitarDeMiLista("no-esta")).toBe(false);
    expect(leerMiLista()).toHaveLength(1);
  });
});
