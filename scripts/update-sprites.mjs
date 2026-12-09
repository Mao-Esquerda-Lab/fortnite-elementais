#!/usr/bin/env node
// Detecta Sprites novos e os acrescenta em data/elementals-auto.js (só
// adiciona, nunca remove). Roda diariamente no GitHub Actions
// (.github/workflows/update-sprites.yml).
//
// FONTES DOS SPRITES (mudou em 08/dez/2026):
//   Fortnite Wiki (Fandom) — ÚNICA fonte, desde 08/dez/2026. Lista nome e
//   raridade de cada Sprite na mesma página ("Sprites"), via wikitext
//   (api.php). Trocou do IGN (fonte principal até então) porque o IGN
//   passou a bloquear pedidos automatizados nesta página específica (HTTP
//   403, mesmo vindo do IP do próprio GitHub Actions com User-Agent de
//   navegador — confirmado em 08/dez/2026 rodando a Action de verdade duas
//   vezes seguidas; a mesma URL abria normal num navegador real). A Fandom
//   também tem um WAF que bloqueia IPs de datacenter/CI às vezes (ver
//   `fetchWikitext`), mas até aqui só tinha dado problema pra buscar
//   IMAGEM (scripts/check-images.mjs), nunca pra esta chamada de wikitext —
//   se isso mudar, o scraper falha fail-closed e avisa, sem corromper nada.
//   Essa troca PERDEU duas coisas que só o IGN tinha: a seção "Unreleased
//   Sprites List" (Sprite anunciado mas ainda não lançado entrava com selo
//   "Em breve" sozinho — agora entra como lançado normal, sem querer) e a
//   detecção automática de variante travada (`lockedVariants`) liberada
//   (agora só por curadoria manual, como já foi feito pro Dourado/Fora do
//   Tempo antes desta troca). Também perdeu a extração de arte das
//   variantes (CDN do IGN) — sem efeito prático: a temporada atual já usa
//   arte local em img/sprites/ pros Sprites novos.
//
// FONTE DOS CÓDIGOS: continua sendo o wiki do IGN (IGN_CODES_URL) — essa
// página não foi afetada, segue respondendo normal.
//
// Uso:
//   node scripts/update-sprites.mjs                     # busca as páginas reais
//   node scripts/update-sprites.mjs --fixture x.txt     # usa wikitext local
//
// Sai com código != 0 quando a fonte principal não pôde ser lida ou o parse
// parece quebrado — nesses casos NADA é escrito (fail-closed).

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const MANUAL_FILE = join(ROOT, "data", "elementals.js");
const AUTO_FILE = join(ROOT, "data", "elementals-auto.js");
const CODES_MANUAL_FILE = join(ROOT, "data", "cheat-codes.js");
const CODES_AUTO_FILE = join(ROOT, "data", "cheat-codes-auto.js");

// O WAF da Fandom bloqueia clientes "não navegador" (ver pages.yml).
const UA =
  "Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0";

const PAGE = "Sprites";
const API_URL = `https://fortnite.fandom.com/api.php?action=parse&page=${PAGE}&prop=wikitext&format=json`;
const RAW_URL = `https://fortnite.fandom.com/wiki/${PAGE}?action=raw`;

// Página dos códigos do Painel de Admin — continua no IGN (não afetada).
// Ao virar a temporada, confira se ela continua sendo a lista da temporada
// corrente.
const IGN_CODES_URL =
  "https://www.ign.com/wikis/fortnite/" +
  "All_Admin_Panel_Lobby_Hack_Codes_For_Free_Rewards";

// O app cobre apenas Sprites do Chapter 7 em diante.
const MIN_CHAPTER = 7;

// Sprites confirmados como de capítulos anteriores (fora do escopo do app),
// citados na página sem contexto de capítulo detectável. Remova daqui se
// algum deles ganhar uma versão do Chapter 7+.
const EXCLUDED_SPRITES = [
  "Dash Sprite",
  "Superman Sprite",
  // Sprites da Temporada 5 (Treasure Hunters), removidos a pedido do
  // usuário em 06/dez/2026 (virada para a Fortnite Infinite, Chapter 8
  // Season 1). Igual às exclusões abaixo: a wiki continua listando-os como
  // catálogo histórico, então sem isto o scraper os "readicionaria".
  "Halfpeel'd Sprite",
  "Re-Pete Sprite",
  "Barry O'Fish Sprite",
  "Wayfinder Sprite",
  "Kelper Sprite",
  "Exmarks Sprite",
  "Chester Sprite",
  "Lil' Squibbly Sprite",
  "Lil' Flacko Sprite",
  "Plundarrgh Sprite",
  "Sweet Dreams Sprite",
  "Transponder Snail Sprite",
  "Lil' Uzi Vert Jr. Sprite",
  "Sir Oscar the Second Sprite",
  "Mini Miku Sprite",
  "Squiplash Sprite",
  "Zee Sprite",
  // Sprites da Temporada 4 (Override), removidos a pedido do usuário em
  // 01/nov/2026 (virada para a Temporada 5, Treasure Hunters).
  "8-Bit Sprite",
  "Adventure Sprite",
  "Bush Sprite",
  "Jonesy Sprite",
  "Onigiri Sprite",
  "Storm Scout Sprite",
  "Overshield Sprite",
  "Mega Man Sprite",
  "Sonic Sprite",
  "Tails Sprite",
  "Shadow Sprite",
  "Killswitch Sprite",
  "Jackrabbit Sprite",
  "X-Ray Sprite",
  "Crown Sprite",
  "Klombo Sprite",
  "Blinky Sprite",
  "Crash Bandicoot Sprite",
  "Pond Sprite",
  "Morgana Sprite",
  "Birthday Sprite",
  "Dumpster Dive Sprite",
  "Vampire Sprite",
  "The Deer Sprite",
  "Spooky Dash Sprite",
  "Honey Sprite",
  "One Wish Willow Sprite",
  // Sprites de temporadas anteriores à 4 (Override), removidos do app a
  // pedido do usuário em 20/ago/2026 — o app cobre só a temporada atual.
  // A wiki continua listando-os (é um catálogo histórico), então sem essa
  // exclusão o scraper tentaria "readicioná-los" como se fossem novos.
  // Water/Ghost/Peeky Peely/Air/Seven/Aura/Zero Point SAÍRAM desta lista em
  // 06/dez/2026: voltaram de verdade na Fortnite Infinite (confirmado pela
  // Epic) e foram adicionados de volta em data/elementals.js com a
  // variante Unvaulted.
  "Earth Sprite",
  "Fire Sprite",
  "Fishy Sprite",
  "Duck Sprite",
  "Demon Sprite",
  "King Sprite",
  "Striker Sprite",
  "Dream Sprite",
  "Punk Sprite",
  "Boss Sprite",
  "Lootin' Llama Sprite",
  "Burnt Peanut",
  "Grim Sprite",
  "Batman Sprite",
  "Pollo Sprite",
  "Vini Jr. Sprite",
  "Ironmouse Sprite",
  "John Wick Sprite",
];

// Prefixos de variantes: "Gold Water Sprite" não é um Sprite novo.
const VARIANT_PREFIXES = [
  "Base",
  "Gold",
  // Variante exclusiva da Temporada 4 — sem isto, "Cheat Master Klombo
  // Sprite" entraria como se fosse um Sprite novo.
  "Cheat Master",
  "Gummy",
  "Galaxy",
  "Gem",
  "Holofoil",
  "Cube",
  "Quack",
  "Rift",
  // Nova variante, aparecendo aos poucos por Sprite desde 03/set/2026 — sem
  // isto, "Loot Hacker Klombo Sprite" entraria como se fosse um Sprite novo.
  "Loot Hacker",
  // Variante nova, detectada em 17/set/2026: sem isto, "Bounty Hunter Klombo
  // Sprite" (e o resto dos 15 Sprites já lançados) entrava como Sprite novo
  // de uma vez só, estourava MAX_NEW_PER_RUN e abortava a execução inteira
  // (fail-closed) — por isso nenhum Sprite novo de verdade entrava havia
  // dias, mesmo com Blinky/Crash Bandicoot já lançados no jogo.
  "Bounty Hunter",
  // Variante da Fortnite Infinite (Chapter 8 Season 1, desde 06/dez/2026):
  // "Infinite Fin Sprite" não é um Sprite novo. "Unvaulted" NÃO entra aqui:
  // não é prefixo de variante, é só o nome do evento de volta dos Sprites
  // antigos (ver comentário em data/elementals.js).
  "Infinite",
  // Variante extra só do Nox, não confirmada pela Epic (ver `lockedVariants`
  // em data/elementals.js) — "Out of Time Nox Sprite".
  "Out of Time",
];

const RARITIES = ["Mythic", "Legendary", "Epic", "Rare"];

// Custos (invocação / variantes) por raridade, iguais aos da lista manual.
// Mesma tabela de data/elementals.js (Temporada 5). Atualizada em
// 09/nov/2026 — estava com os valores antigos da Temporada 4 (detectado
// quando um Sprite novo com raridade conhecida teria herdado o custo
// errado; "Unknown" nunca bate em COSTS, então isso não quebrava nada
// visivelmente, só ficava esperando acontecer).
const COSTS = {
  Rare: { dust: 100, variantCost: 2700 },
  Epic: { dust: 2700, variantCost: 4000 },
  Legendary: { dust: 4500, variantCost: 6750 },
  Mythic: { dust: 6750, variantCost: 10000 },
};

// Se o parse "encontrar" mais novidades que isso de uma vez, é quase certo
// que o formato da página mudou e o parser quebrou — aborta sem escrever.
const MAX_NEW_PER_RUN = 10;

// Piso de sanidade pros Sprites: se a página devolver menos que isso, é
// quase certo que é uma página de erro/bloqueio, não o catálogo de
// verdade — aborta sem escrever. Achado em 09/dez/2026: rodando a Action
// de verdade contra a Fandom de verdade, ela respondeu só com os 7
// Sprites que retornam (bem documentados há anos) e ainda não tinha
// nenhum dos 10 novos da Infinite (lançados há poucos dias, a wiki
// comunitária ainda não tinha catalogado) — um valor baixo o bastante pra
// não travar nesse caso real, mas que ainda pega página vazia/quebrada.
const MIN_SPRITES_ON_PAGE = 5;

// Travas da lista de códigos. Marcar como expirado é a única operação que
// "tira" algo do app, então ela é a mais desconfiada das duas: se a página
// vier com poucos códigos (parse quebrado, página de erro) ou se muitos
// sumirem de uma vez, nada é escrito.
const MIN_CODES_ON_PAGE = 8;
const MAX_EXPIRED_PER_RUN = 5;

async function fetchWikitext() {
  const attempts = [
    async () => {
      const res = await fetch(API_URL, { headers: { "User-Agent": UA } });
      if (!res.ok) throw new Error(`api.php HTTP ${res.status}`);
      const data = await res.json();
      const text = data?.parse?.wikitext?.["*"];
      if (!text) throw new Error("api.php sem wikitext na resposta");
      return text;
    },
    async () => {
      const res = await fetch(RAW_URL, { headers: { "User-Agent": UA } });
      if (!res.ok) throw new Error(`action=raw HTTP ${res.status}`);
      return res.text();
    },
  ];

  let lastError;
  for (const attempt of attempts) {
    try {
      return await attempt();
    } catch (err) {
      lastError = err;
      console.warn(`Tentativa de download falhou: ${err.message}`);
    }
  }
  throw new Error(`Não consegui baixar a página ${PAGE}: ${lastError.message}`);
}

// O HTML do wiki chega escapado dentro do payload JSON do Next.js do IGN,
// e o texto visível por baixo ainda traz entidades HTML de verdade (ex.:
// "Halfpeel&apos;d Sprite", "Barry O&#x27;Fish Sprite") — sem decodificá-las
// aqui, nomes com apóstrofo batem duas vezes (uma por variante de entidade)
// e nunca igualam o `wikiName` literal ("Halfpeel'd Sprite") de
// data/elementals.js, derrubando o scraper em "Parse suspeito" mesmo com a
// URL certa (detectado em 04/nov/2026, Temporada 5 — a 4 não tinha Sprite
// com apóstrofo no nome, por isso nunca apareceu antes). `unescapeEntities`
// (definida mais abaixo, usada pelos códigos) já resolve isso.
const unescapeIgn = (raw) =>
  unescapeEntities(
    raw
      .replace(/\\u003c/g, "<")
      .replace(/\\u003e/g, ">")
      .replace(/\\u0026/g, "&")
      .replace(/\\"/g, '"')
      .replace(/\\n/g, "\n")
  );

// Avalia os arquivos de dados do app (JS puro e autossuficiente) para obter
// a lista atual de Sprites conhecidos.
function loadKnownElementals() {
  const manual = readFileSync(MANUAL_FILE, "utf8");
  const auto = readFileSync(AUTO_FILE, "utf8");
  return new Function(`${manual}\n${auto}\n;return ELEMENTALS;`)();
}

// Lê só a declaração "const NOME = [...]" de um arquivo gerado, sem rodar o
// resto do script — que anexa a lista principal e MUTA os objetos (calcula
// `image`/`variants`/`expired`). Reaproveitar esse resultado como base do
// próximo `entries` gravaria esses campos computados como se fossem dado
// real (ex.: `image: ""`, `variants: []`, travados por causa dos stubs).
function readGeneratedArray(source, varName) {
  const marker = `const ${varName} = `;
  const start = source.indexOf(marker);
  if (start === -1) return [];
  const arrayStart = start + marker.length;
  let depth = 0;
  let inString = false;
  let escaped = false;
  let end = -1;
  for (let i = arrayStart; i < source.length; i++) {
    const ch = source[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') inString = true;
    else if (ch === "[") depth++;
    else if (ch === "]") {
      depth--;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  return end === -1 ? [] : new Function(`return ${source.slice(arrayStart, end)};`)();
}

function loadAutoEntries() {
  const auto = readFileSync(AUTO_FILE, "utf8");
  return readGeneratedArray(auto, "AUTO_ELEMENTALS");
}

const startsWithVariant = (name) =>
  VARIANT_PREFIXES.some((p) => name === p || name.startsWith(`${p} `));

// Extrai os nomes "X Sprite" citados na página (links, templates e arquivos),
// junto com a raridade encontrada na mesma linha, quando houver.
// Só aceita Sprites do Chapter >= MIN_CHAPTER: o capítulo vem da subpágina
// do link ([[X Sprite/Chapter 6|...]]) ou, na falta dela, do heading de
// seção mais recente que cite um capítulo. Sem contexto nenhum, aceita.
function parseSprites(wikitext) {
  const found = new Map(); // nome -> raridade | null

  // ":" fora das classes evita capturar prefixos como "File:".
  // O grupo 2 do padrão de link é a subpágina (ex.: "Chapter 7").
  const linkPattern =
    /\[\[([A-Z][^[\]|#/{}:\n]*? Sprite)(?:\/([^[\]|]*))?(?:\|[^[\]]*)?\]\]/g;
  const otherPatterns = [
    // {{Item|Water Sprite|...}} e afins
    /\{\{[^{}|]*\|\s*([A-Z][^{}|=:\n]*? Sprite)\s*[|}]/g,
    // File:Water Sprite - Item - Fortnite.png
    /([A-Z][^[\]{}|=:\n]*? Sprite) - Item - Fortnite\.(?:png|webp|jpg)/g,
  ];

  const chapterOf = (text) => {
    const m = text && text.match(/Chapter\s*(\d+)/i);
    return m ? Number(m[1]) : null;
  };

  let sectionChapter = null; // último heading que citou um capítulo

  for (const line of wikitext.split("\n")) {
    const heading = line.match(/^=+\s*(.+?)\s*=+\s*$/);
    if (heading) {
      const chapter = chapterOf(heading[1]);
      if (chapter !== null) sectionChapter = chapter;
      continue;
    }

    const rarity =
      RARITIES.find((r) => new RegExp(`\\b${r}\\b`, "i").test(line)) || null;

    const add = (rawName, explicitChapter) => {
      const name = rawName.trim();
      if (startsWithVariant(name)) return;
      if (EXCLUDED_SPRITES.includes(name)) return;
      const chapter = explicitChapter ?? sectionChapter;
      if (chapter !== null && chapter < MIN_CHAPTER) return;
      if (!found.has(name) || (rarity && !found.get(name))) {
        found.set(name, rarity);
      }
    };

    linkPattern.lastIndex = 0;
    for (const match of line.matchAll(linkPattern)) {
      add(match[1], chapterOf(match[2]));
    }
    for (const pattern of otherPatterns) {
      pattern.lastIndex = 0;
      for (const match of line.matchAll(pattern)) {
        add(match[1], null);
      }
    }
  }
  return found;
}

// ---- Códigos do Painel de Admin (segunda fonte, mesma página-mãe) ----

async function fetchIgnCodesHtml() {
  const res = await fetch(IGN_CODES_URL, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`IGN (códigos) HTTP ${res.status}`);
  return res.text();
}

// O HTML do IGN traz entidades numéricas (&#x2022; nos bullets) que o
// replace de tags sozinho não resolve.
const unescapeEntities = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

// Extrai as linhas de texto "limpas" de uma célula da tabela (tags viram
// quebra de linha, entidades são resolvidas, linhas em branco somem).
const cellLines = (cell) =>
  unescapeEntities(cell.replace(/<[^>]+>/g, "\n"))
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

// Cada código ocupa duas linhas da tabela: a primeira traz o código dentro
// de <checkbox copyable="true">, a segunda tem o rótulo "Reward" (perdeu o
// ":" em 09/set/2026) e a recompensa. Sem o atributo copyable, o <checkbox>
// é só um nome de recompensa (ex.: um Sprite ganho), não código.
const CODE_ROW = /<checkbox copyable="true"[^>]*>([^<]+)<\/checkbox>/;
const REWARD_ROW =
  /class="gh-blue-cell"[^>]*>\s*Reward\s*:?\s*<[\s\S]*?<td[^>]*>([\s\S]*?)<\/td>/;

// Devolve Map: id -> { code, isNew, note, reward }.
function parseIgnCodes(rawHtml) {
  const html = unescapeIgn(rawHtml);
  const found = new Map();

  const rows = [...html.matchAll(/<tr>(.*?)<\/tr>/gs)].map((m) => m[1]);
  for (let i = 0; i < rows.length; i++) {
    const codeMatch = rows[i].match(CODE_ROW);
    if (!codeMatch) continue;

    const code = codeMatch[1].trim();
    // Os códigos do jogo são alfanuméricos; qualquer outra coisa é texto
    // solto que não deve virar entrada.
    if (!/^[A-Za-z0-9]{4,32}$/.test(code)) continue;

    const id = slug(code);
    // A página renderiza a mesma tabela duas vezes; vale a primeira.
    if (found.has(id)) continue;

    const rewardMatch = (rows[i + 1] || "").match(REWARD_ROW);
    if (!rewardMatch) continue;
    const right = cellLines(rewardMatch[1]);
    if (!right.length) continue;

    found.set(id, {
      code,
      isNew: /NEW CODE/i.test(rows[i]),
      note: null,
      // Recompensas com mais de um item vêm em bullets separados.
      reward: right.map((line) => line.replace(/^•\s*/, "")).join(" e "),
    });
  }
  return found;
}

function loadKnownCodes() {
  const manual = readFileSync(CODES_MANUAL_FILE, "utf8");
  let auto = "";
  try {
    auto = readFileSync(CODES_AUTO_FILE, "utf8");
  } catch {
    // Primeira execução: o arquivo automático ainda não existe.
  }
  return new Function(`${manual}\n${auto}\n;return CHEAT_CODES;`)();
}

function loadAutoCodes() {
  let auto = "";
  try {
    auto = readFileSync(CODES_AUTO_FILE, "utf8");
  } catch {
    return [];
  }
  return readGeneratedArray(auto, "AUTO_CHEAT_CODES");
}

// Código novo entra sem tradução: o texto em PT repete o inglês até alguém
// curar, do mesmo jeito que Sprite novo entra com "ainda não revelada".
function makeCodeEntry(id, info, today) {
  const entry = {
    id,
    code: info.code,
    autoAdded: today,
    reward: { pt: info.reward, en: info.reward },
    untranslated: true,
  };
  if (info.isNew) entry.isNew = true;
  if (info.note) entry.note = { pt: info.note, en: info.note };
  return entry;
}

function writeCodesAutoFile(entries, expiredIds) {
  const content = `// ARQUIVO GERADO AUTOMATICAMENTE — não edite à mão.
// Gerado por scripts/update-sprites.mjs (workflow update-sprites.yml), que
// lê a página de códigos do Painel de Admin no wiki do IGN todo dia.
//
// AUTO_CHEAT_CODES: códigos que ainda não estão em data/cheat-codes.js.
// Entram com a recompensa em inglês nos dois idiomas (untranslated: true)
// até serem curados — para curar, MOVA a entrada para data/cheat-codes.js
// traduzindo o texto: o gerador pula o que já está na lista manual e a
// cópia daqui some na próxima execução.
//
// AUTO_EXPIRED_CODES: ids que o IGN deixou de listar. Ficam visíveis no app
// marcados como expirados, em vez de sumirem — assim dá para saber que não
// adianta mais tentar. Se um código voltar à página, sai desta lista sozinho.
//
// Ordem: os mais novos ficam no COMEÇO de AUTO_CHEAT_CODES (mesma regra de
// data/cheat-codes.js). Por não terem sido curados ainda, são a coisa mais
// recente que o app conhece — por isso entram no início de CHEAT_CODES, na
// frente até da lista manual, em vez de no fim: assim aparecem sempre no
// topo da tabela, não enterrados atrás de códigos antigos.
const AUTO_CHEAT_CODES = ${JSON.stringify(entries, null, 2)};

const AUTO_EXPIRED_CODES = ${JSON.stringify(expiredIds, null, 2)};

CHEAT_CODES.unshift(
  ...AUTO_CHEAT_CODES.filter((c) => !CHEAT_CODES.some((x) => x.id === c.id))
);

// Reatribui sempre (e não só marca): um código que reaparecer na página sai
// da lista de expirados e volta a valer.
const AUTO_EXPIRED_SET = new Set(AUTO_EXPIRED_CODES);
CHEAT_CODES.forEach((c) => {
  c.expired = AUTO_EXPIRED_SET.has(c.id);
});
`;
  writeFileSync(CODES_AUTO_FILE, content);
}

// Devolve o resumo do que mudou (ou null quando nada muda), já tendo
// escrito o arquivo. Erros de rede/parse sobem para quem chama.
async function updateCodes(fixtureHtml, today) {
  const html = fixtureHtml ?? (await fetchIgnCodesHtml());
  const parsed = parseIgnCodes(html);
  console.log(`Códigos citados no IGN: ${parsed.size}`);

  // Fail-closed 1: página curta demais é parse quebrado ou página de erro.
  if (parsed.size < MIN_CODES_ON_PAGE) {
    throw new Error(
      `Parse suspeito: só ${parsed.size} códigos na página ` +
        `(mínimo ${MIN_CODES_ON_PAGE}). Nada foi alterado.`
    );
  }

  const known = loadKnownCodes();
  const knownIds = new Set(known.map((c) => c.id));

  const newIds = [...parsed.keys()].filter((id) => !knownIds.has(id));
  const expiredIds = known
    .filter((c) => !parsed.has(c.id))
    .map((c) => c.id)
    .sort();

  // Fail-closed 2: muitos sumindo de uma vez é sinal de página reformulada,
  // não de expiração real.
  const newlyExpired = expiredIds.filter(
    (id) => !known.find((c) => c.id === id)?.expired
  );
  if (newlyExpired.length > MAX_EXPIRED_PER_RUN) {
    throw new Error(
      `Parse suspeito: ${newlyExpired.length} códigos sumiriam de uma vez ` +
        `(limite ${MAX_EXPIRED_PER_RUN}). Nada foi alterado.`
    );
  }

  const unexpired = known
    .filter((c) => c.expired && parsed.has(c.id))
    .map((c) => c.id);

  if (!newIds.length && !newlyExpired.length && !unexpired.length) {
    console.log("Nenhum código novo nem expirado — nada a fazer.");
    return null;
  }

  // Os mais novos entram no COMEÇO da lista, não no fim (mesma regra de
  // data/cheat-codes.js) — assim eles aparecem no topo da tabela do app em
  // vez de ficarem enterrados atrás de dezenas de códigos antigos.
  const entries = [
    ...newIds.map((id) => makeCodeEntry(id, parsed.get(id), today)),
    ...loadAutoCodes(),
  ];
  writeCodesAutoFile(entries, expiredIds);
  return {
    added: newIds.map((id) => parsed.get(id).code),
    expired: newlyExpired,
    unexpired,
  };
}

const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function makeEntry(wikiName, rarity, today) {
  rarity = rarity || "Unknown";
  const display = wikiName.replace(/ Sprite$/, "");
  const costs = COSTS[rarity];
  const entry = {
    id: slug(display),
    name: { pt: display, en: display },
    wikiName,
    rarity,
    // Marca a origem e a data para facilitar a curadoria manual.
    autoAdded: today,
    ability: {
      pt: "Habilidade ainda não revelada.",
      en: "Ability not yet revealed.",
    },
    // Esquema de variantes da temporada muda a cada troca. Chutar errado
    // aqui gera imagem/custo errado e pode até quebrar
    // scripts/check-images.mjs se o id chutado não existir em
    // EXTRA_VARIANTS (foi o que aconteceu em 09/nov/2026, com o
    // "gold"/"cheat-master" chumbado da Temporada 4). Sem variante nenhuma
    // é o único default seguro — a curadoria confirma e preenche depois.
    noVariants: true,
  };
  if (costs) {
    entry.dust = costs.dust;
    entry.variantCost = costs.variantCost;
  }
  // Sem a seção "Unreleased Sprites List" que o IGN tinha, não dá mais pra
  // saber se um Sprite citado na Fandom já foi lançado de verdade ou só foi
  // anunciado — entra sempre como lançado (sem `upcoming`). A arte vem do
  // fallback automático (WIKI_ITEM, ver writeAutoFile) quando não tiver
  // `image` própria.
  return entry;
}

function writeAutoFile(entries) {
  const body = JSON.stringify(entries, null, 2);
  const content = `// ARQUIVO GERADO AUTOMATICAMENTE — não edite à mão.
// Gerado por scripts/update-sprites.mjs (workflow update-sprites.yml), que
// consulta a página "Sprites" da Fortnite Wiki todo dia e ADICIONA aqui os
// Sprites do Chapter 7 em diante que ainda não existem em
// data/elementals.js. Sprites de capítulos anteriores ficam fora do app.
//
// Para traduzir/curar um Sprite desta lista (nome em PT, habilidade,
// variantes especiais etc.), MOVA a entrada para data/elementals.js: o
// gerador pula Sprites que já estão na lista manual e a cópia daqui some na
// próxima execução.
const AUTO_ELEMENTALS = ${body};

// Anexa à lista principal os que ainda não existem lá, montando imagem e
// variantes com os mesmos helpers de data/elementals.js.
AUTO_ELEMENTALS.forEach((e) => {
  if (ELEMENTALS.some((x) => x.id === e.id || x.wikiName === e.wikiName)) {
    return;
  }
  e.image = e.image || WIKI_ITEM(e.wikiName);
  e.variants = e.noVariants ? [] : makeVariants(e);
  ELEMENTALS.push(e);
});
`;
  writeFileSync(AUTO_FILE, content);
}

async function updateSprites(fixtureText, today) {
  const wikitext = fixtureText ?? (await fetchWikitext());

  const known = loadKnownElementals();
  const knownNames = new Set(known.map((e) => e.wikiName));
  // Só os Sprites já lançados servem de trava de sanidade: a denylist fica
  // de fora, para dados antigos não conflitarem com ela. (A Fandom não
  // distingue "lançado" de "só anunciado" como o IGN distinguia — ver
  // comentário no topo do arquivo — então não existe mais a exceção de
  // Sprite `upcoming`.)
  const releasedNames = known
    .filter((e) => !EXCLUDED_SPRITES.includes(e.wikiName))
    .map((e) => e.wikiName);

  const parsed = parseSprites(wikitext);
  console.log(`Sprites citados na Fandom: ${parsed.size}`);
  for (const name of parsed.keys()) {
    console.log(`  - ${name}`);
  }

  // Fail-closed: página curta demais é parse quebrado ou página de
  // erro/bloqueio — não mexe em nada. (Ver MIN_SPRITES_ON_PAGE: diferente
  // do IGN, a Fandom pode legitimamente ainda não ter catalogado um
  // Sprite lançado há poucos dias — isso não é "página quebrada".)
  if (parsed.size < MIN_SPRITES_ON_PAGE) {
    throw new Error(
      `Parse suspeito: só ${parsed.size} Sprites na página ` +
        `(mínimo ${MIN_SPRITES_ON_PAGE}). Nada foi alterado.`
    );
  }

  // Sprite conhecido que sumiu da Fandom: avisa (pode ser só a wiki
  // comunitária atrasada pra documentar algo recém-lançado), mas não
  // trava a execução — o piso acima já cobre o caso de página quebrada.
  const missing = releasedNames.filter((n) => !parsed.has(n));
  if (missing.length > 0) {
    console.warn(
      `A Fandom ainda não lista ${missing.join(", ")} ` +
        "(pode ser só atraso da wiki em catalogar algo novo)."
    );
  }

  const newNames = [...parsed.keys()].filter((n) => !knownNames.has(n));
  if (newNames.length > MAX_NEW_PER_RUN) {
    throw new Error(
      `Parse suspeito: ${newNames.length} Sprites "novos" de uma vez ` +
        `(limite ${MAX_NEW_PER_RUN}). Nada foi alterado.`
    );
  }

  if (newNames.length === 0) {
    console.log("Nenhum Sprite novo — nada a fazer.");
    return;
  }

  const entries = [
    ...loadAutoEntries(),
    ...newNames.map((n) => makeEntry(n, parsed.get(n), today)),
  ];
  writeAutoFile(entries);
  console.log(`Adicionados: ${newNames.join(", ")}`);
}

// As duas fontes são independentes: uma quebrar não impede a outra de
// atualizar. O processo só sai com erro no fim, para o Actions marcar a
// execução como falha e alguém olhar.
async function main() {
  const fixture = (flag) => {
    const idx = process.argv.indexOf(flag);
    return idx === -1 ? null : readFileSync(process.argv[idx + 1], "utf8");
  };
  const today = new Date().toISOString().slice(0, 10);
  const failures = [];

  try {
    await updateSprites(fixture("--fixture"), today);
  } catch (err) {
    console.error(`Sprites: ${err.message}`);
    failures.push("Sprites");
  }

  try {
    const changed = await updateCodes(fixture("--codes-fixture"), today);
    if (changed) {
      if (changed.added.length)
        console.log(`Códigos adicionados: ${changed.added.join(", ")}`);
      if (changed.expired.length)
        console.log(`Códigos marcados como expirados: ${changed.expired.join(", ")}`);
      if (changed.unexpired.length)
        console.log(`Códigos que voltaram à página: ${changed.unexpired.join(", ")}`);
    }
  } catch (err) {
    console.error(`Códigos: ${err.message}`);
    failures.push("Códigos");
  }

  if (failures.length) {
    throw new Error(`Falhou em: ${failures.join(" e ")}.`);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
