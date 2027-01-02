import { describe, it, expect } from "vitest";
import { normalize, parseEntries, bookWorks, loadWorks, ownedImage } from "@/lib/works";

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
  it("rejeita estrutura inválida e IDs duplicados", () => {
    expect(() => parseEntries([{ id: "x" }])).toThrow();
    expect(() => parseEntries([raw("x", "A"), raw("x", "B")])).toThrow();
  });
  it("usa cópia fiel de segurança em erro remoto", async () => {
    const works = await loadWorks(async () => { throw new Error("offline"); });
    expect(works).toHaveLength(136);
    expect(works.some((work) => work.id === "2026-12-07-a-mesa-para-quem-chegou")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-07-verso-da-fotografia-do-turno")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-09-a-rubrica-de-recebimento")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-09-talao-de-ressalva")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-10-o-nome-dito-em-voz-alta")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-10-nota-de-guarda-da-saudacao-de-hideo")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-11-a-costura-que-nao-apagou-a-primeira")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-11-nota-de-reparo-da-capa-de-tecido")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-13-o-livro-que-saiu-da-prateleira")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-13-registro-de-saida-de-um-volume")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-14-o-livro-que-regressou-sem-testemunha")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-14-aditamento-de-devolucao-do-volume")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-23-a-caixa-que-nao-fechava")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-23-nota-de-guarda-da-caixa-de-nao")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-23-catalogo-caixa-de-papeis-de-nao")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-24-a-linha-do-livro-de-hospedes")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-25-carta-que-saiu-de-hakodate")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-26-a-bota-fora-do-caminho")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-26-nota-domestica-mudanca-da-bota")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-26-catalogo-bota-de-sota")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-29-a-folha-que-nao-saiu")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-29-apontamento-da-resposta-nao-postada")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-29-catalogo-rascunho-de-nao-para-sota")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-30-a-pagina-que-nao-foi-marcada")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-30-nota-de-observacao-da-pagina-dobrada")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-30-catalogo-marca-de-papel-entre-paginas")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-31-catalogo-folha-eu-espero")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-31-caderno-de-licoes-segunda-visita-marta")).toBe(true);
    expect(works.some((work) => work.id === "2026-12-31-a-palavra-que-marta-escolheu")).toBe(true);
    expect(works.some((work) => work.id === "2027-01-02-a-cadeira-que-nao-foi-ocupada")).toBe(true);
    expect(works.some((work) => work.id === "2027-01-02-bilhete-de-recusa-ao-almoco")).toBe(true);
    expect(works.some((work) => work.id === "2027-01-02-papel-dobrado-sem-assinatura")).toBe(true);
    expect(works.some((work) => work.id === "2026-10-15-a-colher-que-me-venceu")).toBe(true);
    expect(works.every(w => w.source === "fallback")).toBe(true);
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