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
// Arte verificada da Temporada "Override" (fortnite.gg season 42) — carregada
// de volta do histórico do git (commit anterior a 9479520), de quando esses
// Sprites estavam no app: o Special:FilePath da Fandom não resolve pra eles,
// então a arte vinha do CDN estático do IGN (oyster.ignimgs.com), hotlink
// reconfirmado funcionando em 09/dez/2026. Sprite sem entrada aqui cai no
// WIKI_ITEM (nome adivinhado).
const IGN_ART = {
  "8-bit": {
    base: "0/0b/Fortnite_8bit_sprite",
    gold: "9/9e/Fortnite_gold_8bit_sprite",
    "cheat-master": "8/84/Fortnite_cheat_master_8bit_sprite",
    "loot-hacker": "b/be/Fortnite_loot_hacker_8-bit_sprite",
    "bounty-hunter": "8/8b/Fortnite_bounty_hunter_8-bit_sprite",
    "trick-or-treat": "e/e1/Fortnite_trick_or_treat_8-bit_sprite",
  },
  adventure: {
    base: "d/db/Fortnite_adventure_sprite",
    gold: "7/71/Fortnite_gold_adventure_sprite",
    "cheat-master": "1/19/Fortnite_cheat_master_adventure_sprite",
    "loot-hacker": "5/55/Fortnite_loot_hacker_adventure_sprite",
    "bounty-hunter": "0/01/Fortnite_bounty_hunter_adventure_sprite",
    "trick-or-treat": "a/a8/Fortnite_trick_or_treat_adventure_sprite",
    quack: "a/ad/Fortnite-sprite-quackadventure",
  },
  bush: {
    base: "2/28/Fortnite_bush_sprite",
    gold: "f/fa/Fortnite_gold_bush_sprite",
    "cheat-master": "6/6d/Fortnite_cheat_master_bush_sprite",
    "loot-hacker": "0/00/Fortnite_loot_hacker_bush_sprite",
    "bounty-hunter": "3/3c/Fortnite_bounty_hunter_bush_sprite",
    "trick-or-treat": "1/1c/Fortnite_trick_or_treat_bush_sprite",
    quack: "b/bf/Fortnite-sprite-quackbush",
  },
  jonesy: {
    base: "e/ed/Fortnite_jonesy_sprite",
    gold: "6/68/Fortnite_gold_jonesy_sprite",
    "cheat-master": "2/2a/Fortnite_cheat_master_jonesy_sprite",
    "loot-hacker": "8/87/Fortnite_loot_hacker_jonesy_sprite",
    "bounty-hunter": "8/8f/Fortnite_bounty_hunter_jonesy_sprite",
    "trick-or-treat": "9/91/Fortnite_trick_or_treat_jonesy_sprite",
    quack: "7/7c/Fortnite-sprite-quackjonesy",
  },
  sonic: {
    base: "a/ab/Fortnite_sonic_sprite",
    gold: "5/55/Fortnite_gold_sonic_sprite",
    "cheat-master": "7/7b/Fortnite_cheat_master_sonic_sprite",
    "loot-hacker": "f/ff/Fortnite_loot_hacker_sonic_sprite",
    "bounty-hunter": "8/80/Fortnite_bounty_hunter_sonic_sprite",
    "trick-or-treat": "a/a5/Fortnite_trick_or_treat_sonic_sprite",
  },
  tails: {
    base: "8/8a/Fortnite_tails_sprite",
    gold: "7/7c/Fortnite_gold_tails_sprite",
    "cheat-master": "d/d8/Fortnite_cheat_master_tails_sprite",
    "loot-hacker": "a/a4/Fortnite_loot_hacker_tails_sprite",
    "bounty-hunter": "6/62/Fortnite_bounty_hunter_tails_sprite",
    "trick-or-treat": "5/5c/Fortnite_trick_or_treat_tails_sprite",
  },
  shadow: {
    base: "6/64/Fortnite_shadow_sprite",
    gold: "3/3c/Fortnite_gold_shadow_sprite",
    "cheat-master": "6/6d/Fortnite_cheat_master_shadow_sprite",
    "loot-hacker": "c/c6/Fortnite_loot_hacker_shadow_sprite",
    "bounty-hunter": "b/bb/Fortnite_bounty_hunter_shadow_sprite",
    "trick-or-treat": "5/50/Fortnite_trick_or_treat_shadow_sprite",
  },
  killswitch: {
    base: "a/a0/Fortnite_killswitch_sprite",
    gold: "7/76/Fortnite_gold_killswitch_sprite",
    "cheat-master": "1/18/Fortnite_cheat_master_killswitch_sprite",
    "loot-hacker": "1/17/Fortnite_loot_hacker_killswitch_sprite",
    "bounty-hunter": "4/4d/Fortnite_bounty_hunter_killswitch_sprite",
    "trick-or-treat": "7/7d/Fortnite_trick_or_treat_killswitch_sprite",
  },
  jackrabbit: {
    base: "1/18/Fortnite_jackrabbit_sprite",
    gold: "3/3e/Fortnite_gold_jackrabbit_sprite",
    "cheat-master": "1/1f/Fortnite_cheat_master_jackrabbit_sprite",
    "loot-hacker": "e/e6/Fortnite_loot_hacker_jackrabbit_sprite",
    "bounty-hunter": "7/77/Fortnite_bounty_hunter_jackrabbit_sprite",
    "trick-or-treat": "7/7d/Fortnite_trick_or_treat_jackrabbit_sprite",
  },
  crown: {
    base: "b/b2/Fortnite_crown_sprite",
    gold: "5/59/Fortnite_gold_crown_sprite",
    "cheat-master": "1/17/Fortnite_cheat_master_crown_sprite",
    "loot-hacker": "8/82/Fortnite_loot_hacker_crown_sprite",
    "bounty-hunter": "9/95/Fortnite_bounty_hunter_crown_sprite_CORRECT",
    "trick-or-treat": "0/04/Fortnite_trick_or_treat_crown_sprite",
  },
  klombo: {
    base: "8/8e/Fortnite_klombo_sprite",
    gold: "c/ce/Fortnite_gold_klombo_sprite",
    "cheat-master": "1/1e/Fortnite_cheat_master_klombo_sprite",
    "loot-hacker": "1/14/Fortnite_loot_hacker_klombo_sprite",
    "bounty-hunter": "e/e9/Fortnite_bounty_hunter_klombo_sprite",
    "trick-or-treat": "0/09/Fortnite_trick_or_treat_klombo_sprite",
    quack: "6/67/Fortnite-sprite-quackklombo",
  },
  "storm-scout": {
    base: "a/a3/Fortnite_storm_scout_sprite",
    gold: "6/64/Fortnite_gold_storm_scout_sprite",
    "cheat-master": "3/31/Fortnite_cheat_master_storm_scout_sprite",
    "loot-hacker": "d/df/Fortnite_loot_hacker_storm_scout_sprite",
    "bounty-hunter": "b/bf/Fortnite_bounty_hunter_storm_scout_sprite",
    "trick-or-treat": "c/c5/Fortnite_trick_or_treat_storm_scout_sprite",
  },
  "x-ray": {
    base: "0/09/Fortnite_x-ray_sprite",
    gold: "6/6d/Fortnite_gold_x-ray_sprite",
    "cheat-master": "5/54/Fortnite_cheat_master_x-ray_sprite",
    "loot-hacker": "a/ae/Fortnite_loot_hacker_x-ray_sprite",
    "bounty-hunter": "9/98/Fortnite_bounty_hunter_x-ray_sprite",
    "trick-or-treat": "b/bc/Fortnite_trick_or_treat_x-ray_sprite",
  },
  onigiri: {
    base: "6/62/Fortnite_onigiri_sprite_CORRECT",
    gold: "4/4a/Fortnite_gold_onigiri_sprite",
    "cheat-master": "0/0d/Fortnite_cheat_master_onigiri_sprite",
    "loot-hacker": "b/b2/Fortnite_loot_hacker_onigiri_sprite",
    "bounty-hunter": "a/ad/Fortnite_bounty_hunter_onigiri_sprite",
    "trick-or-treat": "c/c1/Fortnite_trick_or_treat_onigiri_sprite",
  },
  overshield: {
    base: "1/10/Fortnite_overshield_sprite",
    gold: "2/2c/Fortnite_gold_overshield_sprite",
    "cheat-master": "b/bf/Fortnite_cheat_master_overshield_sprite",
    "loot-hacker": "8/88/Fortnite_loot_hacker_overshield_sprite",
    "bounty-hunter": "7/74/Fortnite_bounty_hunter_overshield_sprite",
    "trick-or-treat": "f/f9/Fortnite_trick_or_treat_overshield_sprite",
  },
  blinky: {
    base: "5/59/Fortnite_blinky_sprite_CORRECT",
    gold: "b/bf/Fortnite_gold_blinky_sprite_CORRECT",
    "cheat-master": "4/41/Fortnite_cheat_master_blinky_sprite_CORRECT",
    "loot-hacker": "d/d7/Fortnite_loot_hacker_blinky_sprite_CORRECT",
    "bounty-hunter": "6/66/Fortnite_bounty_hunter_blinky_sprite",
    "trick-or-treat": "e/e1/Fortnite_trick_or_treat_blinky_sprite",
  },
  "crash-bandicoot": {
    base: "f/f9/Fortnite_crash_bandicoot_sprite_CORRECT",
    gold: "8/87/Fortnite_gold_crash_bandicoot_sprite_CORRECT",
    "cheat-master": "f/ff/Fortnite_cheat_master_crash_bandicoot_sprite_CORRECT",
    "loot-hacker": "8/84/Fortnite_loot_hacker_crash_bandicoot_sprite_CORRECT",
    "bounty-hunter": "a/a7/Fortnite_bounty_hunter_crash_bandicoot_sprite",
    "trick-or-treat": "c/c8/Fortnite_trick_or_treat_crash_bandicoot_sprite",
  },
  pond: {
    base: "7/71/Fortnite_pond_sprite_CORRECT",
    gold: "b/b9/Fortnite_gold_pond_sprite_CORRECT",
    "cheat-master": "2/20/Fortnite_cheat_master_pond_sprite_CORRECT",
    "loot-hacker": "2/20/Fortnite_loot_hacker_pond_sprite_CORRECT",
    "bounty-hunter": "e/ee/Fortnite_bounty_hunter_pond_sprite",
    "trick-or-treat": "e/e6/Fortnite_trick_or_treat_pond_sprite",
  },
  morgana: {
    base: "d/d2/Fortnite_morgana_sprite_CORRECT",
    gold: "c/cd/Fortnite_gold_morgana_sprite_CORRECT",
    "cheat-master": "8/89/Fortnite_cheat_master_morgana_sprite_CORRECT",
    "loot-hacker": "c/c5/Fortnite_loot_hacker_morgana_sprite_CORRECT",
    "bounty-hunter": "9/99/Fortnite_bounty_hunter_morgana_sprite_CORRECT",
    "trick-or-treat": "2/20/Fortnite_trick_or_treat_morgana_sprite",
  },
  birthday: {
    base: "c/cc/Fortnite_birthday_sprite_CORRECT",
    gold: "6/6a/Fortnite_gold_birthday_sprite_CORRECT",
    "cheat-master": "5/5c/Fortnite_cheat_master_birthday_sprite_CORRECT",
    "loot-hacker": "0/09/Fortnite_loot_hacker_birthday_sprite_CORRECT",
    "bounty-hunter": "9/96/Fortnite_bounty_hunter_birthday_sprite_CORRECT",
    "trick-or-treat": "4/48/Fortnite_trick_or_treat_birthday_sprite",
  },
  "dumpster-dive": {
    base: "a/ae/Fortnite_dumpster_dive_sprite",
    gold: "7/74/Fortnite_gold_dumpster_dive_sprite",
    "cheat-master": "0/0f/Fortnite_cheat_master_dumpster_dive_sprite",
    "loot-hacker": "5/53/Fortnite_loot_hacker_dumpster_dive_sprite",
    "bounty-hunter": "b/b0/Fortnite_bounty_hunter_dumpster_dive_sprite",
    "trick-or-treat": "d/de/Fortnite_trick_or_treat_dumpster_dive_sprite",
  },
  vampire: {
    base: "5/5a/Fortnite_vampire_sprite",
    gold: "7/7e/Fortnite_gold_vampire_sprite",
    "cheat-master": "6/6d/Fortnite_cheat_master_vampire_sprite",
    "loot-hacker": "2/2b/Fortnite_loot_hacker_vampire_sprite",
    "bounty-hunter": "f/f6/Fortnite_bounty_hunter_vampire_sprite",
    "trick-or-treat": "c/c3/Fortnite_trick_or_treat_vampire_sprite",
  },
  "the-deer": {
    base: "6/6d/Fortnite_the_deer_sprite",
    gold: "9/97/Fortnite_gold_the_deer_sprite",
    "cheat-master": "e/ee/Fortnite_cheat_master_the_deer_sprite",
    "loot-hacker": "a/a5/Fortnite_loot_hacker_the_deer_sprite",
    "bounty-hunter": "6/69/Fortnite_bounty_hunter_the_deer_sprite",
    "trick-or-treat": "c/c7/Fortnite_trick_or_treat_the_deer_sprite",
  },
  "spooky-dash": {
    base: "d/d1/Fortnite_spooky_dash_sprite",
    gold: "2/2f/Fortnite_gold_spooky_dash_sprite",
    "cheat-master": "0/07/Fortnite_cheat_master_spooky_dash_sprite",
    "loot-hacker": "d/dc/Fortnite_loot_hacker_spooky_dash_sprite",
    "bounty-hunter": "5/52/Fortnite_bounty_hunter_spooky_dash_sprite",
    "trick-or-treat": "4/4b/Fortnite_trick_or_treat_spooky_dash_sprite",
    quack: "8/81/Fortnite-sprite-quackspookydash",
  },
  honey: {
    base: "9/98/Fortnite-sprite-honey",
    gold: "f/f1/Fortnite-sprite-goldhoney",
    "cheat-master": "7/74/Fortnite-sprite-cheatmasterhoney",
    "loot-hacker": "e/eb/Fortnite-sprite-loothackerhoney",
    "bounty-hunter": "0/02/Fortnite-sprite-bountyhunterhoney",
    "trick-or-treat": "9/9e/Fortnite-sprite-trickortreathoney",
  },
  "one-wish-willow": {
    base: "b/ba/Fortnite-sprite-onewish",
    gold: "c/ce/Fortnite-sprite-goldonewish",
    "cheat-master": "f/f6/Fortnite-sprite-cheatmasteronewish",
    "loot-hacker": "4/47/Fortnite-sprite-loothackeronewish",
    "bounty-hunter": "8/87/Fortnite-sprite-bountyhunteronewish",
    "trick-or-treat": "d/d3/Fortnite-sprite-trickortreatonewish",
  },
};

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
    name: { pt: "Sem Tempo", en: "Out of Time" },
    effect: {
      pt: "Reduz o tempo de recarga de habilidades e itens e ganha Pó de Elemental a cada poucos segundos em um POI Infinito.",
      en: "All cooldown and recharge times are reduced, and it gains Sprite Dust every few seconds while in an Infinite POI.",
    },
  },
  // Variante de evento da temporada atual. O Nox foi o primeiro (liberado em
  // 17/dez/2026); os outros 13 aparecem no fortnite.gg como "Coming Dec 24"
  // e entram travados (lockedVariants). O efeito se soma à habilidade do
  // Sprite, por isso o texto aqui só descreve o bônus.
  frozen: {
    id: "frozen",
    name: { pt: "Congelado", en: "Frozen" },
    effect: {
      pt: "Além da habilidade do Sprite, tem uma pequena chance de achar um item muito raro em cada baú aberto.",
      en: "On top of the Sprite's ability, it has a low chance of finding very rare loot in each chest opened.",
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
  // Variantes exclusivas da Temporada "Override" (fortnite.gg season 42).
  "cheat-master": {
    id: "cheat-master",
    name: { pt: "Trapaceiro", en: "Cheat Master" },
    effect: {
      pt: "Deixa qualquer código digitado no console de Cheat Codes sempre correto, não importa o que você digite.",
      en: "Makes any input at a Cheat Code console count as correct, no matter what you type.",
    },
  },
  "loot-hacker": {
    id: "loot-hacker",
    name: { pt: "Hacker de Saque", en: "Loot Hacker" },
    effect: {
      pt: "Aumenta a chance de itens aparecerem nos seus Loot Hacks.",
      en: "Increases chance of spawning items from your Loot Hacks.",
    },
  },
  "bounty-hunter": {
    id: "bounty-hunter",
    name: { pt: "Caçador de Recompensas", en: "Bounty Hunter" },
    effect: { pt: "Efeito ainda não revelado.", en: "Effect not yet revealed." },
  },
  "trick-or-treat": {
    id: "trick-or-treat",
    name: { pt: "Doce ou Travessura", en: "Trick or Treat" },
    effect: { pt: "Efeito ainda não revelado.", en: "Effect not yet revealed." },
  },
  // Variantes exclusivas da Temporada "Treasure Hunters" (fortnite.gg season 43).
  fortune: {
    id: "fortune",
    name: { pt: "Valioso", en: "Fortune" },
    effect: { pt: "Revela os baús por perto.", en: "Reveals nearby Chests." },
  },
  cursed: {
    id: "cursed",
    name: { pt: "Amaldiçoado", en: "Cursed" },
    effect: {
      pt: "Aumenta a chance de achar variantes raras de Sprites, mas a água causa dano enquanto está equipada.",
      en: "Improves your odds of finding rare Sprite variants, but water damages you while equipped.",
    },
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

// Temporada atual (Fortnite Infinite) — único número que muda numa virada
// de temporada. Usada tanto aqui (só ela tem arte local no repo) quanto no
// app.js (filtro de temporada abre nela por padrão).
const CURRENT_SEASON = 44;

// `onlyVariants`: variantes já disponíveis pra invocar. `lockedVariants`:
// anunciadas mas ainda não liberadas (cadeado no app) — pode vir sozinho,
// sem `onlyVariants` nenhum (Sprite sem variante disponível ainda, só
// anunciada). Sem nenhum dos dois, o Sprite não tem variante (`noVariants`).
// `season`: número da temporada em que o Sprite estreou, confirmado pelo
// fortnite.gg (fortnite.gg/sprites?season=all, 09/dez/2026) — usado pelo
// filtro de temporada do app (ver SEASONS). Só a temporada atual tem arte
// local no repo (GameRant, ver topo do arquivo); temporadas anteriores
// caem no fallback de arte da wiki/IGN/fortnite.gg (ver ELEMENTALS.forEach
// no fim do arquivo) — por isso `image` só entra aqui quando passado
// explícito ou quando é a temporada atual.
const makeElemental = ({
  id,
  en,
  pt,
  rarity,
  ability,
  onlyVariants,
  lockedVariants,
  variantImages,
  season,
  image,
  upcoming,
}) => ({
  id,
  name: { pt: pt || en, en },
  wikiName: `${en} Sprite`,
  rarity,
  season,
  ...(upcoming ? { upcoming: true } : {}),
  ...(onlyVariants !== undefined
    ? { onlyVariants }
    : lockedVariants
    ? { onlyVariants: [] }
    : { noVariants: true }),
  ...(lockedVariants ? { lockedVariants } : {}),
  ability,
  ...(COSTS[rarity] || {}),
  ...(image
    ? { image }
    : season === CURRENT_SEASON
    ? { image: `img/sprites/${id}-base.png` }
    : {}),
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
    season: 44,
    // Confirmado disponível de verdade pelo usuário em 11/dez/2026 — não é
    // mais "Em breve".
    ability: {
      pt: "Enquanto você é um Infinite no nível máximo, pode equipar dois itens de raridade Infinita. Eliminar outros Infinites leva este Sprite ao nível máximo e o extrai automaticamente.",
      en: "While you're an Infinite at max level, you can equip two Infinite-rarity items. Eliminating other Infinites levels this Sprite to max and auto-extracts it.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Infinity_Frozen_L"),
      infinite: "img/sprites/fin-infinite.png",
    },
  }),
  makeElemental({
    id: "nox",
    en: "Nox",
    rarity: "Legendary",
    season: 44,
    ability: {
      pt: "Reduz o tempo de recarga de habilidades e itens, cada vez mais a cada nível.",
      en: "All cooldown and recharge times are reduced, more with each level.",
    },
    // "Out of Time" confirmada colecionável de verdade pelo usuário em
    // 06/dez/2026 (saiu de lockedVariants) — ver EXTRA_VARIANTS. "Frozen"
    // confirmada em 17/dez/2026, antes mesmo do "COMING DEC 24" anunciado
    // pelo fortnite.gg (saiu de lockedVariants também).
    onlyVariants: ["infinite", "out-of-time", "frozen"],
    variantImages: {
      infinite: "img/sprites/nox-infinite.png",
      "out-of-time": "img/sprites/nox-out-of-time.png",
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Nox_Frozen_L"),
    },
  }),
  makeElemental({
    id: "dirk",
    en: "Dirk",
    pt: "Sombrio",
    rarity: "Legendary",
    season: 44,
    ability: {
      pt: "Fique agachado por alguns segundos para ficar camuflado por um tempo que aumenta a cada nível.",
      en: "Crouch for a few seconds to become cloaked for a duration that grows each level.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Assassin_Frozen_L"),
      infinite: "img/sprites/dirk-infinite.png",
    },
  }),
  makeElemental({
    id: "cammo",
    en: "Cammo",
    pt: "Guerrilheiro",
    rarity: "Legendary",
    season: 44,
    ability: {
      pt: "Ganha munição a cada nível; no nível máximo, toda eliminação rende munição.",
      en: "Gain ammo with each level up; at max level, every elimination grants ammo.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Commando_Frozen_L"),
      infinite: "img/sprites/cammo-infinite.png",
    },
  }),
  makeElemental({
    id: "maddival",
    en: "Maddival",
    pt: "Cavaleiro",
    rarity: "Epic",
    season: 44,
    ability: {
      pt: "Gera uma Shield Bubble Jr. quando seu Escudo quebra, com duração que aumenta a cada nível.",
      en: "Spawns a Shield Bubble Jr. when your Shield breaks, with a duration that grows each level.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Knight_Frozen_L"),
      infinite: "img/sprites/maddival-infinite.png",
    },
  }),
  makeElemental({
    id: "burdie",
    en: "Burdie",
    pt: "Piupiu",
    rarity: "Epic",
    season: 44,
    ability: {
      pt: "Companheiros de equipe por perto recebem parte de qualquer consumível de cura que você usar, cada vez mais a cada nível.",
      en: "Nearby squadmates get a portion of any healing consumable you use, growing each level.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Burdee_Frozen_L"),
      infinite: "img/sprites/burdie-infinite.png",
    },
  }),
  makeElemental({
    id: "durrry",
    en: "Durrry",
    pt: "Durrr",
    rarity: "Epic",
    season: 44,
    ability: {
      pt: "Você pode achar comida ao saquear contêineres, e a comida cura mais, com chance maior a cada nível.",
      en: "You can find food when looting containers, and food heals you more, with better odds each level.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Durr_Frozen_L"),
      infinite: "img/sprites/durrry-infinite.png",
    },
  }),
  makeElemental({
    id: "stitchup",
    en: "Stitchup",
    pt: "Médico",
    rarity: "Rare",
    season: 44,
    ability: {
      pt: "Itens de cura curam mais, com um bônus que aumenta a cada nível.",
      en: "All healing items heal more, with a bonus that grows each level.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Dr_Frozen_L"),
      infinite: "img/sprites/stitchup-infinite.png",
    },
  }),
  makeElemental({
    id: "fixem",
    en: "Fixem",
    pt: "Mecânico",
    rarity: "Rare",
    season: 44,
    ability: {
      pt: "Veículos que você dirige ganham vida extra e gastam combustível mais devagar, cada vez mais a cada nível.",
      en: "Vehicles you ride have extra Health and use fuel more slowly, improving each level.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Motorhead_Frozen_L"),
      infinite: "img/sprites/fixem-infinite.png",
    },
  }),
  makeElemental({
    id: "specks",
    en: "Specks",
    pt: "Sabichinho",
    rarity: "Rare",
    season: 44,
    ability: {
      pt: "Os outros Sprites no seu inventário ganham uma porcentagem do XP de Elemental que você ganha, cada vez mais a cada nível.",
      en: "Other Sprites in your inventory gain a percentage of the Sprite XP you earn, growing each level.",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Owl_Frozen_L"),
      infinite: "img/sprites/specks-infinite.png",
    },
  }),
  // Pepp, Chiri, Snowbud e Glitch: confirmados pelo usuário em 17/dez/2026,
  // achados na listagem completa do fortnite.gg (fortnite.gg/sprites?season=all)
  // — ainda não listados na Fandom (por isso não saem sozinhos via
  // scripts/update-sprites.mjs). Ícone (base + variante Infinite) hotlink
  // do fortnite.gg (GG_ITEM, mesmo esquema do Amendoim Queimado e dos
  // Sprites da Temporada 41): sem arte local do GameRant pra estes ainda.
  // Pepp e Glitch mostravam "Spotted in tests!" como local na própria
  // página do fortnite.gg — sinal de que podiam não estar liberados de
  // verdade no jogo ainda (mesmo caso do Fin antes de confirmado). Os dois
  // já confirmados disponíveis pelo usuário (ver comentário em cada
  // entrada). Chiri e Snowbud nunca tiveram esse aviso.
  makeElemental({
    id: "pepp",
    en: "Pepp",
    pt: "Pimento",
    rarity: "Rare",
    season: 44,
    // Confirmado disponível de verdade pelo usuário em 17/dez/2026, apesar
    // do "Spotted in tests!" que o fortnite.gg mostrava.
    ability: {
      pt: "Ao correr, fica Picante por alguns segundos. O tempo de recarga diminui a cada subida de nível!",
      en: "When you sprint, gain Spicy for a few seconds. Decreased cooldown with each Level Up!",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Habanero_L"),
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Habanero_Frozen_L"),
      infinite: GG_ITEM("T_Icon_BR_Creature_Sprite_Habanero_Infinite_L"),
    },
  }),
  makeElemental({
    id: "chiri",
    en: "Chiri",
    pt: "Pompom",
    rarity: "Epic",
    season: 44,
    ability: {
      pt: "Você é reanimado e reanima seus aliados mais rápido. A velocidade de reanimação aumenta a cada subida de nível!",
      en: "You get revived and revive your allies faster. Revive speed increases with each Level Up!",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Cheer_L"),
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Cheer_Frozen_L"),
      infinite: GG_ITEM("T_Icon_BR_Creature_Sprite_Cheer_Infinite_L"),
    },
  }),
  makeElemental({
    id: "snowbud",
    en: "Snowbud",
    pt: "Nevudo",
    rarity: "Legendary",
    season: 44,
    ability: {
      pt: "Potencializa seu deslizar com gelo, deslizando mais rápido. A velocidade aumenta a cada subida de nível!",
      en: "Power up your sliding with ice, allowing you to slide faster. Speed increases with each Level Up!",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Snowman_L"),
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Snowman_Frozen_L"),
      infinite: GG_ITEM("T_Icon_BR_Creature_Sprite_Snowman_Infinite_L"),
    },
  }),
  makeElemental({
    id: "glitch",
    en: "Glitch",
    pt: "Bugado",
    rarity: "Mythic",
    season: 44,
    // Confirmado disponível de verdade pelo usuário em 18/dez/2026, apesar
    // do "Spotted in tests!" que o fortnite.gg mostrava (mesmo caso do
    // Pepp antes). Era o último dos 4 Sprites novos ainda marcado assim.
    ability: {
      pt: "Melhora um item aleatório do inventário do jogador a cada subida de nível!",
      en: "Upgrades a random item in the player's inventory with each Level Up!",
    },
    onlyVariants: ["infinite"],
    lockedVariants: ["frozen"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Glitch_L"),
    variantImages: {
      frozen: GG_ITEM("T_Icon_BR_Creature_Sprite_Glitch_Frozen_L"),
      infinite: GG_ITEM("T_Icon_BR_Creature_Sprite_Glitch_Infinite_L"),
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
    pt: "Água",
    rarity: "Rare",
    season: 41,
    // Arte local (GameRant) já existe no repo pra estes 7, apesar de serem
    // de uma temporada anterior — não dá pra deixar o `season === 44` do
    // makeElemental escolher sozinho.
    image: "img/sprites/water-base.png",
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
    pt: "Fantasma",
    rarity: "Epic",
    season: 41,
    image: "img/sprites/ghost-base.png",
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
    pt: "Embananado Bisbilhoteiro",
    rarity: "Legendary",
    season: 41,
    image: "img/sprites/peeky-peely-base.png",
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
    pt: "Ar",
    rarity: "Rare",
    season: 41,
    image: "img/sprites/air-base.png",
    ability: {
      pt: "Corre mais rápido e pula mais alto enquanto está correndo, sem dano de queda.",
      en: "Move faster and jump higher while sprinting, with no fall damage.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "holofoil"],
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
    pt: "Sete",
    rarity: "Legendary",
    season: 41,
    image: "img/sprites/seven-base.png",
    ability: {
      pt: "Mostra as pegadas dos inimigos para todo o seu Esquadrão.",
      en: "Makes enemy footsteps visible to your whole Squad.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "holofoil"],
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
    season: 41,
    image: "img/sprites/aura-base.png",
    ability: {
      pt: "Ganha uma carga de Shock Rock ao causar dano suficiente em inimigos.",
      en: "Gain a Shock Rock charge after dealing enough damage to enemies.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "gem"],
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
    pt: "Ponto Zero",
    rarity: "Mythic",
    season: 41,
    image: "img/sprites/zero-point-base.png",
    ability: {
      pt: "Gera uma Shield Bubble Jr. quando você usa um item de cura em si mesmo.",
      en: "Spawns a Shield Bubble Jr. when you use a healing item on yourself.",
    },
    onlyVariants: [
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

// Sprites de temporadas anteriores à Infinite, pedidos pelo usuário em
// 09/dez/2026 pra o app acompanhar a coleção completa (não só a temporada
// atual) e poder filtrar por temporada. Raridade, variantes catalogadas e
// número do Sprite vêm do fortnite.gg (fortnite.gg/sprites?season=all,
// 09/dez/2026) — cada Sprite só entra com as variantes que o fortnite.gg
// realmente lista pra ele (nunca um conjunto "padrão" assumido: foi
// exatamente essa suposição, aplicada aos 7 Sprites que retornam, que
// causou o engano de 09/dez/2026 corrigido acima em RETURNING_SPRITES).
// Nome em PT e habilidade vêm da curadoria já publicada deste app quando
// esses Sprites estavam na temporada atual (git history, commits antes de
// 62b1a0d e ba25bc7) — só a imagem muda (wiki/IGN em vez de arte local, que
// não existe mais no repo pra eles).
//
// Imagem: confirmado em 09/dez/2026 que o Special:FilePath da Fandom
// (WIKI_ITEM) está retornando 403 de verdade no redirect final (não só a
// página normal da wiki, que já estava bloqueada — ver update-sprites.mjs),
// então os 35 Sprites das Temporadas 41/43 (que não têm entrada em
// IGN_ART) ficam sem imagem de verdade por enquanto — caem no fallback de
// letra do app (iconFallback), não é bug. Os 27 da Temporada 42 usam
// IGN_ART (oyster.ignimgs.com), confirmado funcionando.

// ---- Temporada 41 (pré-Chapter 7 "Override") ----
const SEASON_41_SPRITES = [
  makeElemental({
    id: "earth",
    en: "Earth",
    pt: "Terra",
    rarity: "Rare",
    season: 41,
    ability: {
      pt: "Aumenta a chance de encontrar itens raros dentro de baús.",
      en: "Increases your chance of finding rare items in chests.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "gem", "cube", "quack"],
    // Ícones confirmados em fortnite.gg/sprites?season=41 (09/dez/2026) —
    // o palpite de nome de arquivo da Fandom (WIKI_ITEM) estava errado pra
    // esse grupo inteiro de Sprites e ficava escondido pelo fallback de
    // imagem quebrada do app (ver comentário em GG_ITEM, mais acima).
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Earth_Ch7S3_UI_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Earth_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Earth_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Earth_Galaxy_ui_L"),
      gem: GG_ITEM("T_Icon_BR_Creature_Sprite_Earth_Gem_ui_L"),
      cube: GG_ITEM("T_Icon_BR_Creature_Sprite_Earth_Cube_ui_L"),
      quack: GG_ITEM("T_Icon_BR_Creature_Sprite_Earth_Quack_ui_L"),
    },
  }),
  makeElemental({
    id: "fire",
    en: "Fire",
    pt: "Fogo",
    rarity: "Rare",
    season: 41,
    ability: {
      pt: "Cria uma explosão de dano extra depois de acertar o mesmo inimigo repetidas vezes.",
      en: "Creates a burst of extra damage after hitting the same enemy repeatedly.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "holofoil", "cube", "quack"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Fire_Unvault_Ch7S3_ui_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Fire_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Fire_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Fire_Galaxy_ui_L"),
      holofoil: GG_ITEM("T_Icon_BR_Creature_Sprite_Fire_Holofoil_ui_L"),
      cube: GG_ITEM("T_Icon_BR_Creature_Sprite_Fire_Cube_ui_L"),
      quack: GG_ITEM("T_Icon_BR_Creature_Sprite_Fire_Quack_ui_L"),
    },
  }),
  makeElemental({
    id: "duck",
    en: "Duck",
    pt: "Pato",
    rarity: "Epic",
    season: 41,
    ability: {
      pt: "Emotar ou usar o Jam recupera escudo.",
      en: "Emoting or Jamming replenishes shields.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "gem"],
    image: GG_ITEM("T_Icon_BR_Duck_Default_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Duck_Gold_L"),
      gummy: GG_ITEM("T_Icon_BR_Duck_Candy_L"),
      galaxy: GG_ITEM("T_Icon_BR_Duck_Galaxy_L"),
      gem: GG_ITEM("T_Icon_BR_Duck_Gem_L"),
    },
  }),
  makeElemental({
    id: "demon",
    en: "Demon",
    pt: "Demônio",
    rarity: "Epic",
    season: 41,
    ability: {
      pt: "Rouba um pouco de vida e escudo ao eliminar um oponente.",
      en: "Siphons some health and shields when you eliminate an opponent.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "gem"],
    image: GG_ITEM("T_Icon_BR_RedDemon_Default_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_RedDemon_Gold_L"),
      gummy: GG_ITEM("T_Icon_BR_RedDemon_Candy_L"),
      galaxy: GG_ITEM("T_Icon_BR_RedDemon_Galaxy_L"),
      gem: GG_ITEM("T_Icon_BR_RedDemon_Gem_L"),
    },
  }),
  makeElemental({
    id: "king",
    en: "King",
    pt: "Rei",
    rarity: "Epic",
    season: 41,
    ability: {
      pt: "Sua picareta causa mais dano.",
      en: "Your pickaxe deals more damage.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "holofoil"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_King_ui_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_King_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_King_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_King_Galaxy_ui_L"),
      holofoil: GG_ITEM("T_Icon_BR_Creature_Sprite_King_Holofoil_ui_L"),
    },
  }),
  makeElemental({
    id: "dream",
    en: "Dream",
    pt: "Sonhos",
    rarity: "Legendary",
    season: 41,
    ability: {
      pt: "Dropa loot aleatório a cada level up, culminando em itens lendários no nível máximo.",
      en: "Drops random loot at every level up, culminating in legendary items at max level.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "cube"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Sleepy_ui_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Sleepy_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Sleepy_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Sleepy_Galaxy_ui_L"),
      cube: GG_ITEM("T_Icon_BR_Creature_Sprite_Sleepy_Cube_ui_L"),
    },
  }),
  makeElemental({
    id: "punk",
    en: "Punk",
    rarity: "Legendary",
    season: 41,
    ability: {
      pt: "Chance de munição infinita ou recarga automática.",
      en: "Chance for infinite ammo or auto-reload.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "cube"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Punk_ui_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Punk_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Punk_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Punk_Galaxy_ui_L"),
      cube: GG_ITEM("T_Icon_BR_Creature_Sprite_Punk_Cube_ui_L"),
    },
  }),
  makeElemental({
    id: "burnt-peanut",
    en: "Burnt Peanut",
    pt: "Amendoim Queimado",
    rarity: "Mythic",
    season: 41,
    ability: {
      pt: "Mais chance de encontrar loot extra ao eliminar jogadores.",
      en: "Higher chance of finding extra loot when eliminating players.",
    },
    // URL confirmada pelo usuário em 09/dez/2026 (abriu a página no próprio
    // celular, fora do ambiente bloqueado) — nunca teve ícone próprio antes
    // (ver comentário em RETURNING_SPRITES/SEASON_43_SPRITES), essa é nova.
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_BurntPeanut_ui_L"),
  }),
  makeElemental({
    id: "fishy",
    en: "Fishy",
    pt: "Peixoto",
    rarity: "Rare",
    season: 41,
    ability: {
      pt: "Aumenta bastante a velocidade de natação e dá um boost de velocidade ao levar dano.",
      en: "Greatly increases swim speed and grants a speed boost when you take damage.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "cube"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Fishy_ui_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Fishy_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Fishy_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Fishy_Galaxy_ui_L"),
      cube: GG_ITEM("T_Icon_BR_Creature_Sprite_Fishy_Cube_L"),
    },
  }),
  makeElemental({
    id: "striker",
    en: "Striker",
    pt: "Atacante",
    rarity: "Epic",
    season: 41,
    ability: {
      pt: "Ganha Overdrive ao subir (Mantle) ou saltar obstáculos (Hurdle).",
      en: "Gain Overdrive when you Mantle or Hurdle.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "holofoil"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Soccer_ui_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Soccer_Gold_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Soccer_Candy_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Soccer_Galaxy_L"),
      holofoil: GG_ITEM("T_Icon_BR_Creature_Sprite_Soccer_Holofoil_L"),
    },
  }),
  makeElemental({
    id: "boss",
    en: "Boss",
    pt: "Chefe",
    rarity: "Legendary",
    season: 41,
    ability: {
      pt: "Aumenta o HP e o Shield máximos.",
      en: "Increases your maximum HP and Shield.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "cube"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Boss_ui_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Boss_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Boss_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Boss_Galaxy_ui_L"),
      cube: GG_ITEM("T_Icon_BR_Creature_Sprite_Boss_Cube_ui_L"),
    },
  }),
  makeElemental({
    id: "grim-reaper",
    en: "Grim",
    pt: "Ceifador",
    rarity: "Mythic",
    season: 41,
    ability: {
      pt: "Marca no seu HUD, por um tempo, qualquer inimigo que te atacar.",
      en: "Marks any enemy who attacks you on your HUD for a duration.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "gem", "holofoil", "cube"],
    image: GG_ITEM("T_Icon_BR_GrimReaper_Default_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_GrimReaper_Gold_L"),
      gummy: GG_ITEM("T_Icon_BR_GrimReaper_Candy_L"),
      galaxy: GG_ITEM("T_Icon_BR_GrimReaper_Galaxy_L"),
      gem: GG_ITEM("T_Icon_BR_GrimReaper_Gem_L"),
      holofoil: GG_ITEM("T_Icon_BR_GrimReaper_Holofoil_L"),
      cube: GG_ITEM("T_Icon_BR_GrimReaper_Cube_L"),
    },
  }),
  makeElemental({
    id: "batman",
    en: "Batman",
    rarity: "Mythic",
    season: 41,
    ability: {
      pt: "Permite lançar-se no ar e abrir a Capa do Batman, funcionando como um planador extra durante a partida.",
      en: "Lets you launch into the air and deploy the Bat Cape, working as an extra glider during the match.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "holofoil", "cube"],
    image: GG_ITEM("T_Icon_BR_FossilMeal_Default_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_FossilMeal_Gold_L"),
      gummy: GG_ITEM("T_Icon_BR_FossilMeal_Candy_L"),
      galaxy: GG_ITEM("T_Icon_BR_FossilMeal_Galaxy_L"),
      holofoil: GG_ITEM("T_Icon_BR_FossilMeal_Holofoil_L"),
      cube: GG_ITEM("T_Icon_BR_FossilMeal_Cube_L"),
    },
  }),
  makeElemental({
    id: "pollo",
    en: "Pollo",
    rarity: "Mythic",
    season: 41,
    ability: {
      pt: "Regenera aos poucos o escudo seu e do seu esquadrão por um tempo após uma eliminação.",
      en: "Slowly regenerates shield for you and your squad for a while after an elimination.",
    },
    image: GG_ITEM("T_Icon_BR_CompanyStargazer_Default_L"),
  }),
  makeElemental({
    id: "vini-jr",
    en: "Vini Jr.",
    rarity: "Mythic",
    season: 41,
    ability: {
      pt: "Deixa o deslizar destrutivo por um tempo após correr, derrubando estruturas e inimigos; acertar um inimigo com o deslizar aumenta a cadência de tiro e a recarga.",
      en: "Makes sliding destructive for a while after sprinting, breaking structures and hitting enemies; slide-kicking an enemy boosts fire rate and reload speed.",
    },
    image: GG_ITEM("T_Icon_BR_CokeParmesan_Default_L"),
  }),
  makeElemental({
    id: "ironmouse",
    en: "Ironmouse",
    rarity: "Mythic",
    season: 41,
    ability: {
      pt: "Regenera vida aos poucos quando ela está baixa, ficando furtivo e com gravidade reduzida enquanto isso.",
      en: "Regenerates health over time when it's low, gaining Cloak and low gravity while regenerating.",
    },
    image: GG_ITEM("T_Icon_BR_PedicureAntacid_L"),
  }),
  makeElemental({
    id: "john-wick",
    en: "John Wick",
    rarity: "Mythic",
    season: 41,
    image: GG_ITEM("T_Icon_Reload_FillerGrunt_icon_L"),
    ability: {
      pt: "Revela inimigos próximos depois de eliminar ou nocautear alguém.",
      en: "Reveals nearby enemies after eliminating or knocking someone.",
    },
  }),
  makeElemental({
    id: "lootin-llama",
    en: "Lootin' Llama",
    pt: "Llama do Saque",
    rarity: "Legendary",
    season: 41,
    ability: {
      pt: "Chance de ganhar uma melhoria de arma ao abrir caixas de munição.",
      en: "Chance to get a weapon upgrade when opening ammo boxes.",
    },
    onlyVariants: ["gold", "gummy", "galaxy", "gem"],
    image: GG_ITEM("T_Icon_BR_Creature_Sprite_Llama_ui_L"),
    variantImages: {
      gold: GG_ITEM("T_Icon_BR_Creature_Sprite_Llama_Gold_ui_L"),
      gummy: GG_ITEM("T_Icon_BR_Creature_Sprite_Llama_Candy_ui_L"),
      galaxy: GG_ITEM("T_Icon_BR_Creature_Sprite_Llama_Galaxy_ui_L"),
      gem: GG_ITEM("T_Icon_BR_Creature_Sprite_Llama_Gem_ui_L"),
    },
  }),
];

// ---- Temporada 42 ("Override") ----
const SEASON_42_SPRITES = [
  makeElemental({
    id: "8-bit",
    en: "8-Bit",
    rarity: "Rare",
    season: 42,
    ability: {
      pt: "Garante uma Espingarda 8-Bit no primeiro baú que você abrir, com multiplicador de pontuação.",
      en: "Find an 8-Bit Shotgun in your first Chest and gain a score multiplier for it.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "adventure",
    en: "Adventure",
    pt: "Aventura",
    rarity: "Rare",
    season: 42,
    ability: {
      pt: "Melhora um item aleatório do seu inventário a cada nível.",
      en: "Upgrade a random item in your inventory at each Level.",
    },
    onlyVariants: ["gold", "cheat-master", "quack", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "bush",
    en: "Bush",
    pt: "Arbusto",
    rarity: "Rare",
    season: 42,
    ability: {
      pt: "Cria um Arbusto em você depois de um tempo. No nível máximo, ganha outro a cada eliminação.",
      en: "Spawns a Bush on you after a duration. At max Level, gain a Bush on elimination.",
    },
    onlyVariants: ["gold", "cheat-master", "quack", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "jonesy",
    en: "Jonesy",
    rarity: "Rare",
    season: 42,
    ability: {
      pt: "Recupera um pouco de vida ou escudo pouco depois de levar dano.",
      en: "After a short duration, recover some Health or Shield after being damaged.",
    },
    onlyVariants: ["gold", "cheat-master", "quack", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "onigiri",
    en: "Onigiri",
    rarity: "Rare",
    season: 42,
    ability: {
      pt: "Concede Sobrecarga depois de usar um item consumível, com duração maior a cada nível.",
      en: "Grants Overdrive after using a Consumable item, lasting longer per level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "storm-scout",
    en: "Storm Scout",
    pt: "Meteorológico",
    rarity: "Rare",
    season: 42,
    ability: {
      pt: "Concede Sobrecarga e Energia infinita depois que você toma 10 de dano da tempestade e, no nível máximo, revela onde os próximos círculos vão fechar.",
      en: "Grants Overdrive and unlimited Energy after you take 10 Storm damage, and at max level reveals where future circles will land.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "overshield",
    en: "Overshield",
    pt: "Sobrescudo",
    rarity: "Rare",
    season: 42,
    ability: {
      pt: "Concede Sobrescudo, com a quantidade aumentando a cada nível.",
      en: "Grants Overshield, with the amount increasing at higher Levels.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "mega-man",
    en: "Mega Man",
    rarity: "Rare",
    season: 42,
    image:
      "https://oyster.ignimgs.com/mediawiki/apis.ign.com/fortnite/4/41/Fortnite_mega_man_sprite.png",
    ability: {
      pt: "Reduz o atrito ao deslizar, fazendo você escorregar mais longe — e ainda mais longe em níveis mais altos.",
      en: "Reduces friction while Sliding, so you slide farther — and even farther at higher Levels.",
    },
  }),
  makeElemental({
    id: "sonic",
    en: "Sonic",
    rarity: "Epic",
    season: 42,
    ability: {
      pt: "Aumenta a velocidade de corrida.",
      en: "Sprint faster.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "tails",
    en: "Tails",
    rarity: "Epic",
    season: 42,
    ability: {
      pt: "Permite pairar no ar com a ajuda da cauda, anulando todo o dano de queda.",
      en: "Hover in mid-air with the help of Tails, and cancels all fall damage.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "shadow",
    en: "Shadow",
    rarity: "Epic",
    season: 42,
    ability: {
      pt: "Recarrega as armas automaticamente com o tempo, mesmo as que não estão equipadas.",
      en: "Automatically reload weapons over time, even when unequipped.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "killswitch",
    en: "Killswitch",
    pt: "Disruptor",
    // Raridade corrigida pelo fortnite.gg (season=all, 09/dez/2026): a
    // curadoria anterior deste app tinha como "Epic", mas lá consta como
    // Lendário.
    rarity: "Legendary",
    season: 42,
    ability: {
      pt: "Ative a câmera lenta com precisão melhorada ao mirar enquanto pula.",
      en: "Enter Hangtime with improved accuracy.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "jackrabbit",
    en: "Jackrabbit",
    rarity: "Legendary",
    season: 42,
    ability: {
      pt: "Permite dar mais um pulo enquanto está no ar.",
      en: "Perform another jump while mid-air.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "x-ray",
    en: "X-Ray",
    pt: "Raio-X",
    rarity: "Legendary",
    season: 42,
    ability: {
      pt: "Marca periodicamente os inimigos próximos. A frequência e o raio de detecção aumentam a cada nível.",
      en: "Periodically marks nearby enemies. Frequency and radius increases with each level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "crown",
    en: "Crown",
    pt: "Coroa",
    rarity: "Mythic",
    season: 42,
    ability: {
      pt: "Ganha Coroas extras (Crown Wins) depois de uma Vitória Royale.",
      en: "Gain extra Crown Wins after getting a Victory Royale.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "klombo",
    en: "Klombo",
    pt: "Klimbo",
    rarity: "Mythic",
    season: 42,
    ability: {
      pt: "Concede itens aleatórios a cada nível. Só sobe de nível usando itens consumíveis que dão vida ou escudo.",
      en: "Grants random items at each level. You can only level it up by using consumable items that give Health or Shield.",
    },
    onlyVariants: ["gold", "cheat-master", "quack", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "blinky",
    en: "Blinky",
    rarity: "Legendary",
    season: 42,
    ability: {
      pt: "Concede Camuflagem ao levar dano, que aumenta a cada nível.",
      en: "Grants you Cloak when you take damage, which increases with each level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "crash-bandicoot",
    en: "Crash Bandicoot",
    rarity: "Legendary",
    season: 42,
    ability: {
      pt: "Pule para ativar um ataque giratório que causa dano e arremessa os inimigos para trás. O dano aumenta a cada nível.",
      en: "Jump to trigger a whirlwind attack, which damages and knocks back enemies. Damage increases with each level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "pond",
    en: "Pond",
    pt: "Lago",
    rarity: "Epic",
    season: 42,
    ability: {
      pt: "Concede um Super Pulo depois de pular, ganhando mais cargas com o tempo. A força do Super Pulo aumenta a cada nível.",
      en: "Grants you a Super Jump after jumping, with more charges gained over time. Super Jump strength increases with each level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "morgana",
    en: "Morgana",
    rarity: "Epic",
    season: 42,
    ability: {
      pt: "Aumenta a eficácia dos itens de cura, que aumenta a cada nível.",
      en: "Increases effectiveness of healing items, which increases with each level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "birthday",
    en: "Birthday",
    pt: "Aniversariante",
    rarity: "Rare",
    season: 42,
    ability: {
      pt: "Dá uma chance de receber um pedaço de bolo ao abrir baús.",
      en: "Gives you a chance to receive a piece of cake when opening chests.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "dumpster-dive",
    en: "Dumpster Dive",
    pt: "Catador de Lixo",
    rarity: "Epic",
    season: 42,
    ability: {
      pt: "Aumenta a cura de alimentos e dá uma chance de encontrar comida ao pular para fora de lixeiras e banheiros químicos, ou ao abrir recipientes; a chance de comida aumenta a cada nível.",
      en: "Buffs heals from food and gives you a chance to find food when jumping out of dumpsters and porta potties and opening containers, with better food chance with each level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "vampire",
    en: "Vampire",
    pt: "Vampiro",
    rarity: "Legendary",
    season: 42,
    ability: {
      pt: "Cura você ao causar dano aos inimigos. A quantidade curada aumenta a cada nível.",
      en: "Heals you when you damage enemies. Amount healed increases per level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "the-deer",
    en: "The Deer",
    pt: "O Cervo",
    rarity: "Legendary",
    season: 42,
    ability: {
      pt: "Concede bônus de dano corpo a corpo, que aumenta a cada nível.",
      en: "Buffs melee damage, which increases per level.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "spooky-dash",
    en: "Spooky Dash",
    pt: "Disparada Assustadora",
    rarity: "Mythic",
    season: 42,
    ability: {
      pt: "Concede uma investida que atravessa objetos e paredes. Cada nível reduz o tempo de recarga.",
      en: "Grants you a dash that lets you phase through objects and walls. Each level reduces cooldown.",
    },
    onlyVariants: ["gold", "cheat-master", "quack", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "honey",
    en: "Honey",
    pt: "Mel",
    rarity: "Epic",
    season: 42,
    ability: {
      pt: "Chance de abelhas aparecerem no local do acerto ao causar dano com uma arma de longo alcance.",
      en: "Chance to spawn bees at the hit location upon dealing damage with a ranged weapon.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
  makeElemental({
    id: "one-wish-willow",
    en: "One Wish Willow",
    pt: "Salgueiro do Desejo",
    rarity: "Mythic",
    season: 42,
    ability: {
      pt: "Extrai o Sprite equipado de outros jogadores ao eliminá-los. Empurra tudo ao redor quando leva dano. Fica incomodada quando é removida e marca sua localização no mapa.",
      en: "Extract other players equipped Sprites when eliminating them. Push everything away when damaged. Gets upset when removed and marks you on the map.",
    },
    onlyVariants: ["gold", "cheat-master", "loot-hacker", "bounty-hunter", "trick-or-treat"],
  }),
];

// ---- Temporada 43 ("Treasure Hunters") ----
// Imagem: restaurada do git history (commit e8f53a4, antes da Temporada 5
// ser removida do app em 06/dez/2026) — esses 17 Sprites já tiveram a arte
// baixada do CDN oficial do fortnite.gg e salva local no repo (não é
// hotlink: nenhuma dependência do WAF da Fandom nem do fortnite.gg em si).
// É literalmente o ícone que cada um já usava antes (pedido do usuário em
// 09/dez/2026, depois de notar que a Temporada "Treasure Hunters" tinha
// ficado sem ícone com o fallback de nome da Fandom).
const S43_IMG = (id, variant) => `img/sprites/${id}-${variant || "base"}.png`;
const s43Variants = (id) => ({
  gold: S43_IMG(id, "gold"),
  fortune: S43_IMG(id, "fortune"),
  cursed: S43_IMG(id, "cursed"),
});
const SEASON_43_SPRITES = [
  makeElemental({
    id: "halfpeel-d",
    en: "Halfpeel'd",
    pt: "Descascadinho",
    rarity: "Rare",
    season: 43,
    ability: {
      pt: "Marca eliminações no mapa; o alcance de detecção aumenta a cada nível.",
      en: "Marks eliminations on the map, with a detection range that grows each level.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("halfpeel-d"),
    variantImages: s43Variants("halfpeel-d"),
  }),
  makeElemental({
    id: "re-pete",
    en: "Re-Pete",
    pt: "Repetácio",
    rarity: "Rare",
    season: 43,
    ability: {
      pt: "Recarrega mais rápido, com chance de recuperar munição.",
      en: "Reloads faster, with a chance to get ammo back.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("re-pete"),
    variantImages: s43Variants("re-pete"),
  }),
  makeElemental({
    id: "barry-o-fish",
    en: "Barry O'Fish",
    pt: "Barrilson",
    rarity: "Rare",
    season: 43,
    ability: {
      pt: "Gasta menos estamina ao correr na água; ganha efeito de Tapa no nível máximo.",
      en: "Uses less stamina sprinting in water; gains a Slap effect at max level.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("barry-o-fish"),
    variantImages: s43Variants("barry-o-fish"),
  }),
  makeElemental({
    id: "wayfinder",
    en: "Wayfinder",
    pt: "Localizador",
    // Raridade corrigida pelo fortnite.gg (season=all, 09/dez/2026): a
    // curadoria anterior deste app tinha como "Epic", mas lá consta como Raro.
    rarity: "Rare",
    season: 43,
    ability: {
      pt: "Mostra Sprites por perto e adiciona saque extra aos Baús Enterrados.",
      en: "Shows nearby Sprites; adds extra loot to Buried Chests.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("wayfinder"),
    variantImages: s43Variants("wayfinder"),
  }),
  makeElemental({
    id: "kelper",
    en: "Kelper",
    pt: "Apatilda",
    rarity: "Epic",
    season: 43,
    ability: {
      pt: "Cura você aos poucos na água, com mais cura a cada nível.",
      en: "Heals you over time in water, with bigger heals each level.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("kelper"),
    variantImages: s43Variants("kelper"),
  }),
  makeElemental({
    id: "exmarks",
    en: "Exmarks",
    pt: "Xisconde",
    rarity: "Epic",
    season: 43,
    ability: {
      pt: "Mostra Mapas do Tesouro e Cartazes de Procurado por perto; gera um Mapa do Tesouro no nível máximo.",
      en: "Shows nearby Treasure Maps and Wanted Posters; spawns a Treasure Map at max level.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("exmarks"),
    variantImages: s43Variants("exmarks"),
  }),
  makeElemental({
    id: "chester",
    en: "Chester",
    pt: "Baunardo",
    rarity: "Epic",
    season: 43,
    ability: {
      pt: "Baús podem gerar saque extra; cancela o dano de queda.",
      en: "Chests may spawn extra loot; cancels fall damage.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("chester"),
    variantImages: s43Variants("chester"),
  }),
  makeElemental({
    id: "lil-squibbly",
    en: "Lil' Squibbly",
    pt: "Polvitozinho",
    rarity: "Epic",
    season: 43,
    ability: {
      pt: "Pule em buracos de pesca para ganhar peixes e saque bônus.",
      en: "Jump into fishing holes for fish and bonus loot.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("lil-squibbly"),
    variantImages: s43Variants("lil-squibbly"),
  }),
  makeElemental({
    id: "lil-flacko",
    en: "Lil' Flacko",
    pt: "Flacko Jr.",
    rarity: "Legendary",
    season: 43,
    ability: {
      pt: "Ao pousar, cria uma pequena onda de choque que empurra os oponentes.",
      en: "Landing creates a small shockwave that knocks opponents back.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("lil-flacko"),
    variantImages: s43Variants("lil-flacko"),
  }),
  makeElemental({
    id: "plundarrgh",
    en: "Plundarrgh",
    pt: "Moedonho",
    rarity: "Mythic",
    season: 43,
    ability: {
      pt: "Abrir baús aumenta a velocidade da picareta e de movimento.",
      en: "Opening Chests boosts Pickaxe and movement speed.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("plundarrgh"),
    variantImages: s43Variants("plundarrgh"),
  }),
  makeElemental({
    id: "sweet-dreams",
    en: "Sweet Dreams",
    pt: "Bons Sonhos",
    rarity: "Mythic",
    season: 43,
    ability: {
      pt: "Concede um item aleatório a cada nível; saque Mítico no nível máximo.",
      en: "Grants a random item each level-up, with Mythic loot at max level.",
    },
    image: S43_IMG("sweet-dreams"),
  }),
  makeElemental({
    id: "transponder-snail",
    en: "Transponder Snail",
    pt: "Caracol Telepático",
    rarity: "Legendary",
    season: 43,
    ability: {
      pt: "Concede recursos extras ao coletar itens; companheiros de equipe com este Sprite equipado também recebem um pouco. O bônus aumenta a cada nível.",
      en: "Grants extra resources on pickup, with teammates who also have this Sprite equipped receiving some extra resources as well. The bonus grows each level.",
    },
    image: S43_IMG("transponder-snail"),
  }),
  makeElemental({
    id: "lil-uzi-vert-jr",
    en: "Lil' Uzi Vert Jr.",
    rarity: "Legendary",
    season: 43,
    ability: {
      pt: "Gera um efeito de Chug Splash ao restaurar escudos; a recarga diminui a cada nível.",
      en: "Generates a Chug Splash effect when restoring shields; cooldown decreases each level.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("lil-uzi-vert-jr"),
    variantImages: s43Variants("lil-uzi-vert-jr"),
  }),
  makeElemental({
    id: "sir-oscar-the-second",
    en: "Sir Oscar the Second",
    pt: "Oscar II",
    rarity: "Legendary",
    season: 43,
    ability: {
      pt: "Habilidade ainda não revelada.",
      en: "Ability not yet revealed.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("sir-oscar-the-second"),
    variantImages: s43Variants("sir-oscar-the-second"),
  }),
  makeElemental({
    id: "mini-miku",
    en: "Mini Miku",
    rarity: "Mythic",
    season: 43,
    ability: {
      pt: "Habilidade ainda não revelada.",
      en: "Ability not yet revealed.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("mini-miku"),
    variantImages: s43Variants("mini-miku"),
  }),
  makeElemental({
    id: "squiplash",
    en: "Squiplash",
    pt: "Mô Lusco",
    rarity: "Epic",
    season: 43,
    ability: {
      pt: "Habilidade ainda não revelada.",
      en: "Ability not yet revealed.",
    },
    onlyVariants: ["gold", "fortune", "cursed"],
    image: S43_IMG("squiplash"),
    variantImages: s43Variants("squiplash"),
  }),
  makeElemental({
    id: "zee",
    en: "Zee",
    pt: "Ponto Zé",
    rarity: "Mythic",
    season: 43,
    ability: {
      pt: "Habilidade ainda não revelada.",
      en: "Ability not yet revealed.",
    },
    image: S43_IMG("zee"),
  }),
];

const ELEMENTALS = [
  ...NEW_SPRITES,
  ...RETURNING_SPRITES,
  ...SEASON_41_SPRITES,
  ...SEASON_42_SPRITES,
  ...SEASON_43_SPRITES,
];

// Nome de exibição de cada temporada, pro filtro de temporada do app. Número
// confirmado pelo fortnite.gg (fortnite.gg/sprites?season=all, 09/dez/2026);
// nome é o que a Epic/o app já usava pra ela (41 confirmado pelo usuário em
// 09/dez/2026; 42 e 43 confirmados antes, na curadoria anterior — ver git
// history).
const SEASONS = {
  41: { pt: "Runners", en: "Runners" },
  42: { pt: "Override", en: "Override" },
  43: { pt: "Treasure Hunters", en: "Treasure Hunters" },
  44: { pt: "Fortnite Infinite", en: "Fortnite Infinite" },
};

// Número do Sprite na tela de Sprites do jogo, confirmado pelo fortnite.gg
// (fortnite.gg/sprites?season=all, 09/dez/2026) pras 4 temporadas que ele
// cobre (41 a 44) — é a mesma fonte usada pras variantes/raridades acima.
const SPRITE_NUMBERS = {
  water: 1,
  earth: 5,
  fire: 9,
  duck: 13,
  ghost: 17,
  demon: 37,
  king: 29,
  dream: 21,
  punk: 25,
  "burnt-peanut": 41,
  "zero-point": 33,
  fishy: 58,
  striker: 62,
  aura: 67,
  boss: 49,
  "grim-reaper": 78,
  air: 74,
  seven: 53,
  batman: 139,
  pollo: 148,
  "vini-jr": 149,
  ironmouse: 150,
  "john-wick": 138,
  "peeky-peely": 156,
  "lootin-llama": 151,
  sonic: 185,
  tails: 170,
  shadow: 164,
  "8-bit": 191,
  jackrabbit: 161,
  crown: 188,
  killswitch: 173,
  klombo: 179,
  jonesy: 182,
  adventure: 176,
  bush: 167,
  "storm-scout": 194,
  "mega-man": 92,
  overshield: 83,
  "x-ray": 93,
  onigiri: 97,
  blinky: 120,
  birthday: 127,
  morgana: 213,
  "crash-bandicoot": 135,
  pond: 147,
  "spooky-dash": 219,
  "dumpster-dive": 256,
  "the-deer": 249,
  vampire: 226,
  honey: 267,
  "one-wish-willow": 273,
  "halfpeel-d": 280,
  "re-pete": 283,
  "barry-o-fish": 286,
  wayfinder: 295,
  chester: 289,
  kelper: 298,
  exmarks: 292,
  "lil-squibbly": 302,
  "transponder-snail": 314,
  "lil-flacko": 305,
  "lil-uzi-vert-jr": 308,
  plundarrgh: 311,
  "sweet-dreams": 301,
  squiplash: 321,
  "sir-oscar-the-second": 326,
  "mini-miku": 332,
  zee: 338,
  nox: 345,
  specks: 348,
  stitchup: 343,
  fixem: 350,
  burdie: 352,
  maddival: 342,
  durrry: 359,
  cammo: 357,
  dirk: 340,
  fin: 354,
};
ELEMENTALS.forEach((e) => {
  e.image = e.image || ignArt(e.id, "base") || WIKI_ITEM(e.wikiName);
  e.variants = e.noVariants ? [] : makeVariants(e);
  if (SPRITE_NUMBERS[e.id] != null) e.number = SPRITE_NUMBERS[e.id];
});
// Ordem padrão = numérica (sort estável: sem número, mantém a ordem da lista).
ELEMENTALS.sort(
  (a, b) => (a.number ?? Infinity) - (b.number ?? Infinity) || 0
);
