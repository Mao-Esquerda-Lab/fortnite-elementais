// CONGELADO em 09/dez/2026 — scripts/update-sprites.mjs não busca mais
// códigos (o IGN passou a bloquear a página de códigos do Painel de Admin
// também). Este arquivo continua sendo carregado pelo app com o que já
// tinha; código novo a partir de agora precisa entrar direto, à mão, em
// data/cheat-codes.js. O comentário abaixo descreve o formato antigo.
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
const AUTO_CHEAT_CODES = [
  {
    "id": "suppliesforthehunt",
    "code": "SuppliesForTheHunt",
    "autoAdded": "2026-10-31",
    "reward": {
      "pt": "2x Snack-o'-Lantern",
      "en": "2x Snack-o'-Lantern"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "b1gbodysw3rve",
    "code": "B1GBODYSW3RVE",
    "autoAdded": "2026-10-18",
    "reward": {
      "pt": "Plays Lil Krazy by Yeat",
      "en": "Plays Lil Krazy by Yeat"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "pr1vat3j3t",
    "code": "PR1VAT3J3T",
    "autoAdded": "2026-10-18",
    "reward": {
      "pt": "Plays MARCHING by Yeat",
      "en": "Plays MARCHING by Yeat"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "luhleakyz",
    "code": "LUHLEAKYZ",
    "autoAdded": "2026-10-18",
    "reward": {
      "pt": "Plays Time Passed by Yeat",
      "en": "Plays Time Passed by Yeat"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "door2door4candy",
    "code": "Door2Door4Candy",
    "autoAdded": "2026-10-12",
    "reward": {
      "pt": "2x Extraction Accelerator",
      "en": "2x Extraction Accelerator"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "veryscarypumpkin",
    "code": "VeryScaryPumpkin",
    "autoAdded": "2026-10-05",
    "reward": {
      "pt": "3x Snack-O'-Lantern",
      "en": "3x Snack-O'-Lantern"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "runsystemoverride",
    "code": "runSystemOverride",
    "autoAdded": "2026-10-05",
    "reward": {
      "pt": "5,000 Sprite Dust e (Must complete Part 2 of Geno's Story Quest first)",
      "en": "5,000 Sprite Dust e (Must complete Part 2 of Geno's Story Quest first)"
    },
    "untranslated": true
  },
  {
    "id": "imtherealedgelord",
    "code": "ImTheRealEdgelord",
    "autoAdded": "2026-10-05",
    "reward": {
      "pt": "5,000 Sprite Dust e (Must complete Part 2 of Wrixel (Ziggy)'s Story Quest first)",
      "en": "5,000 Sprite Dust e (Must complete Part 2 of Wrixel (Ziggy)'s Story Quest first)"
    },
    "untranslated": true
  },
  {
    "id": "pumpkinspicelife",
    "code": "PumpkinSpiceLife",
    "autoAdded": "2026-10-01",
    "reward": {
      "pt": "Transforms you into a pumpkin temporarily",
      "en": "Transforms you into a pumpkin temporarily"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "crowsareafraid",
    "code": "CrowsAreAfraid",
    "autoAdded": "2026-10-01",
    "reward": {
      "pt": "Transforms you into a scarecrow temporarily",
      "en": "Transforms you into a scarecrow temporarily"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "ithinkthekeyfoundmechat",
    "code": "IThinkTheKeyFoundMeChat",
    "autoAdded": "2026-10-01",
    "reward": {
      "pt": "1x Extraction Accelerator",
      "en": "1x Extraction Accelerator"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "powerout",
    "code": "POWEROUT",
    "autoAdded": "2026-09-29",
    "reward": {
      "pt": "Five Nights at Freddy's lobby jumpscare",
      "en": "Five Nights at Freddy's lobby jumpscare"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "bonerattler",
    "code": "Bonerattler",
    "autoAdded": "2026-09-28",
    "reward": {
      "pt": "4x Spicy Taco",
      "en": "4x Spicy Taco"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "whocrackedthecode",
    "code": "WhoCrackedTheCode",
    "autoAdded": "2026-09-26",
    "reward": {
      "pt": "40,000 XP",
      "en": "40,000 XP"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "wearetheworldchampionstoday",
    "code": "WeAreTheWorldChampionsToday",
    "autoAdded": "2026-09-26",
    "reward": {
      "pt": "FNCS Sentry Back Bling",
      "en": "FNCS Sentry Back Bling"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "dustysprites",
    "code": "DustySprites",
    "autoAdded": "2026-09-26",
    "reward": {
      "pt": "5,000 Sprite Dust",
      "en": "5,000 Sprite Dust"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "almostscaringseason",
    "code": "AlmostScaringSeason",
    "autoAdded": "2026-09-21",
    "reward": {
      "pt": "2x Cheat Code Locator",
      "en": "2x Cheat Code Locator"
    },
    "untranslated": true,
    "isNew": true
  },
  {
    "id": "9years",
    "code": "9YEARS",
    "autoAdded": "2026-09-21",
    "reward": {
      "pt": "9th Birthday Sprite Spray",
      "en": "9th Birthday Sprite Spray"
    },
    "untranslated": true,
    "isNew": true
  }
];

const AUTO_EXPIRED_CODES = [
  "brb",
  "noprollama"
];

CHEAT_CODES.unshift(
  ...AUTO_CHEAT_CODES.filter((c) => !CHEAT_CODES.some((x) => x.id === c.id))
);

// Reatribui sempre (e não só marca): um código que reaparecer na página sai
// da lista de expirados e volta a valer.
const AUTO_EXPIRED_SET = new Set(AUTO_EXPIRED_CODES);
CHEAT_CODES.forEach((c) => {
  c.expired = AUTO_EXPIRED_SET.has(c.id);
});
