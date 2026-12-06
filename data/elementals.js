// Dados dos Elementais ("Sprites") do Fortnite Battle Royale.
// ESCOPO: Fortnite Infinite, a Temporada 1 do Chapter 8 (lançada em
// 05/dez/2026) — os Sprites da Temporada 5 "Treasure Hunters" (Chapter 7) e
// anteriores foram removidos a pedido do usuário (histórico no git); só
// ficam os desta.
// Fonte PRINCIPAL: as próprias notas de atualização da Epic (v44.00,
// communities.epicgames.com) — nomes, habilidades e os dois tipos de
// variante novos (Infinite/Unvaulted) são oficiais. A Epic NÃO publica
// raridade nem custo de Pó por Sprite; raridade vem cruzando GameRant,
// AccountShark e AntiHype (os três batem exatamente), e é por isso sem
// garantia. Textos em PT são tradução nossa, PROVISÓRIOS, devem ser
// conferidos no cliente pt-BR.
// Esta é a lista CURADA (nomes em PT, habilidades, exceções de variantes).
// Os nomes e textos em PT devem ser os DO JOGO (pt-BR), não traduções
// livres — sites de fã traduzem por conta própria e divergem.
// Sprites novos chegam sozinhos via data/elementals-auto.js (workflow
// update-sprites.yml) e devem ser movidos para cá ao serem traduzidos.
//
// As imagens vêm da Fortnite Wiki via Special:FilePath (redireciona para o
// arquivo atual da wiki). Os arquivos seguem o padrão
// "{Nome} - Item - Fortnite.png". Se uma imagem falhar, o app usa o ícone
// SVG local como fallback.
// Quando esse padrão não bate com o nome real do arquivo na wiki (Sprite
// muito novo, nome de exibição diferente do nome do arquivo etc.), dá pra
// definir `image`/`variantImages` direto na entrada do Elemental com um
// link completo ou caminho local — nunca é sobrescrito pela URL adivinhada
// (ver ELEMENTALS.forEach no fim do arquivo).
const WIKI_ITEM = (fileBase) =>
  `https://fortnite.fandom.com/wiki/Special:FilePath/${encodeURIComponent(
    `${fileBase} - Item - Fortnite.png`
  )}`;

// O IGN e a Fortnite Wiki não tinham a arte dos 10 Sprites novos da Infinite
// no lançamento (05/dez/2026). A arte (480x480) veio do GameRant e fica no
// próprio repositório, em img/sprites/{id}-{base|infinite}.png — assim não
// depende de site de terceiros, funciona offline e não trava a imagem de
// resumo por CORS. Os 7 Sprites que retornam (Water, Ghost, Peeky Peely,
// Air, Seven, Aura, Zero Point) já existiam antes do Chapter 7 e têm página
// própria na Fortnite Wiki há anos — ficam com a arte local só da base
// (também do GameRant) e usam o fallback automático (WIKI_ITEM) pra
// variante Unvaulted, que ainda não tem arte própria publicada em lugar
// nenhum. Quando o IGN/wiki publicarem a arte oficial, dá pra trocar
// `image`/`variantImages` por links completos.
const IGN_ITEM = (fileBase) =>
  `https://oyster.ignimgs.com/mediawiki/apis.ign.com/fortnite/${fileBase}.png`;
const IGN_ART = {};

const ignArt = (elementalId, variantId) => {
  const art = IGN_ART[elementalId];
  return art && art[variantId] ? IGN_ITEM(art[variantId]) : null;
};

// A Temporada 5 (Treasure Hunters) tinha um "Dourado" universal, aplicado a
// quase todos os Sprites (ver git history). A Infinite não tem equivalente:
// cada Sprite tem no máximo UMA variante extra, diferente por grupo (ver
// EXTRA_VARIANTS). Por isso este array fica vazio agora — toda entrada usa
// `onlyVariants` explícito.
const SPRITE_VARIANTS = [];

// Variantes da Temporada Fortnite Infinite. Nomes em PT são tradução nossa
// provisória — corrigir ao conferir no cliente pt-BR. Fonte das descrições:
// notas oficiais da Epic (v44.00) para "infinite"/"unvaulted"; GameRant +
// AccountShark (não oficiais, mas batem entre si) para "out-of-time".
const EXTRA_VARIANTS = {
  infinite: {
    id: "infinite",
    name: { pt: "Infinito", en: "Infinite" },
    effect: {
      pt: "Ganha Pó de Elemental a cada poucos segundos enquanto está em um POI Infinito.",
      en: "Gains Sprite Dust every few seconds while in an Infinite POI.",
    },
  },
  unvaulted: {
    id: "unvaulted",
    name: { pt: "Desencofrado", en: "Unvaulted" },
    effect: {
      // "10% mais rápido" é do GameRant (não oficial) — a Epic só diz "um
      // pouco mais rápido" ("slightly faster"), sem número.
      pt: "Ganha XP de Elemental um pouco mais rápido (GameRant cita 10%) enquanto este Sprite está equipado.",
      en: "Gain Sprite XP slightly faster (GameRant cites 10%) while this Sprite is equipped.",
    },
  },
  // Variante extra só do Nox, NÃO confirmada pela Epic (ver `lockedVariants`
  // abaixo) — citada por GameRant e AccountShark, liberada num evento ao
  // vivo ("Out of Time") em vez de pelos meios normais dos outros Sprites.
  "out-of-time": {
    id: "out-of-time",
    name: { pt: "Fora do Tempo", en: "Out of Time" },
    effect: {
      pt: "Reduz o tempo de recarga de habilidades e itens e ganha Pó de Elemental a cada poucos segundos em um POI Infinito.",
      en: "All cooldown and recharge times are reduced, and it gains Sprite Dust every few seconds while in an Infinite POI.",
    },
  },
};

const variantImage = (elemental, v) =>
  (elemental.variantImages && elemental.variantImages[v.id]) ||
  ignArt(elemental.id, v.id) ||
  WIKI_ITEM(`${v.name.en} ${elemental.wikiName}`);

const resolveVariant = (id) =>
  SPRITE_VARIANTS.find((v) => v.id === id) || EXTRA_VARIANTS[id];

const makeVariants = (elemental) => {
  // `onlyVariants`: lista explícita de variantes. `lockedVariants`: já
  // anunciada mas ainda não colecionável (aparece com cadeado no app).
  const unlocked = elemental.onlyVariants
    ? elemental.onlyVariants.map(resolveVariant)
    : [
        ...SPRITE_VARIANTS,
        ...(elemental.extraVariants || []).map((id) => EXTRA_VARIANTS[id]),
      ];
  const locked = (elemental.lockedVariants || []).map((id) => ({
    ...resolveVariant(id),
    locked: true,
  }));
  return [...unlocked, ...locked].map((v) => ({
    ...v,
    image: variantImage(elemental, v),
  }));
};

// Custo de invocação por raridade (tabela do hotfix de 24/jul/2026,
// ESTIMATIVA — nenhuma fonte cita o valor exato desta temporada). Raro
// 100/2700; Épico 2700/4000; Lendário 4500/6750; Mítico 6750/10000. Os 7
// Sprites que retornam não têm raridade confirmada em lugar nenhum (nem a
// Epic, nem os sites cruzados) — ficam com "Unknown" e sem custo, igual a
// qualquer outro Sprite "Unknown" no app.
const COSTS = {
  Rare: { dust: 100, variantCost: 2700 },
  Epic: { dust: 2700, variantCost: 4000 },
  Legendary: { dust: 4500, variantCost: 6750 },
  Mythic: { dust: 6750, variantCost: 10000 },
};

const makeElemental = ({
  id,
  en,
  pt,
  rarity,
  ability,
  onlyVariants,
  lockedVariants,
  variantImages,
}) => ({
  id,
  name: { pt: pt || en, en },
  wikiName: `${en} Sprite`,
  rarity,
  ...(onlyVariants && onlyVariants.length
    ? { onlyVariants }
    : { noVariants: true }),
  ...(lockedVariants ? { lockedVariants } : {}),
  ability,
  ...(COSTS[rarity] || {}),
  image: `img/sprites/${id}-base.png`,
  variantImages: variantImages || {},
});

// Os 10 Sprites novos de lançamento (05/dez/2026). Raridade: GameRant,
// AccountShark e AntiHype (os três, de forma independente) concordam
// exatamente nestes 4 grupos — a Epic não publica raridade em lugar
// nenhum. Habilidade: texto oficial da Epic (v44.00), traduzido por nós.
// Todos têm variante "Infinite" (arte local, do GameRant).
const NEW_SPRITES = [
  makeElemental({
    id: "fin",
    en: "Fin",
    rarity: "Mythic",
    ability: {
      pt: "Enquanto você é um Infinite no nível máximo, pode equipar dois itens de raridade Infinita. Eliminar outros Infinites leva este Sprite ao nível máximo e o extrai automaticamente.",
      en: "While you're an Infinite at max level, you can equip two Infinite-rarity items. Eliminating other Infinites levels this Sprite to max and auto-extracts it.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/fin-infinite.png",
    },
  }),
  makeElemental({
    id: "nox",
    en: "Nox",
    rarity: "Legendary",
    ability: {
      pt: "Reduz o tempo de recarga de habilidades e itens, cada vez mais a cada nível.",
      en: "All cooldown and recharge times are reduced, more with each level.",
    },
    onlyVariants: ["infinite"],
    // "Out of Time" (ver EXTRA_VARIANTS) citada por GameRant/AccountShark,
    // mas NÃO confirmada pela Epic e liberada por um evento ao vivo, não
    // pelos meios normais — fica travada até confirmação melhor.
    lockedVariants: ["out-of-time"],
    variantImages: {
      infinite: "img/sprites/nox-infinite.png",
      "out-of-time": "img/sprites/nox-out-of-time.png",
    },
  }),
  makeElemental({
    id: "dirk",
    en: "Dirk",
    rarity: "Legendary",
    ability: {
      pt: "Fique agachado por alguns segundos para ficar camuflado por um tempo que aumenta a cada nível.",
      en: "Crouch for a few seconds to become cloaked for a duration that grows each level.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/dirk-infinite.png",
    },
  }),
  makeElemental({
    id: "cammo",
    en: "Cammo",
    rarity: "Legendary",
    ability: {
      pt: "Ganha munição a cada nível; no nível máximo, toda eliminação rende munição.",
      en: "Gain ammo with each level up; at max level, every elimination grants ammo.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/cammo-infinite.png",
    },
  }),
  makeElemental({
    id: "maddival",
    en: "Maddival",
    rarity: "Epic",
    ability: {
      pt: "Gera uma Shield Bubble Jr. quando seu Escudo quebra, com duração que aumenta a cada nível.",
      en: "Spawns a Shield Bubble Jr. when your Shield breaks, with a duration that grows each level.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/maddival-infinite.png",
    },
  }),
  makeElemental({
    id: "burdie",
    en: "Burdie",
    rarity: "Epic",
    ability: {
      pt: "Companheiros de equipe por perto recebem parte de qualquer consumível de cura que você usar, cada vez mais a cada nível.",
      en: "Nearby squadmates get a portion of any healing consumable you use, growing each level.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/burdie-infinite.png",
    },
  }),
  makeElemental({
    id: "durrry",
    en: "Durrry",
    rarity: "Epic",
    ability: {
      pt: "Você pode achar comida ao saquear contêineres, e a comida cura mais, com chance maior a cada nível.",
      en: "You can find food when looting containers, and food heals you more, with better odds each level.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/durrry-infinite.png",
    },
  }),
  makeElemental({
    id: "stitchup",
    en: "Stitchup",
    rarity: "Rare",
    ability: {
      pt: "Itens de cura curam mais, com um bônus que aumenta a cada nível.",
      en: "All healing items heal more, with a bonus that grows each level.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/stitchup-infinite.png",
    },
  }),
  makeElemental({
    id: "fixem",
    en: "Fixem",
    rarity: "Rare",
    ability: {
      pt: "Veículos que você dirige ganham vida extra e gastam combustível mais devagar, cada vez mais a cada nível.",
      en: "Vehicles you ride have extra Health and use fuel more slowly, improving each level.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/fixem-infinite.png",
    },
  }),
  makeElemental({
    id: "specks",
    en: "Specks",
    rarity: "Rare",
    ability: {
      pt: "Os outros Sprites no seu inventário ganham uma porcentagem do XP de Elemental que você ganha, cada vez mais a cada nível.",
      en: "Other Sprites in your inventory gain a percentage of the Sprite XP you earn, growing each level.",
    },
    onlyVariants: ["infinite"],
    variantImages: {
      infinite: "img/sprites/specks-infinite.png",
    },
  }),
];

// Os 7 Sprites que retornam de temporadas bem anteriores ao Chapter 7 (por
// isso tinham sido removidos do app em 20/ago/2026 — ver EXCLUDED_SPRITES em
// scripts/update-sprites.mjs, já atualizado pra tirá-los de lá). Voltam em
// duas levas confirmadas pela Epic: Water/Ghost/Peeky Peely em 05/dez (junto
// com o lançamento da temporada) e Air/Seven/Aura/Zero Point em 12/dez.
// Nenhuma fonte (Epic ou fã) dá raridade pra eles — ficam "Unknown" e sem
// custo, igual a qualquer outro Sprite "Unknown" do app. Têm a variante
// "Unvaulted", que ainda não tem arte própria publicada em lugar nenhum —
// em vez de adivinhar um nome de arquivo na wiki pra um termo de variante
// novo (quase certo de não existir ainda, já que "Unvaulted" só foi citado
// nas notas da Epic de 05/dez/2026), reaproveita a própria arte base como
// placeholder: pior caso é mostrar a mesma arte duas vezes, não uma imagem
// quebrada. Trocar quando a arte de verdade sair.
const RETURNING_SPRITES = [
  makeElemental({
    id: "water",
    en: "Water",
    rarity: "Unknown",
    ability: {
      pt: "Recarrega o Escudo enquanto está na água, para você e seu Esquadrão por perto, curando mais a cada nível.",
      en: "Replenishes Shield while in water, for you and your nearby Squad, healing more each level.",
    },
    onlyVariants: ["unvaulted"],
    variantImages: { unvaulted: "img/sprites/water-base.png" },
  }),
  makeElemental({
    id: "ghost",
    en: "Ghost",
    rarity: "Unknown",
    ability: {
      pt: "Concede camuflagem por um tempo depois de recarregar uma arma, com duração maior a cada nível.",
      en: "Grants cloak for a duration after reloading a weapon, with duration growing each level.",
    },
    onlyVariants: ["unvaulted"],
    variantImages: { unvaulted: "img/sprites/ghost-base.png" },
  }),
  makeElemental({
    id: "peeky-peely",
    en: "Peeky Peely",
    rarity: "Unknown",
    ability: {
      pt: "Marca variantes raras de Sprites por perto e quem estiver com elas — mas também revela a sua posição.",
      en: "Marks nearby rare Sprite variants and whoever's carrying them — but it reveals your location too.",
    },
    onlyVariants: ["unvaulted"],
    variantImages: { unvaulted: "img/sprites/peeky-peely-base.png" },
  }),
  makeElemental({
    id: "air",
    en: "Air",
    rarity: "Unknown",
    ability: {
      pt: "Corre mais rápido e pula mais alto enquanto está correndo, sem dano de queda.",
      en: "Move faster and jump higher while sprinting, with no fall damage.",
    },
    onlyVariants: ["unvaulted"],
    variantImages: { unvaulted: "img/sprites/air-base.png" },
  }),
  makeElemental({
    id: "seven",
    en: "Seven",
    rarity: "Unknown",
    ability: {
      pt: "Mostra as pegadas dos inimigos para todo o seu Esquadrão.",
      en: "Makes enemy footsteps visible to your whole Squad.",
    },
    onlyVariants: ["unvaulted"],
    variantImages: { unvaulted: "img/sprites/seven-base.png" },
  }),
  makeElemental({
    id: "aura",
    en: "Aura",
    rarity: "Unknown",
    ability: {
      pt: "Ganha uma carga de Shock Rock ao causar dano suficiente em inimigos.",
      en: "Gain a Shock Rock charge after dealing enough damage to enemies.",
    },
    onlyVariants: ["unvaulted"],
    variantImages: { unvaulted: "img/sprites/aura-base.png" },
  }),
  makeElemental({
    id: "zero-point",
    en: "Zero Point",
    rarity: "Unknown",
    ability: {
      pt: "Gera uma Shield Bubble Jr. quando você usa um item de cura em si mesmo.",
      en: "Spawns a Shield Bubble Jr. when you use a healing item on yourself.",
    },
    onlyVariants: ["unvaulted"],
    variantImages: { unvaulted: "img/sprites/zero-point-base.png" },
  }),
];

const ELEMENTALS = [...NEW_SPRITES, ...RETURNING_SPRITES];

// Número do Sprite na tela de Sprites do jogo. Nenhuma fonte (Epic ou fã)
// publicou números pra esta temporada ainda — fica vazio por enquanto; a
// ordem padrão cai para a ordem desta lista (novos primeiro, na ordem da
// revelação da Epic, depois os que retornam, na ordem das duas levas).
const SPRITE_NUMBERS = {};
ELEMENTALS.forEach((e) => {
  e.image = e.image || ignArt(e.id, "base") || WIKI_ITEM(e.wikiName);
  e.variants = e.noVariants ? [] : makeVariants(e);
  if (SPRITE_NUMBERS[e.id] != null) e.number = SPRITE_NUMBERS[e.id];
});
// Ordem padrão = numérica (sort estável: sem número, mantém a ordem da lista).
ELEMENTALS.sort(
  (a, b) => (a.number ?? Infinity) - (b.number ?? Infinity) || 0
);
