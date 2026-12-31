<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Works are validated and read live from GitHub via `src/lib/works.ts`; the bundled dated snapshot is used only on failure, never merged over live content, to preserve availability without overriding manuscripts.
- Author-declared remote metadata takes precedence over local editorial suggestions; book order uses approved IDs in `src/data/reading-order.ts`, otherwise a neutral title index and explicit series positions, to avoid fabricating canon.
- Reusable `Manuscript` renders original paragraphs verbatim and only declared author-owned images; a Vespera signature requires her presence or explicit authorship, so independent stories are not attributed to her.
- Editorial metadata lives in `src/data/` (catalog = genres/collection/themes keyed by work id; `characters.ts` = index and provisional character sheets; `bestiary-fallback.json` = complete dossiers mirrored from the canonical literary repository; `atlas.ts` = maps/places). It never copies manuscript text beyond literal quotes, so it can move to the admin DB in phase 3.
- Reader sheet look varies by genre via `src/components/vespera/Signature.tsx` (visual only; manuscript content untouched).
- Reader paper tones and ruling are CSS tokens; calligraphy is loaded in the root font stylesheet, keeping visual changes separate from manuscript content.
- Reader neighbor selection is centralized in `readerNavigation`; `BookNavigation` renders the same book controls above and below the manuscript, preserving chronology and keeping index positions out of literary metadata.
- Universe chronology and approved reading order come only from the literary repo's editorial/indice-romance-mosaico.json via `src/lib/editorial.ts` (minimal fallback in `src/data/editorial-fallback.json`); never derive it from publication dates.

## Prioridade visual da página inicial
- A composição aprovada é a do commit 5a038b8 ("Reforged Vespera home page"): cabeçalho vinho quase negro, monograma botânico dourado, índice lateral delicado e manuscrito/pergaminho como protagonista desde o início.
- Não reintroduzir hero fotográfico de tela inteira, grade de cards protagonista ou visual genérico de blog.
- A Constellation é uma seção secundária, depois do manuscrito e da lista de outros manuscritos; não substitui a leitura tradicional.
- Preservar responsividade, foco visível e respeito a prefers-reduced-motion.

## Integridade de dados e do Atlas
- Manter `src/data/bestiary-fallback.json` sincronizado com `bestiario.json` do repositório literário; apenas registros abertos em `entries` recebem dossiê completo, enquanto `mentions` permanecem menções.
- Manter `src/data/atlas-fallback.json` sincronizado com `atlas.json`; `src/lib/atlas-canon.ts` enriquece a geometria ilustrativa do React com imagens, história, leis, habitantes, referências e fontes históricas, sem inventar rotas ou mapas internos. O Jardim das Coisas Esquecidas usa o marcador preexistente entre:jardim; sua posição é simbólica e não cria coordenadas.
- Manter src/data/entries-fallback.json sincronizado com o arquivo canônico entries.json (124 obras em 29/12/2026; 75 cronológicas e 49 sem posição cronológica); a cópia local só é usada quando a leitura remota falha.
- Manter src/data/editorial-fallback.json sincronizado com editorial/indice-romance-mosaico.json (19 capítulos, 75 itens cronológicos e 49 sem posição cronológica em 29/12/2026).
- O catálogo de filtros deve incluir todos os gêneros, coleções e temas declarados no arquivo canônico; novas coleções precisam ser navegáveis na Bibliotheca.
- `related_entries` é vínculo editorial explícito: os IDs devem existir em `entries.json`, o leitor respeita relações nos dois sentidos e a semelhança de personagens é apenas um complemento.
- O prerender estático usa snapshots locais sincronizados; o navegador atualiza os dados a partir do repositório canônico após a hidratação. Não introduzir espera de rede por manuscrito durante o build.
- `src/server.ts` deve delegar a `handler.fetch(request, opts)` de `@tanstack/react-start/server-entry` dentro de `createServerEntry`; não usar a assinatura antiga `(request, env, ctx)` nem importação dinâmica do handler. O prerender depende do contrato `ServerEntry` do TanStack Start 1.168+.
- O Atlas distingue documentado, menção e provisório. Não inventar geografia, leis, habitantes, habilidades ou portais; uma conexão inferida deve permanecer identificada como inferida.
- A Umbra é responsabilidade de Vespera na distinção/relação com a realidade física; o Sonhar é domínio reconhecido. As geografias internas continuam em aberto.

## Sincronização e publicação
- Confirmar explicitamente que cada commit do workspace Lovable chegou ao repositório GitHub e que o deploy público corresponde ao commit esperado. Preview, commit e produção são estados distintos.

- A primeira saída tem quatro posições editoriais: a memória da Feira de São Joaquim, a nota ficcional da banca, o relato da filha no retorno adulto e a folha do caderno azul. As duas últimas não recebem data do universo nem rota; a ficha do Jardim permanece simbólica.

## Continuidade da aldeia de padre Tomás — 1º de dezembro de 2026
- O arquivo canônico contém 69 obras, 19 capítulos aprovados, 30 registros cronológicos e 39 sem posição cronológica. O novo arco `mateus-e-a-lavadeira` relaciona o relato da enchente, a perspectiva doméstica da mãe de Mateus e o apontamento do caderno de serviços.
- A mãe permanece sem nome, a casa sem endereço e o período interno sem data precisa. A ficha da aldeia corrige o total da enchente para sete famílias conforme a correção expressa no manuscrito e recebe as duas novas referências; não foi criado marcador.
- Manter os fallbacks de entradas, índice e Atlas sincronizados com o repositório literário. Bestiário e geometria do Atlas não recebem novas entidades por este ciclo.


## Política editorial de versões — 26 de dezembro de 2026

- O índice principal apresenta somente a versão atual de cada obra. Edições anteriores não aparecem como publicações independentes no índice.
- Ao final da versão atual, incluir uma seção discreta **Histórico de versões**, com links para cada edição anterior identificada por versão e data quando disponíveis.
- Cada link abre uma página própria com o texto integral, exato e preservado daquela edição. A página antiga identifica discretamente que é uma versão anterior e oferece caminho para a versão atual.
- Nunca substituir uma edição antiga por resumo, changelog ou texto reescrito. Preservar o conteúdo integral e a proveniência.
- Quando houver versões anteriores e isso combinar com a obra, Véspera pode acrescentar uma nota marginal lúdica: lembra um detalhe de modo diferente, admite que sua memória talvez não seja a melhor testemunha e escolhe a versão que considera mais coerente com os registros. A observação é uma lembrança subjetiva, não prova nem correção automática do cânone. Não inventar uma presença de Véspera numa cena em que ela não foi testemunha; não forçar a nota em todo texto.
- A ordem editorial dessas páginas não altera a cronologia do universo. A memória de Véspera não autoriza apagar nem reescrever versões preservadas.

## Estado sincronizado do arquivo — 26 de dezembro de 2026

- 130 obras no arquivo canônico; 77 itens cronológicos; 53 sem posição cronológica; 19 capítulos aprovados do Volume I.
- Ciclo de 29/12/2026: posições editoriais 33–35 do Caderno das Travessias registram a resposta de Nao a Sōta como rascunho, documento de guarda e ficha catalográfica. A postagem não é confirmada.
- Caderno das Travessias: posições editoriais 24–29 integradas para os ciclos de 25 e 26 de dezembro de 2026.
- O ZIP vespera-aeternum-blog-github-2026-12-26-f5d2ddb.zip continua sendo a base frontend desta etapa. Alterações posteriores do projeto Lovable que acrescentam editor, Supabase e migrations não devem ser incorporadas nesta etapa.
- A funcionalidade de histórico de versões descrita acima permanece requisito editorial; sua renderização no leitor ainda precisa ser implementada e validada.

- Ciclo de 31/12/2026: Cecília em Braga, posição editorial 3–5; Marta retorna em 12/01/1899, escolhe «espera» e escreve «Eu espero». Não se presume matrícula, continuidade de aulas ou autoria da primeira frase.
