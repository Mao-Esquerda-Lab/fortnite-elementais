#!/usr/bin/env node
// Detecta Sprites novos e os acrescenta em data/elementals-auto.js (só
// adiciona, nunca remove). Roda diariamente no GitHub Actions
// (.github/workflows/update-sprites.yml).
//
// FONTE DOS SPRITES (mudou em 08/dez/2026):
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
// CÓDIGOS DO PAINEL DE ADMIN: removidos deste script em 09/dez/2026 — o
// IGN passou a bloquear (403) a página de códigos também (confirmado
// rodando a Action de verdade três vezes seguidas, só nas últimas horas,
// bem depois da troca da fonte dos Sprites pra Fandom — não é a mesma
// causa). data/cheat-codes-auto.js continua existindo e sendo carregado
// pelo app (index.html/sw.js) com o que já tinha, só que agora congelado:
// não recebe mais código novo nem marca nenhum como expirado sozinho.
// Códigos novos passam a precisar de curadoria manual direto em
// data/cheat-codes.js.
//
// Uso:
//   node scripts/update-sprites.mjs                     # busca a página real
//   node scripts/update-sprites.mjs --fixture x.txt     # usa wikitext local
//
// Sai com código != 0 quando a fonte não pôde ser lida ou o parse parece
// quebrado — nesses casos NADA é escrito (fail-closed).

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const MANUAL_FILE = join(ROOT, "data", "elementals.js");
const AUTO_FILE = join(ROOT, "data", "elementals-auto.js");

// O WAF da Fandom bloqueia clientes "não navegador" (ver pages.yml).
const UA =
  "Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0";

const PAGE = "Sprites";
const API_URL = `https://fortnite.fandom.com/api.php?action=parse&page=${PAGE}&prop=wikitext&format=json`;
const RAW_URL = `https://fortnite.fandom.com/wiki/${PAGE}?action=raw`;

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
    // Esta página só cobre a temporada atual (MIN_CHAPTER) — qualquer
    // Sprite novo descoberto aqui estreia nela. Usado pelo filtro de
    // temporada do app (ver SEASONS em data/elementals.js); a curadoria
    // manual corrige se um dia isso deixar de valer.
    season: 44,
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

async function main() {
  const fixture = (flag) => {
    const idx = process.argv.indexOf(flag);
    return idx === -1 ? null : readFileSync(process.argv[idx + 1], "utf8");
  };
  const today = new Date().toISOString().slice(0, 10);

  await updateSprites(fixture("--fixture"), today);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
