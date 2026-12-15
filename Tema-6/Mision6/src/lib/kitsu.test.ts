import { describe, expect, it } from "vitest";
import { adaptarAnime } from "@/lib/kitsu";

//adaptarAnime convierte lo que manda Kitsu en un anime de nuestra app
//Probamos qué sale (el resultado), no cómo está hecha por dentro
describe("adaptarAnime", () => {
  it("traduce un anime completo de Kitsu a nuestro formato en castellano", () => {
    const anime = adaptarAnime({
      attributes: {
        slug: "sousou-no-frieren",
        canonicalTitle: "Sousou no Frieren",
        synopsis: "Una elfa maga…",
        averageRating: "89.04",
        episodeCount: 28,
        status: "finished",
        startDate: "2023-09-29",
        posterImage: { medium: "https://media.kitsu.app/frieren.jpg" },
      },
    });

    expect(anime).toEqual({
      slug: "sousou-no-frieren",
      titulo: "Sousou no Frieren",
      sinopsis: "Una elfa maga…",
      nota: 8.9,
      episodios: 28,
      estado: "Finalizado",
      anio: "2023",
      poster: "https://media.kitsu.app/frieren.jpg",
    });
  });

  //Caso límite: un anime recién anunciado al que le falta casi todo. La ficha no se puede romper
  it("pone valores por defecto cuando Kitsu no manda los datos", () => {
    const anime = adaptarAnime({
      attributes: { slug: "nuevo", canonicalTitle: "Nuevo", synopsis: null, averageRating: null, posterImage: null },
    });

    expect(anime.sinopsis).toBe("Este anime todavía no tiene sinopsis.");
    expect(anime.nota).toBeNull();
    expect(anime.episodios).toBeNull();
    expect(anime.anio).toBeNull();
    expect(anime.estado).toBe("Desconocido");
    expect(anime.poster).toBe("/chibis/marciano.svg");
  });

  //La nota llega como texto sobre 100 y la queremos como número sobre 10 con un decimal
  it.each([
    ["84.01", 8.4],
    ["79.96", 8],
    ["100", 10],
    ["", null],
  ])("convierte la nota %j en %j", (averageRating, esperada) => {
    const anime = adaptarAnime({ attributes: { slug: "x", canonicalTitle: "X", averageRating } });
    expect(anime.nota).toBe(esperada);
  });

  it("traduce los estados de Kitsu y deja «Desconocido» si llega uno que no conocemos", () => {
    const estado = (status: string) => adaptarAnime({ attributes: { slug: "x", canonicalTitle: "X", status } }).estado;

    expect(estado("current")).toBe("En emisión");
    expect(estado("upcoming")).toBe("Próximamente");
    expect(estado("cancelled")).toBe("Desconocido");
  });
});
