import { describe, expect, it } from "vitest";
import { atlasDiaryEntryId, atlasPlaceLocation, enrichAtlasPlace } from "./atlas-canon";
import { MAPS } from "@/data/atlas";

describe("atlasDiaryEntryId", () => {
  it.each([
    ["conto:2026-11-28-a-letra-de-hideo", "2026-11-28-a-letra-de-hideo"],
    ["documento:2026-11-28-folha-de-treino-de-hideo", "2026-11-28-folha-de-treino-de-hideo"],
  ])("resolve %s para o leitor de manuscritos", (route, id) => {
    expect(atlasDiaryEntryId(route)).toBe(id);
  });

  it("não reinterpreta referências de outras seções", () => {
    expect(atlasDiaryEntryId("bestiario/eithne")).toBeUndefined();
    expect(atlasDiaryEntryId("atlas/entre")).toBeUndefined();
  });
});

describe("atlasPlaceLocation", () => {
  it.each([
    ["casa-de-pedra-do-lago", { mapa: "mortais", local: "lago" }],
    ["aldeia-de-padre-tomas", { mapa: "mortais", local: "aldeia" }],
    ["biblioteca-dos-registros-velados", { mapa: "firmamentos", local: "setimo" }],
    ["jardins-da-primeira-manha", { mapa: "firmamentos", local: "jardins-manha" }],
    ["palacio-das-setecentas-janelas", { mapa: "firmamentos", local: "terceiro" }],
    ["taberna-infernal", { mapa: "infernos", local: "taberna" }],
    ["corte-das-cinzas", { mapa: "infernos", local: "corte-cinzas" }],
    ["pasaje-de-la-calandria", { mapa: "mortais", local: "pasaje-calandria" }],
    ["otaru-porto-de-otaru", { mapa: "mortais", local: "otaru" }],
    ["jardim-das-coisas-esquecidas", { mapa: "entre", local: "jardim" }],
    ["cidade-velha-de-lamu", { mapa: "mortais", local: "lamu" }],
  ])("resolve %s para o marcador correto", (id, expected) => {
    expect(atlasPlaceLocation(id)).toEqual(expected);
  });

  it("enriquece o jardim existente com a ficha e as fontes históricas", () => {
    const marker = MAPS.entre.places.find((place) => place.id === "jardim")!;
    const place = enrichAtlasPlace("entre", marker);
    expect(place.works).toContain("2026-11-23-a-feira-nao-perguntou-meu-nome");
    expect(place.historicalSources?.some((source) => source.url.includes("ba.gov.br"))).toBe(true);
  });

  it("enriquece a Cidade Velha de Lamu sem inventar coordenadas ou um edifício", () => {
    const marker = MAPS.mortais.places.find((place) => place.id === "lamu")!;
    const place = enrichAtlasPlace("mortais", marker);
    expect(place.works).toEqual(["2026-11-25-a-sala-dos-onze-minutos", "2026-11-25-caderno-de-marcha", "2026-12-06-a-chave-que-voltou-antes-da-manha", "2026-12-06-registro-temporario-de-custodia-da-chave", "2026-12-11-a-costura-que-nao-apagou-a-primeira", "2026-12-11-nota-de-reparo-da-capa-de-tecido", "2026-12-13-o-livro-que-saiu-da-prateleira", "2026-12-13-registro-de-saida-de-um-volume", "2026-12-14-o-livro-que-regressou-sem-testemunha", "2026-12-14-aditamento-de-devolucao-do-volume", "2026-12-17-a-capa-nao-e-o-livro", "2026-12-17-ficha-de-observacao-exterior", "2026-12-17-caderno-de-emprestimos-de-hawa", "2026-12-30-a-pagina-que-nao-foi-marcada", "2026-12-30-nota-de-observacao-da-pagina-dobrada", "2026-12-30-catalogo-marca-de-papel-entre-paginas"]);
    expect(place.historicalSources?.some((source) => source.url === "https://whc.unesco.org/en/list/1055/")).toBe(true);
    expect(place.laws?.some((law) => /não representa coordenadas geográficas/i.test(law))).toBe(true);
    expect(atlasPlaceLocation("cidade-velha-de-lamu")).toEqual({ mapa: "mortais", local: "lamu" });
  });

  it("documenta Otaru com fontes públicas e mantém os limites da ficha", () => {
    const marker = MAPS.mortais.places.find((place) => place.id === "otaru")!;
    const place = enrichAtlasPlace("mortais", marker);
    expect(place.works).toEqual([
      "2026-11-10-a-mare-nao-assina-recibos",
      "2026-11-28-a-letra-de-hideo",
      "2026-11-28-folha-de-treino-de-hideo",
      "2026-12-04-o-peso-da-margem-vermelha",
      "2026-12-04-nota-de-guarda-da-folha-de-hideo",
      "2026-12-05-o-espaco-reservado-ao-conferente",
      "2026-12-05-copia-de-conferencia-sem-rubrica",
      "2026-12-09-a-rubrica-de-recebimento",
      "2026-12-09-talao-de-ressalva",
      "2026-12-10-o-nome-dito-em-voz-alta",
      "2026-12-10-nota-de-guarda-da-saudacao-de-hideo",
      "2026-12-19-o-papel-que-voltou",
      "2026-12-19-envelope-de-guarda-do-papel-devolvido",
      "2026-12-19-catalogo-envelope-e-folha-de-hideo",
      "2026-12-20-a-data-que-nao-assinou",
      "2026-12-20-nota-de-consulta-do-resultado",
      "2026-12-20-folha-de-espera-de-nao",
      "2026-12-22-a-carta-que-nao-pediu-resposta",
      "2026-12-22-recibo-de-envio-para-hakodate",
      "2026-12-22-catalogo-envelope-de-nao-para-hakodate",
      "2026-12-23-a-caixa-que-nao-fechava",
      "2026-12-23-nota-de-guarda-da-caixa-de-nao",
      "2026-12-23-catalogo-caixa-de-papeis-de-nao",
    ]);
    expect(place.historicalSources?.map((source) => source.url)).toEqual(
      expect.arrayContaining([
        "https://www.city.otaru.lg.jp/docs/2020120700886/",
        "https://www.mlit.go.jp/tagengo-db/en/R5-00045.html",
      ]),
    );
    expect(place.history?.some((item) => /1914/.test(item) && /1923/.test(item))).toBe(true);
    expect(place.laws?.some((law) => /posição no mapa permanece simbólica/i.test(law))).toBe(true);
  });

  it("não inventa um marcador para lugares sem mapeamento", () => {
    expect(atlasPlaceLocation("lugar-ainda-nao-cartografado")).toBeUndefined();
  });
});
