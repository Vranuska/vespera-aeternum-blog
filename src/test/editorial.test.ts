import { describe, it, expect } from "vitest";
import { parseEditorial, buildEras, buildEraDays, loadEditorial, OUTSIDE } from "@/lib/editorial";
import { EDITORIAL_ORDER } from "@/data/reading-order";
import { bookWorks, normalize, readerNavigation } from "@/lib/works";
import fallback from "@/data/editorial-fallback.json";

const index = parseEditorial(fallback, "fallback");
const allIds = new Set([
  ...index.chronology.map((c) => c.entry_id),
  ...index.unplaced.map((u) => u.entry_id),
]);

describe("Índice editorial", () => {
  it("mantém A maré autônoma fora do Volume I e com data de universo própria", () => {
    const mare = "2026-11-10-a-mare-nao-assina-recibos";
    const rua = "2026-11-09-a-rua-que-cabia-na-margem";
    expect(index.chapters.some((chapter) => chapter.entry_id === mare)).toBe(false);
    expect(index.chronology.find((entry) => entry.entry_id === mare)?.time).toBe("1921-11");
    expect(index.unplaced.some((entry) => entry.entry_id === mare)).toBe(false);
    const arc = fallback.continuity_notes.secondary_arcs.find((item) => item.id === "registros-na-margem");
    expect(arc?.seeded_in).toEqual([rua, mare]);
  });
  it("rejeita estrutura inválida e datas fora do formato", () => {
    expect(() => parseEditorial({})).toThrow();
    expect(() =>
      parseEditorial({
        editorial_reading_order: { chapters: [] },
        universe_chronology: [{ entry_id: "x", label: "L", time: "ontem" }],
        unplaced_archive: [],
      }),
    ).toThrow();
  });
  it("agrupa nas eras do índice e por mês", () => {
    const { eras, missing } = buildEras(index, allIds);
    expect(missing).toEqual([]);
    expect(eras.map((e) => e.key)).toEqual([
      "1886",
      "1891",
      "1898",
      "1899",
      "1921",
      "1922",
      "1926",
      "1943",
      "1944",
      "1996",
      "1997",
      "1998",
      OUTSIDE,
    ]);
    const e1943 = eras.find((e) => e.key === "1943")!;
    expect(e1943.months.map((m) => m.label)).toEqual(["novembro de 1943", "dezembro de 1943"]);
    expect(eras.find((e) => e.key === "1891")!.months[0]!.entries).toHaveLength(3);
  });
  it("abre dias exatos e preserva registros cuja data só é conhecida por mês", () => {
    const { eras } = buildEras(index, allIds);
    const january = eras.find((era) => era.key === "1944")!.months.find((month) => month.key === "01")!;
    const exact = buildEraDays(january.entries);
    expect(exact.days.map((day) => day.key)).toEqual(["12", "14", "21", "25", "29"]);
    expect(exact.partial).toEqual([]);

    const november = eras.find((era) => era.key === "1891")!.months[0]!;
    const partial = buildEraDays(november.entries);
    expect(partial.days).toEqual([]);
    expect(partial.partial).toHaveLength(3);
  });
  it("fora da cronologia contém só unplaced_archive", () => {
    const { eras } = buildEras(index, allIds);
    const outside = eras.find((e) => e.key === OUTSIDE)!.months[0]!.entries.map((e) => e.id);
    expect(outside).toEqual(index.unplaced.map((u) => u.entry_id));
    expect(outside).toHaveLength(56);
    expect(outside).toContain("2026-11-20-as-estrelas-do-lado-de-dentro");
    expect(outside).toContain("2026-11-20-folha-de-prova-de-eva");
    expect(outside).toContain("2026-12-01-a-altura-das-camisas");
    expect(outside).toContain("2026-12-01-apontamento-do-caderno-da-lavadeira");
    const arc = fallback.continuity_notes.secondary_arcs.find((item) => item.id === "mateus-e-a-lavadeira");
    expect(arc?.seeded_in).toEqual(["aldeia-o-arcanjo-que-chegou-tarde-para-um-milagre-v1", "arquivo-santa-paciencia-padre-tomas-v1"]);
    expect(arc?.editorial_sequence.map((item) => item.entry_id)).toEqual([
      "aldeia-o-arcanjo-que-chegou-tarde-para-um-milagre-v1",
      "2026-12-01-a-altura-das-camisas",
      "2026-12-01-apontamento-do-caderno-da-lavadeira",
    ]);
    expect(outside).not.toContain("2026-11-10-a-mare-nao-assina-recibos");
  });
  it("mantém Cecília em Braga como arco lateral, com narrativa antes do documento", () => {
    const arc = fallback.continuity_notes.secondary_arcs.find((item) => item.id === "cecilia-braga");
    expect(arc?.editorial_sequence.map((item) => item.entry_id)).toEqual([
      "2026-12-03-a-palavra-que-nao-era-promessa",
      "2026-12-03-folha-de-leitura-de-cecilia",
      "2026-12-31-a-palavra-que-marta-escolheu",
      "2026-12-31-caderno-de-licoes-segunda-visita-marta",
      "2026-12-31-catalogo-folha-eu-espero",
    ]);
    expect(index.chapters.map((item) => item.entry_id)).not.toContain("2026-12-03-a-palavra-que-nao-era-promessa");
    expect(index.chronology.some((item) => item.entry_id === "2026-12-03-a-palavra-que-nao-era-promessa" && item.time === "1899-01-09")).toBe(true);
  });
  it("mantém Intervalos de Lamu como sequência lateral, sem ampliar o Volume I", () => {
    const arc = fallback.continuity_notes.secondary_arcs.find((item) => item.id === "intervalos-de-lamu");
    expect(arc?.editorial_sequence.map((item) => item.entry_id)).toEqual([
      "2026-11-25-a-sala-dos-onze-minutos",
      "2026-11-25-caderno-de-marcha",
      "2026-12-06-a-chave-que-voltou-antes-da-manha",
      "2026-12-06-registro-temporario-de-custodia-da-chave",
      "2026-12-11-a-costura-que-nao-apagou-a-primeira",
      "2026-12-11-nota-de-reparo-da-capa-de-tecido",
      "2026-12-13-o-livro-que-saiu-da-prateleira",
      "2026-12-13-registro-de-saida-de-um-volume",
      "2026-12-14-o-livro-que-regressou-sem-testemunha",
      "2026-12-14-aditamento-de-devolucao-do-volume",
      "2026-12-17-a-capa-nao-e-o-livro",
      "2026-12-17-ficha-de-observacao-exterior",
      "2026-12-17-caderno-de-emprestimos-de-hawa",
      "2026-12-30-a-pagina-que-nao-foi-marcada",
      "2026-12-30-nota-de-observacao-da-pagina-dobrada",
      "2026-12-30-catalogo-marca-de-papel-entre-paginas",
    ]);
    expect(index.chapters.map((item) => item.entry_id)).not.toContain("2026-12-11-a-costura-que-nao-apagou-a-primeira");
    expect(index.chronology.find((item) => item.entry_id === "2026-12-11-a-costura-que-nao-apagou-a-primeira")?.time).toBe("1998");
  });
  it("mantém o Caderno de Eva como arco secundário sem data de universo inventada", () => {
    const story = "2026-11-20-as-estrelas-do-lado-de-dentro";
    const document = "2026-11-20-folha-de-prova-de-eva";
    expect(index.chapters.some((chapter) => [story, document].includes(chapter.entry_id))).toBe(false);
    expect(index.chronology.some((entry) => [story, document].includes(entry.entry_id))).toBe(false);
    expect(index.unplaced.map((entry) => entry.entry_id)).toEqual(expect.arrayContaining([story, document]));
    const arc = fallback.continuity_notes.secondary_arcs.find((item) => item.id === "azrakhel-e-eva");
    expect(arc?.editorial_sequence.map((item) => item.entry_id)).toEqual([story, document]);
    expect(arc?.seeded_in).toContain("azrakhel-o-demonio-que-veio-me-matar-v1");
  });
  it("mantém A primeira saída como arco secundário com cronologia e ordem próprias", () => {
    const story = "2026-11-23-a-feira-nao-perguntou-meu-nome";
    const document = "2026-11-23-nota-da-banca-de-papelaria";
    expect(index.chapters.some((chapter) => [story, document].includes(chapter.entry_id))).toBe(false);
    expect(index.chronology.find((entry) => entry.entry_id === story)?.time).toBe("1996");
    expect(index.chronology.find((entry) => entry.entry_id === document)?.time).toBe("1996");
    expect(index.unplaced.map((entry) => entry.entry_id)).not.toContain(story);
    expect(index.unplaced.map((entry) => entry.entry_id)).not.toContain(document);
    const arc = fallback.continuity_notes.secondary_arcs.find((item) => item.id === "menina-do-sapato-vermelho");
    expect(arc?.editorial_sequence.map((item) => item.entry_id)).toEqual([
      story,
      document,
      "2026-11-29-o-voo-que-deixei-em-branco",
      "2026-11-29-folha-do-caderno-azul",
    ]);
  });
  it("mantém o testemunho de Eithne e sua correção fora da cronologia e do Volume I", () => {
    const story = "2026-11-27-o-som-que-ficou-na-margem";
    const document = "2026-11-27-correcao-a-margem";
    expect(index.chapters.some((chapter) => [story, document].includes(chapter.entry_id))).toBe(false);
    expect(index.chronology.some((entry) => [story, document].includes(entry.entry_id))).toBe(false);
    expect(index.unplaced.map((entry) => entry.entry_id)).toEqual(expect.arrayContaining([story, document]));
    const arc = fallback.continuity_notes.secondary_arcs.find((item) => item.id === "eithne-family-traveler");
    expect(arc?.editorial_sequence.map((item) => item.entry_id)).toEqual([story, document]);
    expect(arc?.seeded_in).toContain("bestiario-eithne-v1");
  });
  it("mantém os ciclos de 25 e 26 de dezembro em ordem editorial própria", () => {
    const thread = fallback.continuity_notes.open_threads.find((item) => item.key === "nao-sota-address");
    expect(thread?.editorial_sequence.filter((item) => item.position >= 24).map((item) => item.entry_id)).toEqual([
      "2026-12-25-carta-que-saiu-de-hakodate",
      "2026-12-25-comprovante-postagem-sota-nao",
      "2026-12-25-envelope-otaru-catalogo",
      "2026-12-26-a-bota-fora-do-caminho",
      "2026-12-26-nota-domestica-mudanca-da-bota",
      "2026-12-26-catalogo-bota-de-sota",
    ]);
    expect(index.chapters.some((item) => item.entry_id.startsWith("2026-12-25-") || item.entry_id.startsWith("2026-12-26-"))).toBe(false);
    expect(index.chronology.find((item) => item.entry_id === "2026-12-25-carta-que-saiu-de-hakodate")?.time).toBe("1922-02-03");
    expect(index.chronology.find((item) => item.entry_id === "2026-12-26-a-bota-fora-do-caminho")?.time).toBe("1922-02-04");
    expect(index.unplaced.map((item) => item.entry_id)).toEqual(expect.arrayContaining([
      "2026-12-25-envelope-otaru-catalogo",
      "2026-12-26-catalogo-bota-de-sota",
    ]));
  });
  it("mantém a resposta de Nao como rascunho em 6 de fevereiro de 1922, fora do Volume I", () => {
    const ids = ["2026-12-29-a-folha-que-nao-saiu", "2026-12-29-apontamento-da-resposta-nao-postada", "2026-12-29-catalogo-rascunho-de-nao-para-sota"];
    expect(index.chapters.some((chapter) => ids.includes(chapter.entry_id))).toBe(false);
    expect(ids.every((id) => index.chronology.find((entry) => entry.entry_id === id)?.time === "1922-02-06")).toBe(true);
    expect(ids.every((id) => !index.unplaced.some((entry) => entry.entry_id === id))).toBe(true);
  });
  it("mantém a segunda lição de Marta em Braga em 12 de janeiro de 1899 fora do Volume I", () => {
    const ids = ["2026-12-31-a-palavra-que-marta-escolheu", "2026-12-31-caderno-de-licoes-segunda-visita-marta"];
    expect(ids.every((id) => !index.chapters.some((chapter) => chapter.entry_id === id))).toBe(true);
    expect(ids.every((id) => index.chronology.find((entry) => entry.entry_id === id)?.time === "1899-01-12")).toBe(true);
    expect(index.unplaced.some((entry) => entry.entry_id === "2026-12-31-catalogo-folha-eu-espero")).toBe(true);
  });
  it("ignora IDs ausentes em entries.json e os reporta", () => {
    const known = new Set([...allIds].filter((id) => id !== "2026-10-26-a-costura-invisivel"));
    const { eras, missing } = buildEras(index, known);
    expect(missing).toEqual(["2026-10-26-a-costura-invisivel"]);
    expect(eras.some((e) => e.key === "1886")).toBe(false);
  });
  it("usa cópia local se o índice remoto falhar", async () => {
    expect(
      (
        await loadEditorial(async () => {
          throw new Error("offline");
        })
      ).source,
    ).toBe("fallback");
  });
});

describe("Ordem de leitura aprovada", () => {
  it("espelha exatamente os capítulos do índice", () => {
    expect(EDITORIAL_ORDER).toEqual(index.chapters.map((c) => c.entry_id));
    expect(EDITORIAL_ORDER).toHaveLength(index.chapters.length);
  });
  it("modo livro segue a ordem aprovada e mantém as demais obras acessíveis", () => {
    const raw = (id: string, title: string) => ({
      id,
      title,
      date: "x",
      paragraphs: ["p"],
      characters: [],
    });
    const works = normalize([
      raw("solto", "Aaa"),
      raw(EDITORIAL_ORDER[1]!, "Z"),
      raw(EDITORIAL_ORDER[0]!, "Y"),
    ]);
    expect(bookWorks(works).map((w) => w.id)).toEqual([
      EDITORIAL_ORDER[0],
      EDITORIAL_ORDER[1],
      "solto",
    ]);
    expect(readerNavigation(works, EDITORIAL_ORDER[0]!, "livro").next?.id).toBe(EDITORIAL_ORDER[1]);
  });
});