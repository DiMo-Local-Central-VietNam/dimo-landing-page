import type { CitySlug } from '@/entities/route-stop';

export interface FairPriceItem {
  item: string;
  fairRangeVnd: string;
  bestTimeOrTip: string;
}

export interface CityFaqItem {
  question: string;
  answer: string;
}

export interface CityGuideDocument {
  slug: CitySlug;
  name: string;
  seoTitle: string;
  seoDescription: string;
  heroImage: string;
  heroPhotoCredit: string;
  heroPhotoLicenseUrl: string;
  cardStats: string;
  cardSummary: string;
  weatherNote: string;
  editorialIntro: string;
  goldenHourTips: Array<{
    window: string;
    place: string;
    note: string;
    image: string;
    credit: string;
  }>;
  fairPrices: FairPriceItem[];
  rainBackups: Array<{
    name: string;
    area: string;
    whyItWorksInRain: string;
  }>;
  faqs: CityFaqItem[];
}

export const CITY_GUIDES: CityGuideDocument[] = [
  {
    slug: 'hue',
    name: 'Huế',
    seoTitle: 'Huế Local Guide 2026 — Golden Hours, Rain Swaps & Fair Street Prices | DiMo',
    seoDescription:
      'Walk Huế with a local: dawn pines at Từ Hiếu Pagoda, real morning Bún Bò Huế fair prices (35,000–50,000đ), rainy-afternoon garden houses, and zero paid reviews.',
    heroImage: '/places/thien-mu-pagoda.webp',
    heroPhotoCredit: 'Wikimedia Commons · CC BY-SA 4.0',
    heroPhotoLicenseUrl: 'https://commons.wikimedia.org/wiki/Category:Hu%E1%BA%BF',
    cardStats: '68+ verified places · 12 dawn & rain routes',
    cardSummary: 'Dawn pines at Từ Hiếu, garden houses & morning broth.',
    weatherNote: 'Huế rainy season (Oct–Jan): keep indoor timber houses & craft villages ready for 14:00 showers.',
    editorialIntro:
      'Most travelers give Huế four rushed midday hours at the Imperial Citadel, eat at a tour-bus restaurant, and leave thinking Huế is quiet or dreary. Walked at 06:30 AM beside pine-shaded ponds and steaming lemongrass broth stalls, Huế is the most soulful city in Vietnam — easily worth two slow days.',
    goldenHourTips: [
      {
        window: '06:15 – 07:45',
        place: 'Từ Hiếu Pagoda (Thủy Xuân)',
        note: 'Morning mist hangs over the crescent pond where Zen Master Thích Nhất Hạnh studied as a novice.',
        image: '/places/tu-hieu-pagoda.webp',
        credit: 'DiMo Editorial / Wikimedia CC BY-SA',
      },
      {
        window: '07:30 – 09:00',
        place: 'Morning Bún Bò Huế Stalls (Bạch Đằng & Kim Long)',
        note: 'Authentic Huế bowls use thinner round rice noodles, clear lemongrass-shrimp-paste broth, and cost 35,000–50,000đ.',
        image: '/places/bun-bo-hue.webp',
        credit: 'DiMo Editorial',
      },
      {
        window: '16:30 – 18:00',
        place: 'Đầm Chuồn Lagoon (Phú Vang)',
        note: 'Golden reflection over bamboo stilt huts and freshly grilled lagoon seafood 12 km east of town.',
        image: '/places/dam-chuon-lagoon.webp',
        credit: 'Wikimedia Commons · CC BY-SA 4.0',
      },
    ],
    fairPrices: [
      {
        item: 'Bún Bò Huế (morning local stall)',
        fairRangeVnd: '35,000 – 50,000đ',
        bestTimeOrTip: '06:00–08:30 · Order “ít cay” if sensitive to chili',
      },
      {
        item: 'Cơm Hến / Bún Hến (Vỹ Dạ islet)',
        fairRangeVnd: '15,000 – 25,000đ',
        bestTimeOrTip: 'Morning or late afternoon snack',
      },
      {
        item: 'Cà Phê Muối (original Huế salt coffee)',
        fairRangeVnd: '18,000 – 25,000đ',
        bestTimeOrTip: '08:30–10:30 in shaded garden courtyards',
      },
      {
        item: 'Bánh Khoái (crispy Huế pancake)',
        fairRangeVnd: '35,000 – 55,000đ',
        bestTimeOrTip: 'Best hot off the cast-iron pan on rainy afternoons',
      },
      {
        item: 'Chè Hẻm (evening sweet soup alley)',
        fairRangeVnd: '15,000 – 22,000đ',
        bestTimeOrTip: 'After 19:00 · Try chè bột lọc heo quay or hạt sen',
      },
      {
        item: 'Imperial City — Đại Nội (Adult Ticket)',
        fairRangeVnd: '200,000đ (official)',
        bestTimeOrTip: 'Enter via Hiển Nhơn gate before 09:00',
      },
    ],
    rainBackups: [
      {
        name: 'An Hiên Garden House (Kim Long)',
        area: '58 Nguyễn Phúc Nguyên',
        whyItWorksInRain: 'Covered 19th-century rường timber hall looking onto a rain-rippled lotus screen.',
      },
      {
        name: 'Thanh Tiên Paper Flower Village',
        area: 'Phú Mậu (15 min Grab)',
        whyItWorksInRain: 'Hands-on bamboo & dyed-paper lotus crafting inside an artisan family home.',
      },
      {
        name: 'Cung An Định Palace Interiors',
        area: '179B Phan Đình Phùng',
        whyItWorksInRain: 'Restored early-20th-century Khải Tường Pavilion murals completely sheltered from downpours.',
      },
    ],
    faqs: [
      {
        question: 'How many days should I spend in Huế?',
        answer:
          'At least 2 full days. One day only covers the Citadel surface; a second morning unlocks pine-forested pagodas, garden houses in Kim Long, and lagoon twilight at Đầm Chuồn.',
      },
      {
        question: 'What if it rains during my trip to Huế?',
        answer:
          'Huế drizzle ("mưa Huế") is part of the city’s poetry when you swap exposed royal tombs for timber garden houses, Thanh Tiên paper-flower workshops, salt-coffee courtyards, and sizzling Bánh Khoái.',
      },
      {
        question: 'Does any restaurant pay to be recommended on DiMo?',
        answer:
          'Never. No one pays to be listed on DiMo. Every place is visited in person by locals with fair price ranges recorded on site.',
      },
    ],
  },
  {
    slug: 'hoi-an',
    name: 'Hội An',
    seoTitle: 'Hội An Local Guide 2026 — 06:00 AM Crowd Clock, Cao Lầu & Fair Prices | DiMo',
    seoDescription:
      'See Hội An without the 7:00 PM crowds: dawn lantern alleys, Bá Lễ well-water Cao Lầu, Cẩm Châu paddy trails, and rain-ready silent tea houses.',
    heroImage: '/places/hoian-old-town-dawn.webp',
    heroPhotoCredit: 'DiMo Editorial / Wikimedia CC BY-SA',
    heroPhotoLicenseUrl: 'https://commons.wikimedia.org/wiki/Category:H%E1%BB%99i_An',
    cardStats: '45+ verified places · Old Town crowd clock',
    cardSummary: '06:00 AM lantern alleys, family Cao Lầu & craft villages.',
    weatherNote: 'Avoid Old Town core between 18:00–20:30 peak bus hours; walk at 06:00–08:00 AM instead.',
    editorialIntro:
      'Hội An is two completely different towns depending on your watch. At 7:00 PM, Trần Phú Street is shoulder-to-shoulder. At 6:15 AM, morning light hits mossy ochre walls while elders carry market baskets in near silence. DiMo schedules your day around that exact crowd clock.',
    goldenHourTips: [
      {
        window: '06:00 – 07:45',
        place: 'Old Town Yellow Alleys & Thu Bồn Riverfront',
        note: 'Walk Trần Phú, Nguyễn Thái Học, and the Japanese Covered Bridge before ticket booths and tour vans wake up.',
        image: '/places/hoian-old-town-dawn.webp',
        credit: 'DiMo Editorial',
      },
      {
        window: '07:45 – 09:15',
        place: 'Traditional Cao Lầu & White Rose Dumplings',
        note: 'Real Cao Lầu noodles get their firm bite from wood-ash lye and water drawn from ancient Bá Lễ well.',
        image: '/places/cao-lau-hoian.webp',
        credit: 'DiMo Editorial',
      },
      {
        window: '15:30 – 17:30',
        place: 'Cẩm Châu & Trà Quế Herb Village Lanes',
        note: 'Cycle car-free footpaths through basil, perilla, and water-palm canals as coastal heat softens.',
        image: '/places/stay-cam-chau-homestay.webp',
        credit: 'DiMo Editorial',
      },
    ],
    fairPrices: [
      {
        item: 'Cao Lầu Hội An (local family shop)',
        fairRangeVnd: '35,000 – 50,000đ',
        bestTimeOrTip: 'Morning through lunch · Ask for extra Trà Quế herbs',
      },
      {
        item: 'Bánh Mì Hội An (crispy baguette)',
        fairRangeVnd: '25,000 – 35,000đ',
        bestTimeOrTip: 'Skip 40-minute viral queues; neighborhood bakeries are just as crisp',
      },
      {
        item: 'Nước Mót (lemongrass-lotus herbal tea)',
        fairRangeVnd: '18,000 – 20,000đ',
        bestTimeOrTip: 'Refreshing mid-morning walk drink',
      },
      {
        item: 'Old Town Heritage Ticket (5 sights)',
        fairRangeVnd: '120,000đ (official)',
        bestTimeOrTip: 'Valid across assembly halls & antique merchant houses',
      },
    ],
    rainBackups: [
      {
        name: 'Reaching Out Silent Tea House',
        area: '131 Trần Phú',
        whyItWorksInRain: 'Peaceful antique timber house serving single-origin Vietnamese teas and handmade biscuits.',
      },
      {
        name: 'Tấn Ký & Phùng Hưng Merchant Houses',
        area: 'Minh An Old Quarter',
        whyItWorksInRain: 'Two-century-old ironwood interiors showing historic flood-level marks and courtyard drainage.',
      },
      {
        name: 'Foldable Silk Lantern Workshop',
        area: 'Cẩm Phô',
        whyItWorksInRain: '90-minute sheltered bamboo-and-silk craft session you can pack flat into carry-on luggage.',
      },
    ],
    faqs: [
      {
        question: 'When is the least crowded time to see Hội An Old Town?',
        answer:
          'Between 06:00 AM and 08:00 AM. The lanterns are still hanging, sunlight glows warm against the yellow lime walls, and tour buses from Đà Nẵng have not arrived yet.',
      },
      {
        question: 'How do I get between Đà Nẵng, Hội An, and Huế?',
        answer:
          'Đà Nẵng to Hội An is a 40-minute ride (~320,000–380,000đ by private car/Grab). Đà Nẵng to Huế over Hải Vân Pass takes 2.5–3 hours by heritage train or scenic car.',
      },
    ],
  },
  {
    slug: 'da-nang',
    name: 'Đà Nẵng',
    seoTitle: 'Đà Nẵng Local Guide 2026 — Dawn Markets, Mì Quảng & Rainy-Day Plans | DiMo',
    seoDescription:
      'Discover local Đà Nẵng beyond resort strips: 05:45 AM Mân Thái basket-boat fish market, Hải Châu Mì Quảng fair prices, and Cham sandstone galleries.',
    heroImage: '/places/early-market-river.webp',
    heroPhotoCredit: 'Wikimedia Commons · CC BY-SA 4.0',
    heroPhotoLicenseUrl: 'https://commons.wikimedia.org/wiki/Category:%C4%90%C3%A0_N%E1%BA%B5ng',
    cardStats: '52+ verified places · Slow coastal living',
    cardSummary: 'Early fish markets, specialty coffee & rainy-day stays.',
    weatherNote: 'Ideal base between Huế and Hội An with fast airport access and sheltered Hải Châu food alleys.',
    editorialIntro:
      'Đà Nẵng looks modern along its bridges, yet five minutes into Hải Châu alleys or north along Mân Thái beach at 05:45 AM you find one of Vietnam’s warmest morning rhythms — fishermen hauling round bamboo basket boats ashore followed by steaming bowls of turmeric Mì Quảng.',
    goldenHourTips: [
      {
        window: '05:45 – 07:00',
        place: 'Mân Thái Fishing Beach (Sơn Trà)',
        note: 'Locals swim at sunrise right beside fishermen sorting fresh squid and anchovies on the sand.',
        image: '/places/early-market-river.webp',
        credit: 'Wikimedia Commons · CC BY-SA 4.0',
      },
      {
        window: '07:15 – 09:00',
        place: 'Hải Châu Neighborhood Mì Quảng & Bún Chả Cá',
        note: 'Cross the Hàn River to the west bank where resident families eat breakfast before work.',
        image: '/places/com-hen-hue.webp',
        credit: 'DiMo Editorial',
      },
      {
        window: '16:00 – 17:45',
        place: 'Sơn Trà Coastal Canopy & Cham Museum',
        note: 'Catch late-afternoon sea breeze or explore 1,000-year-old sandstone sculptures before dinner.',
        image: '/places/thanh-tien-paper-village.webp',
        credit: 'Wikimedia Commons · CC BY-SA 4.0',
      },
    ],
    fairPrices: [
      {
        item: 'Mì Quảng (chicken, shrimp & pork)',
        fairRangeVnd: '30,000 – 45,000đ',
        bestTimeOrTip: 'Morning & lunch · Break the toasted sesame rice cracker on top',
      },
      {
        item: 'Bún Chả Cá Đà Nẵng (fishcake noodle soup)',
        fairRangeVnd: '30,000 – 45,000đ',
        bestTimeOrTip: '06:30–10:00 along Nguyễn Chí Thanh & Hùng Vương',
      },
      {
        item: 'Specialty Pour-Over / Phin Coffee',
        fairRangeVnd: '22,000 – 50,000đ',
        bestTimeOrTip: 'Quiet Hải Châu courtyards with fast Wi-Fi for slow travelers',
      },
      {
        item: 'Museum of Cham Sculpture (Adult)',
        fairRangeVnd: '60,000đ (official)',
        bestTimeOrTip: 'Top rainy-day cultural stop in central Đà Nẵng',
      },
    ],
    rainBackups: [
      {
        name: 'Museum of Cham Sculpture',
        area: '02 Đường 2 Tháng 9',
        whyItWorksInRain: 'Spacious indoor galleries housing original Mỹ Sơn, Trà Kiệu, and Đồng Dương sandstone masterpieces.',
      },
      {
        name: 'Cồn Market Covered Food Court (Chợ Cồn)',
        area: '290 Hùng Vương',
        whyItWorksInRain: 'Roofed local snack stalls serving Bánh Bèo, Bánh Xèo, and avocado ice cream (Kem Bơ) at posted prices.',
      },
      {
        name: 'Hải Châu Roastery & Reading Cafés',
        area: 'Hải Châu 1',
        whyItWorksInRain: 'Dry, quiet second-floor timber and brick cafés built for rainy Central Vietnam afternoons.',
      },
    ],
    faqs: [
      {
        question: 'Which side of Đà Nẵng is best for authentic local food?',
        answer:
          'While Mỹ Khê and An Thượng on the beach side are convenient, crossing the Hàn River into Hải Châu unlocks multi-generation Mì Quảng, Bún Chả Cá, and Chợ Cồn stalls at true local prices.',
      },
      {
        question: 'Is DiMo useful for digital nomads staying a month in Đà Nẵng?',
        answer:
          'Yes — DiMo flags dry, quiet stays, rainy-day indoor ideas, fair street food prices, and weekend train routes up to Huế or down to Hội An.',
      },
    ],
  },
];

export function getCityGuideBySlug(slug: string): CityGuideDocument | undefined {
  return CITY_GUIDES.find((c) => c.slug === slug);
}
