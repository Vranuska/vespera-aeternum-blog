import { describe, it, expect } from "vitest";
import { normalize, parseEntries, bookWorks, loadWorks, ownedImage, readerNavigation, relatedWorks, manuscriptAttribution } from "@/lib/works";
import editorial from "@/data/editorial-fallback.json";
import fallbackEntries from "@/data/entries-fallback.json";
import { COLLECTIONS, GENRES, THEMES } from "@/data/catalog";

const raw = (id: string, title: string) => ({ id, title, date: "Sem data", paragraphs: ["Texto original sem alterações."], characters: [] });
describe("Arquivo e ordem editorial", () => {
  it("preserva parágrafos originais e personagens sem Vespera", () => {
    const entry = raw("novo", "Novo");
    const work = normalize([entry])[0];
    expect(work?.paragraphs).toEqual(entry.paragraphs);
    expect(work?.characters).toEqual([]);
    expect(work?.series).toBeUndefined();
    expect(work?.standalone).toBeUndefined();
  });
  it("ordena a lista diária pela data explícita de publicação, sem confundi-la com a cronologia do universo", () => {
    const works = normalize([
      { ...raw("sem-data", "Sem data"), date: "Memórias de Vespera · sem data" },
      { ...raw("outubro", "Outubro"), date: "31 de outubro de 2026" },
      { ...raw("novembro-primeiro", "Novembro"), date: "1º de novembro de 2026" },
      { ...raw("novembro-dez", "Mais recente"), date: "10 de novembro de 2026 · Otaru" },
      { ...raw("outubro-quatorze", "Arquivo"), date: "14 de outubro de 2026 · 23h59" },
    ]);
    expect(works.map((work) => work.id)).toEqual([
      "novembro-dez", "novembro-primeiro", "outubro", "outubro-quatorze", "sem-data",
    ]);
    expect(works.map((work) => work.order)).toEqual([0, 1, 2, 3, 4]);
  });
  it("não atribui à Vespera uma narrativa independente sem autoria declarada", () => {
    const works = normalize([
      { ...raw("autoria", "Autoria"), author: "Vespera Aeternum" },
      raw("independente", "Independente"),
      { ...raw("memoria", "Memória"), characters: ["vespera"] },
      { ...raw("autora", "Autora"), author: "Vespera" },
    ]);
    expect(manuscriptAttribution(works[0]!)).toEqual({ type: "author", name: "Vespera Aeternum" });
    expect(manuscriptAttribution(works[1]!)).toEqual({ type: "none" });
    expect(manuscriptAttribution(works[2]!)).toEqual({ type: "vespera" });
    expect(manuscriptAttribution(works[3]!)).toEqual({ type: "vespera" });
  });
  it("expõe a coleção Arquivo das Eras nos filtros da Bibliotheca", () => {
    expect(GENRES).toContain("arquivo-das-eras");
    expect(COLLECTIONS).toContain("Arquivo das Eras");
    expect(THEMES).toEqual(expect.arrayContaining(["trabalho portuário", "partida", "registro", "distância"]));
  });
  it("preserva referências explícitas entre obras e rejeita IDs relacionados ausentes", () => {
    const works = normalize([
      { ...raw("a", "A"), related_entries: ["b"] },
      raw("b", "B"),
      { ...raw("c", "C"), characters: ["vespera"] },
    ]);
    expect(relatedWorks(works, "a").map((work) => work.id)).toEqual(["b"]);
    expect(relatedWorks(works, "b").map((work) => work.id)).toContain("a");
    expect(() => parseEntries([{ ...raw("x", "X"), related_entries: ["missing"] }])).toThrow();
  });
  it("separa ordem editorial da cronologia sem mutar o arquivo", () => {
    const works = normalize([raw("z", "Zulu"), raw("a", "Alfa")]);
    expect(bookWorks(works).map(w => w.id)).toEqual(["a", "z"]);
    expect(bookWorks(works, ["z", "a"]).map(w => w.id)).toEqual(["z", "a"]);
    expect(works.map(w => w.id)).toEqual(["z", "a"]);
  });
  it("ordena somente posições explícitas de séries e mantém contos autônomos", () => {
    const works = normalize([{ ...raw("dois", "A"), series: { id: "s", title: "Série", position: 2 } }, { ...raw("um", "Z"), series: { id: "s", title: "Série", position: 1 } }, { ...raw("solo", "Solo"), standalone: true }]);
    expect(bookWorks(works).map(w => w.id)).toEqual(["um", "dois", "solo"]);
    expect(works[2]?.standalone).toBe(true);
  });
  it("navega anterior/próximo pelo índice de livro sem inventar metadados antigos", () => {
    const works = normalize([raw("z", "Zulu"), raw("m", "Meio"), raw("a", "Alfa")]);
    const navigation = readerNavigation(works, "m", "livro");
    expect(navigation.previous?.id).toBe("a");
    expect(navigation.next?.id).toBe("z");
    expect(navigation.position).toBe(1);
    expect(navigation.total).toBe(3);
    expect(works.map(w => w.id)).toEqual(["z", "m", "a"]);
    expect(works.every(w => w.series === undefined && w.standalone === undefined)).toBe(true);
  });
  it("preserva os vizinhos da leitura cronológica", () => {
    const works = normalize([raw("recente", "A"), raw("meio", "B"), raw("antigo", "C")]);
    expect(readerNavigation(works, "meio").previous?.id).toBe("antigo");
    expect(readerNavigation(works, "meio").next?.id).toBe("recente");
  });
  it("não volta ao início nos limites do livro nem navega de obra ausente", () => {
    const works = normalize([raw("z", "Zulu"), raw("a", "Alfa")]);
    expect(readerNavigation(works, "a", "livro").previous).toBeUndefined();
    expect(readerNavigation(works, "a", "livro").next?.id).toBe("z");
    expect(readerNavigation(works, "z", "livro").next).toBeUndefined();
    expect(readerNavigation(works, "z", "livro").previous?.id).toBe("a");
    expect(readerNavigation(works, "ausente", "livro").previous).toBeUndefined();
    expect(readerNavigation(works, "ausente", "livro").next).toBeUndefined();
  });
  it("aceita série nula como ausência de série no arquivo canônico", () => {
    expect(parseEntries([{ ...raw("sem-serie", "Sem série"), series: null }])).toHaveLength(1);
  });
  it("rejeita estrutura inválida e IDs duplicados", () => {
    expect(() => parseEntries([{ id: "x" }])).toThrow();
    expect(() => parseEntries([raw("x", "A"), raw("x", "B")])).toThrow();
  });
  it("publica a revisão v5 de A maré não assina recibos no arquivo de segurança", () => {
    const mare = normalize(parseEntries(fallbackEntries)).find((work) => work.id === "2026-11-10-a-mare-nao-assina-recibos");
    expect(mare?.paragraphs.some((paragraph) => paragraph.includes("Desconto contestado."))).toBe(true);
    expect(mare?.paragraphs.some((paragraph) => paragraph.includes("Assim já não embarca."))).toBe(true);
    expect(mare?.paragraphs.at(-1)).toBe("A bota continuava à entrada, limpa por dentro.");
    expect(mare?.series).toEqual({ id: "caderno-das-travessias", title: "Caderno das Travessias", position: 1 });
    expect(mare?.paragraphs.some((paragraph) => paragraph.includes("Há coisas que o porto pesa"))).toBe(false);
  });
  it("usa cópia fiel de segurança em erro remoto", async () => {
    const works = await loadWorks(async () => { throw new Error("offline"); });
    expect(works[0]?.id).toBe("2026-12-03-a-palavra-que-nao-era-promessa");
    expect(works[1]?.id).toBe("2026-12-03-folha-de-leitura-de-cecilia");
    expect(works[2]?.id).toBe("2026-12-01-a-altura-das-camisas");
    expect(works[3]?.id).toBe("2026-12-01-apontamento-do-caderno-da-lavadeira");
    expect(works[2]?.characters).toEqual(["mateus", "padre-tomas", "ithariel", "mãe de Mateus"]);
    expect(works[3]?.characters).toEqual(["mateus", "mãe de Mateus", "ithariel"]);
    expect(manuscriptAttribution(works[2]!)).toEqual({ type: "none" });
    expect(manuscriptAttribution(works[3]!)).toEqual({ type: "author", name: "Mãe de Mateus" });
    expect(works[0]?.series).toBeUndefined();
    expect(works[1]?.series).toBeUndefined();
    expect(works[0]?.characters).toEqual(["Cecília Lobo", "Marta", "irmã de Cecília"]);
    expect(works[1]?.characters).toEqual(["Cecília Lobo", "Marta"]);
    expect(manuscriptAttribution(works[0]!)).toEqual({ type: "none" });
    expect(manuscriptAttribution(works[1]!)).toEqual({ type: "author", name: "Cecília Lobo" });
    expect(relatedWorks(works, "2026-12-01-a-altura-das-camisas").some((work) => work.id === "aldeia-o-arcanjo-que-chegou-tarde-para-um-milagre-v1")).toBe(true);
    expect(relatedWorks(works, "2026-12-01-apontamento-do-caderno-da-lavadeira").some((work) => work.id === "2026-12-01-a-altura-das-camisas")).toBe(true);
    expect(works[4]?.id).toBe("2026-11-29-o-voo-que-deixei-em-branco");
    expect(works[5]?.id).toBe("2026-11-29-folha-do-caderno-azul");
    expect(works[4]?.series).toEqual({ id: "primeira-saida", title: "A primeira saída", position: 3 });
    expect(works[5]?.series).toEqual({ id: "primeira-saida", title: "A primeira saída", position: 4 });
    expect(works[4]?.characters).toEqual(["a-menina-do-sapato-vermelho", "vespera"]);
    expect(works[5]?.characters).toEqual(["a-menina-do-sapato-vermelho"]);
    expect(manuscriptAttribution(works[4]!)).toEqual({ type: "author", name: "Filha da menina do sapato vermelho" });
    expect(manuscriptAttribution(works[5]!)).toEqual({ type: "author", name: "Filha da menina do sapato vermelho" });
    expect(relatedWorks(works, "2026-11-29-o-voo-que-deixei-em-branco").some((work) => work.id === "2026-11-29-folha-do-caderno-azul")).toBe(true);
    expect(relatedWorks(works, "2026-11-29-folha-do-caderno-azul").some((work) => work.id === "2026-11-23-a-feira-nao-perguntou-meu-nome")).toBe(true);
    const firstExit = bookWorks(works).filter(work => work.series?.id === "primeira-saida").map(work => work.id);
    expect(firstExit).toEqual([
      "2026-11-23-a-feira-nao-perguntou-meu-nome",
      "2026-11-23-nota-da-banca-de-papelaria",
      "2026-11-29-o-voo-que-deixei-em-branco",
      "2026-11-29-folha-do-caderno-azul",
    ]);
    expect(works).toHaveLength(editorial.universe_chronology.length + editorial.unplaced_archive.length);
    const indexedIds = [...editorial.universe_chronology, ...editorial.unplaced_archive].map((item) => item.entry_id);
    expect(works.map((work) => work.id).sort()).toEqual(indexedIds.sort());
    const chapterIds = editorial.editorial_reading_order.chapters.map((chapter) => chapter.entry_id);
    expect(chapterIds.every((id) => works.some((work) => work.id === id))).toBe(true);
    expect(works[6]?.id).toBe("2026-11-28-a-letra-de-hideo");
    expect(works[7]?.id).toBe("2026-11-28-folha-de-treino-de-hideo");
    expect(works[6]?.characters).toEqual(["Nao Sakamoto", "Hideo", "mulher de Hideo", "filha de Hideo"]);
    expect(works[7]?.characters).toEqual(["Nao Sakamoto", "Hideo", "mulher de Hideo", "filha de Hideo"]);
    expect(manuscriptAttribution(works[6]!)).toEqual({ type: "author", name: "Vespera Aeternum" });
    expect(manuscriptAttribution(works[7]!)).toEqual({ type: "author", name: "Hideo" });
    expect(relatedWorks(works, "2026-11-28-a-letra-de-hideo").some((work) => work.id === "2026-11-28-folha-de-treino-de-hideo")).toBe(true);
    expect(relatedWorks(works, "2026-11-28-folha-de-treino-de-hideo").some((work) => work.id === "2026-11-10-a-mare-nao-assina-recibos")).toBe(true);
    expect(works[8]?.id).toBe("2026-11-27-o-som-que-ficou-na-margem");
    expect(works[9]?.id).toBe("2026-11-27-correcao-a-margem");
    expect(works[8]?.characters).toEqual(["eithne"]);
    expect(works[9]?.characters).toEqual(["eithne"]);
    expect(manuscriptAttribution(works[8]!)).toEqual({ type: "author", name: "Uma das quatro crianças" });
    expect(relatedWorks(works, "2026-11-27-o-som-que-ficou-na-margem").some((work) => work.id === "2026-11-27-correcao-a-margem")).toBe(true);
    expect(relatedWorks(works, "2026-11-27-correcao-a-margem").some((work) => work.id === "bestiario-eithne-v1")).toBe(true);
    expect(works[12]?.id).toBe("2026-11-25-a-sala-dos-onze-minutos");
    expect(works[13]?.id).toBe("2026-11-25-caderno-de-marcha");
    expect(works[12]?.characters).toEqual(["vespera"]);
    expect(works[13]?.characters).toEqual(["vespera"]);
    expect(manuscriptAttribution(works[12]!)).toEqual({ type: "author", name: "Amina" });
    expect(manuscriptAttribution(works[13]!)).toEqual({ type: "author", name: "Amina" });
    expect(relatedWorks(works, "2026-11-25-a-sala-dos-onze-minutos").some((work) => work.id === "2026-11-25-caderno-de-marcha")).toBe(true);
    expect(works[10]?.id).toBe("2026-11-26-depois-do-terceiro-toque");
    expect(works[11]?.id).toBe("2026-11-26-transcricao-da-primeira-mensagem");
    expect(works[10]?.characters).toEqual(["elena-roldan", "nelida"]);
    expect(works[11]?.characters).toEqual(["elena-roldan", "nelida"]);
    expect(manuscriptAttribution(works[10]!)).toEqual({ type: "author", name: "Vespera Aeternum" });
    expect(manuscriptAttribution(works[11]!)).toEqual({ type: "author", name: "Elena Roldán" });
    expect(relatedWorks(works, "2026-11-26-depois-do-terceiro-toque").some((work) => work.id === "2026-11-26-transcricao-da-primeira-mensagem")).toBe(true);
    expect(relatedWorks(works, "2026-11-26-transcricao-da-primeira-mensagem").some((work) => work.id === "2026-11-09-a-rua-que-cabia-na-margem")).toBe(true);
    expect(works[14]?.id).toBe("2026-11-23-a-feira-nao-perguntou-meu-nome");
    expect(works[15]?.id).toBe("2026-11-23-nota-da-banca-de-papelaria");
    expect(works[14]?.characters).toEqual(["a-menina-do-sapato-vermelho", "vespera", "o-irmao"]);
    expect(works[15]?.characters).toEqual(["a-menina-do-sapato-vermelho"]);
    expect(manuscriptAttribution(works[14]!)).toEqual({ type: "author", name: "A menina do sapato vermelho" });
    expect(manuscriptAttribution(works[15]!)).toEqual({ type: "none" });
    expect(relatedWorks(works, "2026-11-23-a-feira-nao-perguntou-meu-nome").some((work) => work.id === "2026-11-23-nota-da-banca-de-papelaria")).toBe(true);
    expect(works[16]?.id).toBe("2026-11-20-as-estrelas-do-lado-de-dentro");
    expect(works[17]?.id).toBe("2026-11-20-folha-de-prova-de-eva");
    expect(works[16]?.characters).toEqual(["azrakhel", "eva"]);
    expect(works[17]?.characters).toEqual(["azrakhel", "eva"]);
    expect(manuscriptAttribution(works[16]!)).toEqual({ type: "none" });
    expect(manuscriptAttribution(works[17]!)).toEqual({ type: "none" });
    expect(works[18]?.id).toBe("2026-11-18-o-primeiro-quarto-em-terra");
    expect(works[19]?.id).toBe("2026-11-18-carta-de-nao-a-sota");
    expect(works[20]?.id).toBe("2026-11-17-o-lugar-de-uma-folha");
    expect(works[21]?.id).toBe("2026-11-15-o-endereco-no-verso");
    expect(works[22]?.id).toBe("2026-11-15-a-visita-que-coube-no-patio");
    expect(works[23]?.id).toBe("2026-11-10-a-mare-nao-assina-recibos");
    const unplacedIds = editorial.unplaced_archive.map((item) => item.entry_id);
    expect(unplacedIds).not.toContain("2026-11-10-a-mare-nao-assina-recibos");
    expect(unplacedIds.every((id) => works.some((work) => work.id === id))).toBe(true);
    expect(works.every(w => w.source === "fallback")).toBe(true);
    const travelOrder = bookWorks(works).filter(w => w.series?.id === "caderno-das-travessias").map(w => w.id);
    expect(travelOrder).toEqual([
      "2026-11-10-a-mare-nao-assina-recibos",
      "2026-11-18-o-primeiro-quarto-em-terra",
      "2026-11-18-carta-de-nao-a-sota",
      "2026-11-28-a-letra-de-hideo",
      "2026-11-28-folha-de-treino-de-hideo",
    ]);
  });
  it("não sobrepõe arquivo remoto válido com cópia local", async () => {
    const works = await loadWorks(async () => new Response(JSON.stringify([raw("novo", "Novo")])));
    expect(works.map(w => w.id)).toEqual(["novo"]);
    expect(works[0]?.source).toBe("github");
  });
  it("aceita apenas imagens próprias de origem permitida", () => {
    expect(ownedImage({ src: "https://third-party.test/photo.jpg", alt: "Foto", rights: "author-owned" })).toBeUndefined();
    expect(ownedImage({ src: "/obras/propria.jpg", alt: "Obra", rights: "author-owned" })?.src).toBe("/obras/propria.jpg");
  });
});