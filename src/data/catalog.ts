/**
 * Catálogo editorial — SUGESTÕES de classificação feitas a partir da leitura
 * integral de cada manuscrito. Não altera os textos originais.
 * Será editável no painel administrativo (Etapa 3).
 */

export const GENRES = [
  "diário",
  "conto",
  "crônica",
  "carta",
  "documento",
  "poema",
  "confissão",
  "memória",
  "fragmento",
  "diálogo",
  "narrativa mitológica",
  "romance-mosaico",
  "fantasia histórica",
  "ficção literária",
  "ficção histórica",
  "arquivo-das-eras",
  "catálogo",
  "narrativa",
  "arquivo ficcional",
  "objeto",
] as const;

export const COLLECTIONS = [
  "Diários de Vespera",
  "Memórias de Vespera",
  "Dos arquivos da Casa",
  "O Bestiário · Livro Primeiro",
  "Dos arquivos pessoais de Vespera",
  "Fragmentos da Casa",
  "Ciclo das Inacabadas",
  "Arquivo das Eras",
  "Caderno das Travessias",
  "A primeira saída",
] as const;

export const THEMES = [
  "memória e esquecimento",
  "morte e luto",
  "amizade",
  "amor",
  "fé",
  "disfarces e identidade",
  "promessas",
  "a casa",
  "infância",
  "justiça",
  "memória",
  "luto",
  "documentos",
  "testemunho",
  "duas cronologias",
  "assinaturas",
  "dívidas",
  "recusa",
  "herança",
  "ofício",
  "fotografia",
  "família",
  "ausência",
  "trabalho",
  "voz",
  "cartas",
  "vida doméstica",
  "dívida",
  "reparação",
  "irmandade",
  "reconciliação incompleta",
  "costura",
  "tipografia",
  "racionamento",
  "provas materiais",
  "maternidade",
  "responsabilidade",
  "identidade",
  "correspondência",
  "autonomia",
  "letreiros",
  "endereço",
  "consentimento",
  "couro",
  "escassez",
  "memória material",
  "objetos e memória",
  "trabalho feminino",
  "negociação",
  "música",
  "escassez de papel",
  "imperfeição",
  "recital",
  "livros de poesia",
  "encadernação",
  "escolhas económicas",
  "intertextualidade literária",
  "cartografia",
  "trabalho portuário",
  "partida",
  "registro",
  "distância",
] as const;

export type WorkMeta = {
  genres: string[]; collection: string; themes: string[]; characters: string[];
  series?: { id: string; title: string; position?: number };
  standalone?: boolean;
  author?: string;
  image?: { src: string; alt: string; rights: "author-owned" };
};

const D = "Diários de Vespera", M = "Memórias de Vespera", F = "Fragmentos da Casa";

export const WORK_META: Record<string, WorkMeta> = {
  "2026-10-15-a-colher-que-me-venceu": { genres: ["crônica", "memória"], collection: D, themes: ["memória e esquecimento", "disfarces e identidade"], characters: ["vespera", "dona-ines", "o-reflexo"] },
  "2026-10-14-2359": { genres: ["diário", "diálogo"], collection: D, themes: ["disfarces e identidade", "infância"], characters: ["vespera", "o-reflexo", "a-menina-do-sapato-vermelho"] },
  "2026-10-14-1906": { genres: ["diário", "confissão"], collection: D, themes: ["memória e esquecimento", "morte e luto"], characters: ["vespera"] },
  "2026-10-14-1142": { genres: ["diário", "memória"], collection: D, themes: ["infância", "a casa"], characters: ["vespera", "a-menina-do-sapato-vermelho", "o-irmao"] },
  "2026-10-14-0317": { genres: ["diário", "narrativa mitológica"], collection: D, themes: ["morte e luto", "memória e esquecimento"], characters: ["vespera"] },
  "arquivo-o-demonio-errado-v1": { genres: ["memória", "conto"], collection: M, themes: ["amizade", "fé", "disfarces e identidade", "morte e luto"], characters: ["vespera", "padre-tomas", "malpherion", "a-irma"] },
  "arquivo-o-demonio-errado-v2": { genres: ["memória", "conto"], collection: M, themes: ["amizade", "fé", "disfarces e identidade", "morte e luto"], characters: ["vespera", "padre-tomas", "malpherion", "a-morte"] },
  "arquivo-santa-paciencia-padre-tomas-v1": { genres: ["memória", "conto"], collection: M, themes: ["amizade", "justiça", "fé"], characters: ["vespera", "padre-tomas", "dona-beatriz", "mateus"] },
  "arquivo-retorno-onze-meses-v1": { genres: ["fragmento", "memória"], collection: M, themes: ["amizade"], characters: ["vespera", "padre-tomas"] },
  "arquivo-cha-padre-tomas-v1": { genres: ["fragmento", "memória"], collection: M, themes: ["amizade"], characters: ["vespera", "padre-tomas"] },
  "azrakhel-o-demonio-que-veio-me-matar-v1": { genres: ["conto", "narrativa mitológica"], collection: "Dos arquivos da Casa", themes: ["memória e esquecimento", "promessas", "infância", "a casa"], characters: ["vespera", "azrakhel", "eva", "a-irma", "o-reflexo", "a-menina-do-sapato-vermelho"] },
  "bestiario-eithne-v1": { genres: ["memória", "conto"], collection: "O Bestiário · Livro Primeiro", themes: ["morte e luto", "amizade", "promessas"], characters: ["vespera", "eithne"] },
  "recuperado-sobre-a-primeira-vez-que-fui-expulsa-do-ceu": { genres: ["fragmento", "narrativa mitológica"], collection: "Dos arquivos pessoais de Vespera", themes: ["memória e esquecimento", "justiça"], characters: ["vespera", "aurelian", "iriel"] },
  "recuperado-a-mulher-que-colecionava-despedidas": { genres: ["diário", "memória"], collection: D, themes: ["morte e luto", "memória e esquecimento"], characters: ["vespera", "a-irma"] },
  "recuperado-uma-questao-de-etiqueta": { genres: ["diário", "crônica"], collection: D, themes: ["a casa"], characters: ["vespera", "azrakhel"] },
  "recuperado-a-segunda-vida-do-sapato-vermelho": { genres: ["diário", "memória"], collection: D, themes: ["infância", "memória e esquecimento"], characters: ["vespera", "a-menina-do-sapato-vermelho"] },
  "recuperado-carta-ao-homem-que-nao-me-amou": { genres: ["carta", "confissão"], collection: D, themes: ["amor", "morte e luto"], characters: ["vespera"] },
  "recuperado-o-espelho-pediu-desculpas": { genres: ["diário", "diálogo"], collection: D, themes: ["memória e esquecimento", "promessas", "disfarces e identidade"], characters: ["vespera", "o-reflexo"] },
  "recuperado-a-escolha-de-contar-minha-historia": { genres: ["diário", "confissão"], collection: D, themes: ["disfarces e identidade"], characters: ["vespera", "o-irmao"] },
  "recuperado-uma-casa-e-um-lar": { genres: ["fragmento"], collection: F, themes: ["a casa"], characters: ["vespera"] },
  "recuperado-sobre-a-beleza-e-o-porao": { genres: ["fragmento"], collection: F, themes: ["a casa"], characters: ["vespera"] },
  "recuperado-uma-xicara-de-cha": { genres: ["fragmento", "carta"], collection: F, themes: ["a casa"], characters: ["vespera"] },
  "recuperado-o-tapete-e-a-avo-de-azrakhel": { genres: ["fragmento", "carta"], collection: F, themes: ["a casa", "amor"], characters: ["vespera", "azrakhel"] },
  "recuperado-helena-e-o-marido-mortal": { genres: ["memória", "confissão"], collection: M, themes: ["amor", "disfarces e identidade", "morte e luto"], characters: ["vespera"] },
  "recuperado-a-taberna-infernal": { genres: ["memória", "crônica"], collection: M, themes: ["disfarces e identidade"], characters: ["vespera"] },
  "recuperado-dos-inconvenientes-de-possuir-uma-cauda": { genres: ["memória", "conto"], collection: M, themes: ["disfarces e identidade", "amor"], characters: ["vespera"] },
  "aldeia-o-vestido-vermelho-e-as-penas-do-bispo": { genres: ["conto", "memória"], collection: M, themes: ["fé", "justiça", "amizade"], characters: ["vespera", "padre-tomas", "dona-beatriz"] },
  "recuperado-sobre-a-primeira-vez-que-fui-expulsa-do-ceu-v2": { genres: ["narrativa mitológica", "memória"], collection: "Dos arquivos pessoais de Vespera", themes: ["memória e esquecimento", "justiça"], characters: ["vespera", "aurelian", "neria", "iriel"] },
  "aldeia-o-arcanjo-que-chegou-tarde-para-um-milagre-v1": { genres: ["conto", "memória"], collection: M, themes: ["amor", "fé", "amizade"], characters: ["vespera", "ithariel", "padre-tomas", "dona-beatriz", "mateus"] },
  "ithariel-a-primeira-vez-que-me-chamou-de-insuportavel-v1": { genres: ["memória", "conto"], collection: M, themes: ["amor"], characters: ["vespera", "ithariel"] },

  // Volume I — metadados dos 17 manuscritos; só personagens com ficha canônica recebem slug.
  "2026-10-21-o-inventario-das-coisas-que-ainda-funcionam": { genres: ["conto"], collection: "Ciclo das Inacabadas", themes: ["memória e esquecimento","promessas","disfarces e identidade"], characters: [] },
  "2026-10-22-o-recibo-que-nao-tinha-data": { genres: ["conto"], collection: "Ciclo das Inacabadas", themes: ["memória e esquecimento","promessas","disfarces e identidade"], characters: [] },
  "2026-10-23-a-prova-de-impressao": { genres: ["conto"], collection: "Ciclo das Inacabadas", themes: ["memória e esquecimento","promessas","justiça"], characters: [] },
  "2026-10-24-a-mulher-que-se-lembrava-de-duas-mortes": { genres: ["conto"], collection: "Ciclo das Inacabadas", themes: ["memória","luto","documentos","testemunho","duas cronologias"], characters: [] },
  "2026-10-25-o-homem-que-nunca-tirava-as-luvas": { genres: ["conto","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["testemunho","assinaturas","memória","dívidas","documentos","recusa"], characters: [] },
  "2026-10-26-a-costura-invisivel": { genres: ["conto","fantasia histórica"], collection: "Ciclo das Inacabadas", themes: ["herança","testemunho","ofício","memória"], characters: [] },
  "2026-10-27-a-mulher-que-guardou-o-negativo": { genres: ["conto","fantasia histórica","ficção literária"], collection: "Ciclo das Inacabadas", themes: ["fotografia","memória","família","testemunho","ausência"], characters: [] },
  "2026-10-28-o-lugar-onde-a-agua-ferve": { genres: ["conto","ficção histórica","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["família","trabalho","cartas","vida doméstica","dívida","reparação"], characters: [] },
  "2026-10-29-o-avesso-da-moldura": { genres: ["conto","ficção histórica","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["família","fotografia","memória","ausência","irmandade","reconciliação incompleta"], characters: [] },
  "2026-10-30-o-bolso-de-dentro": { genres: ["conto","ficção histórica","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["ofício","costura","tipografia","racionamento","provas materiais","maternidade","responsabilidade"], characters: [] },
  "2026-10-31-a-tinta-do-lado-de-fora": { genres: ["conto","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["identidade","ofício","correspondência","autonomia","família","letreiros","endereço"], characters: [] },
  "2026-10-31-a-carta-que-chegou-sem-pedir-licenca": { genres: ["conto","ficção histórica","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["cartas","maternidade","ausência","fotografia","consentimento"], characters: [] },
  "2026-11-01-o-couro-do-avental": { genres: ["conto","ficção histórica","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["ofício","couro","escassez","memória material","trabalho feminino","herança","negociação"], characters: [] },
  "2026-11-02-as-notas-que-ficaram-de-fora": { genres: ["conto","ficção histórica","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["música","tipografia","escassez de papel","maternidade","ofício","imperfeição","recital"], characters: [] },
  "2026-11-03-a-balanca-de-dois-pratos": { genres: ["conto","ficção histórica","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["livros de poesia","encadernação","memória material","trabalho","escolhas económicas","intertextualidade literária"], characters: [] },
  "2026-11-09-a-rua-que-cabia-na-margem": { genres: ["conto","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["cartografia","testemunho","memória","ausência","justiça"], characters: ["vespera"] },
  "2026-11-15-o-endereco-no-verso": { genres: ["conto","romance-mosaico"], collection: "Ciclo das Inacabadas", themes: ["correspondência","autonomia","família","trabalho","distância"], characters: [] },

  "2026-11-23-a-feira-nao-perguntou-meu-nome": { genres: ["conto", "ficção histórica", "romance-mosaico"], collection: "A primeira saída", themes: ["infância", "autonomia", "identidade", "memória e esquecimento"], characters: ["a-menina-do-sapato-vermelho", "vespera", "o-irmao"], series: { id: "primeira-saida", title: "A primeira saída", position: 1 }, author: "A menina do sapato vermelho" },
  "2026-11-23-nota-da-banca-de-papelaria": { genres: ["fragmento", "ficção literária", "romance-mosaico"], collection: "A primeira saída", themes: ["documentos", "testemunho", "infância", "identidade", "memória material"], characters: ["a-menina-do-sapato-vermelho"], series: { id: "primeira-saida", title: "A primeira saída", position: 2 } },

  "2026-11-27-o-som-que-ficou-na-margem": { genres: ["conto","memória","romance-mosaico"], collection: "O Bestiário · Livro Primeiro", themes: ["família","voz","memória","distância","testemunho"], characters: ["eithne"] },
  "2026-11-27-correcao-a-margem": { genres: ["documento","fragmento"], collection: "O Bestiário · Livro Primeiro", themes: ["documentos","testemunho","voz","distância","memória material"], characters: ["eithne"] },

  "2026-11-28-a-letra-de-hideo": { genres: ["conto", "arquivo-das-eras"], collection: "Arquivo das Eras", themes: ["trabalho portuário", "família", "registro", "distância"], characters: ["Nao Sakamoto", "Hideo", "mulher de Hideo", "filha de Hideo"], series: { id: "caderno-das-travessias", title: "Caderno das Travessias", position: 4 }, author: "Vespera Aeternum" },
  "2026-11-28-folha-de-treino-de-hideo": { genres: ["documento", "fragmento"], collection: "Arquivo das Eras", themes: ["documentos", "testemunho", "família", "ofício", "memória material"], characters: ["Nao Sakamoto", "Hideo", "mulher de Hideo", "filha de Hideo"], series: { id: "caderno-das-travessias", title: "Caderno das Travessias", position: 5 }, author: "Hideo" },

  "2026-11-29-o-voo-que-deixei-em-branco": { genres: ["conto", "memória", "romance-mosaico"], collection: "A primeira saída", themes: ["família", "memória material", "identidade", "autonomia", "maternidade"], characters: ["a-menina-do-sapato-vermelho"], series: { id: "primeira-saida", title: "A primeira saída", position: 3 }, author: "Filha da menina do sapato vermelho" },
  "2026-11-29-folha-do-caderno-azul": { genres: ["documento", "fragmento", "romance-mosaico"], collection: "A primeira saída", themes: ["documentos", "testemunho", "família", "memória material", "identidade"], characters: ["a-menina-do-sapato-vermelho"], series: { id: "primeira-saida", title: "A primeira saída", position: 4 }, author: "Filha da menina do sapato vermelho" },

  "2026-12-01-a-altura-das-camisas": { genres: ["conto", "ficção literária", "romance-mosaico"], collection: M, themes: ["trabalho feminino", "trabalho", "família", "infância", "reparação", "memória material"], characters: ["mateus", "padre-tomas", "ithariel", "mãe de Mateus"] },
  "2026-12-01-apontamento-do-caderno-da-lavadeira": { genres: ["documento", "fragmento", "romance-mosaico"], collection: F, themes: ["documentos", "trabalho feminino", "testemunho", "memória material", "família"], characters: ["mateus", "mãe de Mateus"] },

  "2026-12-03-a-palavra-que-nao-era-promessa": { genres: ["conto", "ficção literária", "romance-mosaico"], collection: M, themes: ["leitura", "promessas", "autonomia", "trabalho feminino", "memória material"], characters: ["cecilia-lobo", "marta"] },
  "2026-12-03-folha-de-leitura-de-cecilia": { genres: ["documento", "fragmento", "romance-mosaico"], collection: F, themes: ["documentos", "leitura", "testemunho", "memória material"], characters: ["cecilia-lobo", "marta"], author: "Cecília Lobo" },


  "2026-12-23-a-caixa-que-nao-fechava": { genres: ["conto","ficção histórica","romance-mosaico"], collection: "Arquivo das Eras", themes: ["família","correspondência","custódia","prova e registro","vida doméstica","trabalho"], characters: ["Nao Sakamoto","mãe de Nao"], series: { id: "caderno-das-travessias", title: "Caderno das Travessias", position: 18 }, author: "Nao Sakamoto" },
  "2026-12-23-nota-de-guarda-da-caixa-de-nao": { genres: ["documento","arquivo-das-eras"], collection: "Arquivo das Eras", themes: ["documentos","guarda doméstica","proveniência","limites documentais","família"], characters: ["Nao Sakamoto","mãe de Nao"], series: { id: "caderno-das-travessias", title: "Caderno das Travessias", position: 19 }, author: "Arquivo de Vespera Aeternum" },
  "2026-12-23-catalogo-caixa-de-papeis-de-nao": { genres: ["catálogo","documento","arquivo-das-eras"], collection: "Arquivo das Eras", themes: ["memória material","custódia","papéis de trabalho","documentos"], characters: ["Nao Sakamoto"], series: { id: "caderno-das-travessias", title: "Caderno das Travessias", position: 20 }, author: "Arquivo de Vespera Aeternum" },

};
