// Dados dos Elementais ("Sprites") do Fortnite Battle Royale.
// ESCOPO: Fortnite Infinite, a Temporada 1 do Chapter 8 (lançada em
// 05/dez/2026) — os Sprites da Temporada 5 "Treasure Hunters" (Chapter 7) e
// anteriores foram removidos a pedido do usuário (histórico no git); só
// ficam os desta.
// Fonte PRINCIPAL: as próprias notas de atualização da Epic (v44.00,
// communities.epicgames.com) — nomes e habilidades são oficiais. "Unvaulted"
// NÃO é variante colecionável: é só o nome que a Epic dá ao evento de volta
// dos 7 Sprites antigos (confirmado pelo usuário em 06/dez/2026). Esses 7
// voltam SEM variante nenhuma (`noVariants`) — tentamos restaurar o conjunto
// clássico que eles tinham antes de serem removidos do app (ver git
// history, commit anterior a 62b1a0d), mas o usuário confirmou em
// 09/dez/2026, vendo o app de verdade, que essas variantes não existem
// mais pra eles na Fortnite Infinite (não voltaram do mesmo jeito que a
// Sprite em si voltou). A Epic NÃO publica raridade nem custo de Pó por
// Sprite para os 10 Sprites novos; raridade deles vem cruzando GameRant,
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
// Air, Seven, Aura, Zero Point) já existiam antes do Chapter 7 — ficam com a
// arte local só da base (também do GameRant); não têm variante (ver
// RETURNING_SPRITES). Quando o IGN/wiki publicarem a arte oficial da base,
// dá pra trocar `image` por um link completo.
const IGN_ITEM = (fileBase) =>
  `https://oyster.ignimgs.com/mediawiki/apis.ign.com/fortnite/${fileBase}.png`;
const IGN_ART = {};

const ignArt = (elementalId, variantId) => {
  const art = IGN_ART[elementalId];
  return art && art[variantId] ? IGN_ITEM(art[variantId]) : null;
};

// Variantes CLÁSSICAS (de antes do Chapter 7). Confirmadas de verdade pelo
// fortnite.gg (fortnite.gg/sprites?season=all, 09/dez/2026) pros 7 Sprites
// que retornam na Infinite — ver RETURNING_SPRITES pra qual sprite tem qual.
// Nomes/efeitos vêm do commit anterior a esse conjunto ter sido removido do
// app (ver git history, commit anterior a 62b1a0d).
const SPRITE_VARIANTS = [
  {
    id: "gold",
    name: { pt: "Dourado", en: "Gold" },
    effect: {
      pt: "3x XP bônus em eliminações",
      en: "3x bonus XP on eliminations",
    },
  },
  {
    id: "gummy",
    name: { pt: "Gelatinoso", en: "Gummy" },
    effect: {
      pt: "+20% de Pó de Elemental ao extrair",
      en: "20% more Sprite Dust on extraction",
    },
  },
  {
    id: "galaxy",
    name: { pt: "Galáctico", en: "Galaxy" },
    effect: {
      pt: "+30% de munição ao saquear",
      en: "30% more ammo when looting",
    },
  },
  {
    id: "gem",
    name: { pt: "Gema", en: "Gem" },
    effect: { pt: "-30% de dano de queda", en: "30% less fall damage" },
  },
  {
    id: "holofoil",
    name: { pt: "Metalizado", en: "Holofoil" },
    effect: {
      pt: "30% de chance do esquadrão achar Sprites raros em contêineres",
      en: "30% chance for your squad to find rare Sprites from containers",
    },
  },
];

// Variantes da Temporada Fortnite Infinite. Nome em PT é tradução nossa
// provisória — corrigir ao conferir no cliente pt-BR. Fonte da descrição:
// notas oficiais da Epic (v44.00) para "infinite"; GameRant + AccountShark
// (não oficiais, mas batem entre si) para "out-of-time". "Unvaulted" NÃO
// entra aqui: é só o nome do evento de volta dos 7 Sprites antigos, não uma
// variante colecionável (confirmado pelo usuário em 06/dez/2026) — e eles
// não têm nenhuma outra variante (confirmado pelo usuário em 09/dez/2026).
const EXTRA_VARIANTS = {
  infinite: {
    id: "infinite",
    name: { pt: "Infinito", en: "Infinite" },
    effect: {
      pt: "Ganha Pó de Elemental a cada poucos segundos enquanto está em um POI Infinito.",
      en: "Gains Sprite Dust every few seconds while in an Infinite POI.",
    },
  },
  // Variante extra só do Nox, liberada num evento ao vivo ("Out of Time")
  // em vez de pelos meios normais dos outros Sprites — confirmada
  // colecionável de verdade pelo usuário em 06/dez/2026.
  "out-of-time": {
    id: "out-of-time",
    name: { pt: "Fora do Tempo", en: "Out of Time" },
    effect: {
      pt: "Reduz o tempo de recarga de habilidades e itens e ganha Pó de Elemental a cada poucos segundos em um POI Infinito.",
      en: "All cooldown and recharge times are reduced, and it gains Sprite Dust every few seconds while in an Infinite POI.",
    },
  },
  // Variantes clássicas extras (fora do conjunto de 5 em SPRITE_VARIANTS)
  // que o Zero Point e o Water também têm — confirmado pelo fortnite.gg.
  cube: {
    id: "cube",
    name: { pt: "Cúbico", en: "Cube" },
    effect: { pt: "Efeito ainda não revelado", en: "Effect not yet revealed" },
  },
  quack: {
    id: "quack",
    name: { pt: "Pato", en: "Quack" },
    effect: { pt: "Efeito ainda não revelado", en: "Effect not yet revealed" },
  },
};

// Imagens das variantes CLÁSSICAS dos 7 Sprites que retornam: vêm direto do
// fortnite.gg (fortnite.gg/sprites?season=all, 09/dez/2026), não mais do
// palpite de nome de arquivo da Fandom (WIKI_ITEM) — foi esse palpite errado
// que causou o bug original (a maioria das variantes "restauradas" não
// carregava e ficava escondida pelo fallback de imagem quebrada do app).
const GG_ITEM = (fileBase) => `https://fortnite.gg/img/x/sprites/icons/${fileBase}.webp`;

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
// 100/2700; Épico 2700/4000; Lendário 4500/6750; Mítico 6750/10000. Vale
// tanto para os 10 Sprites novos quanto para os 7 que retornam, que mantêm
// a raridade de antes de serem removidos do app (ver RETURNING_SPRITES).
const COSTS = {
  Rare: { dust: 100, variantCost: 2700 },
  Epic: { dust: 2700, variantCost: 4000 },
  Legendary: { dust: 4500, variantCost: 6750 },
  Mythic: { dust: 6750, variantCost: 10000 },
};

// `onlyVariants`: variantes já disponíveis pra invocar. `lockedVariants`:
// anunciadas mas ainda não liberadas (cadeado no app) — pode vir sozinho,
// sem `onlyVariants` nenhum (Sprite sem variante disponível ainda, só
// anunciada). Sem nenhum dos dois, o Sprite não tem variante (`noVariants`).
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
  ...(onlyVariants !== undefined
    ? { onlyVariants }
    : lockedVariants
    ? { onlyVariants: [] }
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
    // "Out of Time" confirmada colecionável de verdade pelo usuário em
    // 06/dez/2026 (saiu de lockedVariants) — ver EXTRA_VARIANTS.
    onlyVariants: ["infinite", "out-of-time"],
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
// Raridade é a que já tinham antes de serem removidos (ver git history,
// commit anterior a 62b1a0d).
//
// Variantes: confirmadas de verdade pelo fortnite.gg
// (fortnite.gg/sprites?season=all, 09/dez/2026), que marca cada variante
// como "atual" (disponível pra invocar agora) ou não. Isso bate exatamente
// com as duas levas: Water/Ghost/Peeky Peely (primeira leva, já voltaram)
// têm variantes marcadas atuais de verdade — por isso usam `onlyVariants`.
// Air/Seven/Aura/Zero Point (segunda leva, só voltam em 12/dez) têm
// variantes catalogadas mas NENHUMA marcada atual ainda — por isso usam só
// `lockedVariants` (cadeado), nada em `onlyVariants`. Isso corrige o engano
// de 09/dez/2026: o problema não era "essas variantes não existem", era
// confundir "imagem da Fandom não carregou" com "variante não existe" — o
// fortnite.gg prova que a maioria delas existe de verdade, só que pros 4
// últimos ainda não foi liberada. Usamos a imagem do próprio fortnite.gg
// (GG_ITEM) em vez do palpite de nome de arquivo da Fandom, que foi o que
// falhou da primeira vez.
const RETURNING_SPRITES = [
  makeElemental({
    id: "water",
    en: "Water",
    rarity: "Rare",
    ability: {
      pt: "Recarrega o Escudo enquanto está na água, para você e seu Esquadrão por perto, curando mais a cada nível.",
      en: "Replenishes Shield while in water, for you and your nearby Squad, healing more each level.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "gem", "holofoil", "quack"],
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Water_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Water_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Water_Galaxy_ui_L"),
      gem: GG_ITEM("T_Icon_BR_Creature_Sprite_Water_Gem_ui_L"),
      holofoil: GG_ITEM("T_Icon_BR_Creature_Sprite_Water_Holofoil_ui_L"),
      quack: GG_ITEM("T_Icon_BR_Creature_Sprite_Water_Quack_ui_L"),
    },
  }),
  makeElemental({
    id: "ghost",
    en: "Ghost",
    rarity: "Epic",
    ability: {
      pt: "Concede camuflagem por um tempo depois de recarregar uma arma, com duração maior a cada nível.",
      en: "Grants cloak for a duration after reloading a weapon, with duration growing each level.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "holofoil"],
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Ghost_Gold_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Ghost_Candy_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Ghost_Galaxy_L"),
      holofoil: GG_ITEM("T_Icon_BR_Creature_Sprite_Ghost_Holo_L"),
    },
  }),
  makeElemental({
    id: "peeky-peely",
    en: "Peeky Peely",
    rarity: "Legendary",
    ability: {
      pt: "Marca variantes raras de Sprites por perto e quem estiver com elas — mas também revela a sua posição.",
      en: "Marks nearby rare Sprite variants and whoever's carrying them — but it reveals your location too.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "holofoil"],
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Peely_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Peely_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Peely_Galaxy_ui_L"),
      holofoil: GG_ITEM("T_Icon_BR_Creature_Sprite_Peely_Holofoil_ui_L"),
    },
  }),
  makeElemental({
    id: "air",
    en: "Air",
    rarity: "Rare",
    ability: {
      pt: "Corre mais rápido e pula mais alto enquanto está correndo, sem dano de queda.",
      en: "Move faster and jump higher while sprinting, with no fall damage.",
    },
    lockedVariants: ["gold", "gummy", "galaxy", "holofoil"],
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Air_Gold_L"),
      gummy: GG_ITEM("T_Icon_BR_Air_Candy_L"),
      galaxy: GG_ITEM("T_Icon_BR_Air_Galaxy_L"),
      holofoil: GG_ITEM("T_Icon_BR_Air_Holo_L"),
    },
  }),
  makeElemental({
    id: "seven",
    en: "Seven",
    rarity: "Legendary",
    ability: {
      pt: "Mostra as pegadas dos inimigos para todo o seu Esquadrão.",
      en: "Makes enemy footsteps visible to your whole Squad.",
    },
    lockedVariants: ["gold", "gummy", "galaxy", "holofoil"],
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Seven_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Seven_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Seven_Galaxy_ui_L"),
      holofoil: GG_ITEM("T_Icon_BR_Creature_Sprite_Seven_Holofoil_ui_L"),
    },
  }),
  makeElemental({
    id: "aura",
    en: "Aura",
    rarity: "Epic",
    ability: {
      pt: "Ganha uma carga de Shock Rock ao causar dano suficiente em inimigos.",
      en: "Gain a Shock Rock charge after dealing enough damage to enemies.",
    },
    lockedVariants: ["gold", "gummy", "galaxy", "gem"],
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Drifter_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Drifter_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Drifter_Galaxy_ui_L"),
      gem: GG_ITEM("T_Icon_BR_Creature_Sprite_Drifter_Gem_ui_L"),
    },
  }),
  makeElemental({
    id: "zero-point",
    en: "Zero Point",
    rarity: "Mythic",
    ability: {
      pt: "Gera uma Shield Bubble Jr. quando você usa um item de cura em si mesmo.",
      en: "Spawns a Shield Bubble Jr. when you use a healing item on yourself.",
    },
    lockedVariants: [
      "gold",
      "gummy",
      "galaxy",
      "gem",
      "holofoil",
      "cube",
      "quack",
    ],
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_ZeroPoint_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_ZeroPoint_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_ZeroPoint_Galaxy_ui_L"),
      gem: GG_ITEM("T_Icon_BR_Creature_Sprite_ZeroPoint_Gem_ui_L"),
      holofoil: GG_ITEM("T_Icon_BR_Creature_Sprite_ZeroPoint_Holofoil_ui_L"),
      cube: GG_ITEM("T_Icon_BR_Creature_Sprite_ZeroPoint_Cube_ui_L"),
      quack: GG_ITEM("T_Icon_BR_Creature_Sprite_ZeroPoint_Quack_ui_L"),
    },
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
