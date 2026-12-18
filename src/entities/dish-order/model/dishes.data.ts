import type { Locale } from '@/shared/i18n';

export interface OrderModifier {
  id: string;
  viClause: string;
  phoneticClause: string;
  label: Record<Locale, string>;
  meaningClause: Record<Locale, string>;
}

export interface SampleDishOrder {
  id: string;
  name: string;
  city: string;
  fairPrice: string;
  bestHours: string;
  image: string;
  baseVi: string;
  basePhonetic: string;
  baseMeaning: Record<Locale, string>;
  defaultModifierIds: string[];
  modifiers: OrderModifier[];
}

export const SAMPLE_DISH_ORDERS: SampleDishOrder[] = [
  {
    id: 'bun-bo-hue',
    name: 'Bún Bò Huế',
    city: 'Huế',
    fairPrice: '35,000 – 50,000đ',
    bestHours: '06:00 – 09:00',
    image: '/places/bun-bo-hue.webp',
    baseVi: 'Cho em một tô bún bò tái nạm',
    basePhonetic: 'cho em moht toh boon baw tai nahm',
    baseMeaning: {
      en: 'One beef noodle soup (rare & flank), please',
      vi: 'Gọi 1 tô bún bò tái nạm chuẩn vị Huế',
      fr: 'Une soupe de nouilles au bœuf (saignant et flanchet), s’il vous plaît',
    },
    defaultModifierIds: ['less-spicy', 'extra-herbs'],
    modifiers: [
      {
        id: 'less-spicy',
        viClause: 'ít cay',
        phoneticClause: 'eet kai',
        label: {
          en: 'Ít cay · Less spicy',
          vi: 'Ít cay · Vừa ớt',
          fr: 'Ít cay · Peu épicé',
        },
        meaningClause: {
          en: 'less spicy',
          vi: 'ít cay',
          fr: 'peu épicé',
        },
      },
      {
        id: 'no-blood-cake',
        viClause: 'không tiết',
        phoneticClause: 'khohm tee-et',
        label: {
          en: 'Không tiết · No blood cake',
          vi: 'Không tiết · Bỏ huyết',
          fr: 'Không tiết · Sans boudin',
        },
        meaningClause: {
          en: 'no blood cake',
          vi: 'không lấy tiết',
          fr: 'sans boudin',
        },
      },
      {
        id: 'extra-herbs',
        viClause: 'thêm rau sống',
        phoneticClause: 'them zow sohm',
        label: {
          en: 'Thêm rau · Extra herbs',
          vi: 'Thêm rau sống',
          fr: 'Thêm rau · Plus d’herbes',
        },
        meaningClause: {
          en: 'extra fresh herbs',
          vi: 'thêm rau sống',
          fr: 'avec herbes fraîches',
        },
      },
      {
        id: 'no-msg',
        viClause: 'không mì chính',
        phoneticClause: 'khohm mee chin',
        label: {
          en: 'Không mì chính · No MSG',
          vi: 'Không mì chính',
          fr: 'Không mì chính · Sans glutamate',
        },
        meaningClause: {
          en: 'no MSG',
          vi: 'không mì chính',
          fr: 'sans glutamate',
        },
      },
    ],
  },
  {
    id: 'com-hen',
    name: 'Cơm Hến Vỹ Dạ',
    city: 'Huế',
    fairPrice: '15,000 – 25,000đ',
    bestHours: '06:30 – 10:00',
    image: '/places/com-hen-hue.webp',
    baseVi: 'Cho em một tô cơm hến',
    basePhonetic: 'cho em moht toh kuhm hen',
    baseMeaning: {
      en: 'One Vỹ Dạ baby clam rice bowl, please',
      vi: 'Gọi 1 tô cơm hến cồn Vỹ Dạ',
      fr: 'Un bol de riz aux palourdes de Vỹ Dạ, s’il vous plaît',
    },
    defaultModifierIds: ['less-chili'],
    modifiers: [
      {
        id: 'less-chili',
        viClause: 'ít ớt',
        phoneticClause: 'eet uht',
        label: {
          en: 'Ít ớt · Mild chili',
          vi: 'Ít ớt · Cay nhẹ',
          fr: 'Ít ớt · Peu de piment',
        },
        meaningClause: {
          en: 'mild chili',
          vi: 'ít ớt',
          fr: 'peu pimenté',
        },
      },
      {
        id: 'no-peanuts',
        viClause: 'không đậu phộng',
        phoneticClause: 'khohm dow fohm',
        label: {
          en: 'Không đậu phộng · No peanuts',
          vi: 'Không đậu phộng',
          fr: 'Không đậu phộng · Sans cacahuètes',
        },
        meaningClause: {
          en: 'no peanuts (allergy)',
          vi: 'không đậu phộng',
          fr: 'sans cacahuètes',
        },
      },
      {
        id: 'light-shrimp-paste',
        viClause: 'ít ruốc',
        phoneticClause: 'eet zoo-ohk',
        label: {
          en: 'Ít ruốc · Light shrimp paste',
          vi: 'Ít mắm ruốc',
          fr: 'Ít ruốc · Peu de pâte de crevette',
        },
        meaningClause: {
          en: 'light shrimp paste',
          vi: 'ít mắm ruốc',
          fr: 'peu de pâte de crevette',
        },
      },
    ],
  },
  {
    id: 'cao-lau-hoian',
    name: 'Cao Lầu Hội An',
    city: 'Hội An',
    fairPrice: '35,000 – 50,000đ',
    bestHours: '07:00 – 13:30',
    image: '/places/cao-lau-hoian.webp',
    baseVi: 'Cho mình một tô cao lầu',
    basePhonetic: 'cho min moht toh kow low',
    baseMeaning: {
      en: 'One bowl of Hội An Cao Lầu noodles, please',
      vi: 'Gọi 1 tô Cao Lầu Hội An truyền thống',
      fr: 'Un bol de nouilles Cao Lầu de Hội An, s’il vous plaît',
    },
    defaultModifierIds: ['extra-greens'],
    modifiers: [
      {
        id: 'extra-greens',
        viClause: 'nhiều rau Trà Quế',
        phoneticClause: 'nyew zow cha kweh',
        label: {
          en: 'Nhiều rau · Extra Trà Quế greens',
          vi: 'Nhiều rau Trà Quế',
          fr: 'Nhiều rau · Plus d’herbes Trà Quế',
        },
        meaningClause: {
          en: 'extra Trà Quế greens',
          vi: 'nhiều rau Trà Quế',
          fr: 'plus d’herbes fraîches',
        },
      },
      {
        id: 'no-pork-rind',
        viClause: 'không tóp mỡ',
        phoneticClause: 'khohm tohp muh',
        label: {
          en: 'Không tóp mỡ · No pork cracklings',
          vi: 'Không tóp mỡ',
          fr: 'Không tóp mỡ · Sans couenne frite',
        },
        meaningClause: {
          en: 'no fried pork cracklings',
          vi: 'không tóp mỡ',
          fr: 'sans couenne frite',
        },
      },
      {
        id: 'chili-on-side',
        viClause: 'ớt để riêng',
        phoneticClause: 'uht deh zee-eng',
        label: {
          en: 'Ớt để riêng · Chili on side',
          vi: 'Ớt tương để riêng',
          fr: 'Ớt để riêng · Piment à part',
        },
        meaningClause: {
          en: 'chili jam on the side',
          vi: 'ớt để riêng',
          fr: 'piment servi à part',
        },
      },
    ],
  },
];
