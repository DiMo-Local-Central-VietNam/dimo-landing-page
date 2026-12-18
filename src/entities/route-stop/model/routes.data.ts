import type { Locale } from '@/shared/i18n';

export type CitySlug = 'hue' | 'hoi-an' | 'da-nang';

export interface SampleRouteStop {
  id: string;
  time: string;
  title: string;
  areaAndCost: Record<Locale, string>;
  reason: Record<Locale, string>;
  image: string;
  photoCredit: string;
  isRainSensitive?: boolean;
  rainReplacement?: {
    title: string;
    areaAndCost: Record<Locale, string>;
    reason: Record<Locale, string>;
    image: string;
    photoCredit: string;
  };
}

export interface CitySampleRoute {
  citySlug: CitySlug;
  cityLabel: string;
  routeTitle: Record<Locale, string>;
  summaryMeta: Record<Locale, string>;
  stops: SampleRouteStop[];
}

export const SAMPLE_CITY_ROUTES: Record<CitySlug, CitySampleRoute> = {
  hue: {
    citySlug: 'hue',
    cityLabel: 'Huế',
    routeTitle: {
      en: 'Dawn Pines & Citadel Broth · Huế',
      vi: 'Đồi Thông Sương Sớm & Bún Bò Đầu Ngày · Huế',
      fr: 'Pins à l’Aube & Bouillon Impérial · Huế',
    },
    summaryMeta: {
      en: '4 verified stops · ~260,000đ total fair cost',
      vi: '4 điểm đi thực tế · Tổng chi phí ~260,000đ',
      fr: '4 étapes vérifiées · Budget juste ~260 000đ',
    },
    stops: [
      {
        id: 'hue-tu-hieu',
        time: '06:30',
        title: 'Từ Hiếu Pagoda',
        areaAndCost: {
          en: 'Thủy Xuân · Free entry · Best 06:00–08:00',
          vi: 'Thủy Xuân · Miễn phí · Đẹp nhất 06:00–08:00',
          fr: 'Thủy Xuân · Entrée libre · Idéal 06:00–08:00',
        },
        reason: {
          en: 'Walk the crescent lotus pond under pine mist before tour buses arrive.',
          vi: 'Đi quanh hồ bán nguyệt nghe thông reo trước giờ đoàn khách ghé.',
          fr: 'Marcher autour de l’étang en demi-lune sous les pins avant les groupes.',
        },
        image: '/places/tu-hieu-pagoda.webp',
        photoCredit: 'DiMo Editorial / Wikimedia CC BY-SA',
      },
      {
        id: 'hue-bun-bo',
        time: '07:45',
        title: 'Bún Bò Mệ Kéo',
        areaAndCost: {
          en: '20 Bạch Đằng · Fair price 35,000–50,000đ',
          vi: '20 Bạch Đằng · Giá chuẩn 35,000–50,000đ',
          fr: '20 Bạch Đằng · Prix juste 35 000–50 000đ',
        },
        reason: {
          en: 'First morning lemongrass broth pot ladled fresh before selling out by 09:30.',
          vi: 'Nồi nước dùng sả thơm nhất lúc sớm, thường hết trước 09:30.',
          fr: 'Premier bouillon parfumé à la citronnelle, souvent épuisé dès 09:30.',
        },
        image: '/places/bun-bo-hue.webp',
        photoCredit: 'DiMo Editorial',
      },
      {
        id: 'hue-dai-noi',
        time: '09:15',
        title: 'Imperial City — Đại Nội Huế',
        areaAndCost: {
          en: 'Hiển Nhơn Gate · Official ticket 200,000đ',
          vi: 'Cửa Hiển Nhơn · Vé niêm yết 200,000đ',
          fr: 'Porte Hiển Nhơn · Billet officiel 200 000đ',
        },
        reason: {
          en: 'Enter from the east gate for quiet shaded corridors before midday heat.',
          vi: 'Vào từ cửa Đông vắng đoàn tour và rợp bóng mát trước nắng trưa.',
          fr: 'Entrer par l’est pour profiter des galeries calmes avant la chaleur.',
        },
        image: '/places/hue-imperial-city.webp',
        photoCredit: 'Wikimedia Commons · CC BY-SA 4.0',
      },
      {
        id: 'hue-afternoon-slot',
        time: '14:30',
        title: 'Vọng Cảnh Pine Hill Overlook',
        areaAndCost: {
          en: 'Thủy Biều · Free · Open-air river bend',
          vi: 'Thủy Biều · Miễn phí · Đồi thông ngoài trời',
          fr: 'Thủy Biều · Gratuit · Colline en plein air',
        },
        reason: {
          en: 'Breezy Perfume River bend surrounded by old pine trees.',
          vi: 'Khúc uốn sông Hương lộng gió giữa rừng thông cổ thụ.',
          fr: 'Courbe paisible de la Rivière des Parfums bordée de pins.',
        },
        image: '/places/perfume-river-dawn-pines.webp',
        photoCredit: 'DiMo Editorial',
        isRainSensitive: true,
        rainReplacement: {
          title: 'An Hiên Garden House & Thanh Tiên Craft',
          areaAndCost: {
            en: 'Kim Long · 35,000đ · Covered timber rường house',
            vi: 'Kim Long · 35,000đ · Nhà rường cổ có mái hiên nghe mưa',
            fr: 'Kim Long · 35 000đ · Maison jardin abritée en bois',
          },
          reason: {
            en: 'Rain swap applied: listen to Huế rain over the lotus screen under warm timber eaves.',
            vi: 'Đã đổi lịch mưa: ngồi hiên gỗ nhà rường ngắm mưa rơi xuống hồ bình phong.',
            fr: 'Abri pluie activé : écouter la pluie de Huế sous la charpente ancienne.',
          },
          image: '/places/an-hien-garden-house.webp',
          photoCredit: 'Wikimedia Commons · CC BY-SA 4.0',
        },
      },
    ],
  },
  'hoi-an': {
    citySlug: 'hoi-an',
    cityLabel: 'Hội An',
    routeTitle: {
      en: '06:00 AM Lantern Alleys & Well-Water Cao Lầu · Hội An',
      vi: 'Phố Cổ 6 Giờ Sáng & Cao Lầu Giếng Bá Lễ · Hội An',
      fr: 'Ruelles à 06h00 & Cao Lầu Traditionnel · Hội An',
    },
    summaryMeta: {
      en: '4 verified stops · Beat the 19:00 lantern crowds',
      vi: '4 điểm đi thực tế · Tránh biển người lúc 19:00',
      fr: '4 étapes vérifiées · Évitez la foule de 19h00',
    },
    stops: [
      {
        id: 'ha-old-town-dawn',
        time: '06:15',
        title: 'Trần Phú & Nguyễn Thái Học Alleys',
        areaAndCost: {
          en: ' Minh An · Free · Empty golden streets',
          vi: 'Minh An · Miễn phí · Phố vắng nắng sớm',
          fr: 'Minh An · Gratuit · Ruelles dorées désertes',
        },
        reason: {
          en: 'Experience mossy yellow walls in silence — zero tour buses or selfie sticks.',
          vi: 'Phố tường vàng rêu phong yên tĩnh tuyệt đối trước khi mở quầy lưu niệm.',
          fr: 'Murs ocres moussus dans le calme absolu avant l’arrivée des cars.',
        },
        image: '/places/hoian-old-town-dawn.webp',
        photoCredit: 'DiMo Editorial',
      },
      {
        id: 'ha-cao-lau',
        time: '07:40',
        title: 'Cao Lầu Không Gian Xanh',
        areaAndCost: {
          en: '687 Hai Bà Trưng · Fair price 35,000–45,000đ',
          vi: '687 Hai Bà Trưng · Giá chuẩn 35,000–45,000đ',
          fr: '687 Hai Bà Trưng · Prix juste 35 000–45 000đ',
        },
        reason: {
          en: 'Chewy ash-lye noodles made with Bá Lễ well water and smoky char siu.',
          vi: 'Sợi mì tro củi giếng Bá Lễ dai giòn ăn kèm thịt xá xíu rim đậm.',
          fr: 'Nouilles fermes préparées à l’eau du puits Bá Lễ et porc laqué.',
        },
        image: '/places/cao-lau-hoian.webp',
        photoCredit: 'DiMo Editorial',
      },
      {
        id: 'ha-early-market',
        time: '09:15',
        title: 'Cam Châu Paddy Paths',
        areaAndCost: {
          en: 'Cẩm Châu · Free bicycle trail · 10 min from town',
          vi: 'Cẩm Châu · Đường làng đạp xe miễn phí',
          fr: 'Cẩm Châu · Sentiers rizières à vélo · Gratuit',
        },
        reason: {
          en: 'Breezy palm-lined rice paddies connecting Old Town toward Cửa Đại.',
          vi: 'Cánh đồng lúa và rặng dừa nước mát rượi ngay sát rìa phố cổ.',
          fr: 'Rizières paisibles bordées de palmiers d’eau à 10 min du centre.',
        },
        image: '/places/stay-cam-chau-homestay.webp',
        photoCredit: 'DiMo Editorial',
      },
      {
        id: 'ha-afternoon',
        time: '14:30',
        title: 'An Bàng Quiet North Dune',
        areaAndCost: {
          en: 'Cẩm An · Parking 10,000đ · Outdoor beach',
          vi: 'Cẩm An · Gửi xe 10,000đ · Bãi biển ngoài trời',
          fr: 'Cẩm An · Parking 10 000đ · Plage en plein air',
        },
        reason: {
          en: 'Skip central sunbed rows and walk 300m north where locals swim.',
          vi: 'Đi dịch lên phía Bắc 300m nơi người dân tắm biển, yên bình không chèo kéo.',
          fr: 'Marchez 300m au nord pour retrouver la plage calme des habitants.',
        },
        image: '/places/early-market-river.webp',
        photoCredit: 'DiMo Editorial',
        isRainSensitive: true,
        rainReplacement: {
          title: 'Reaching Out Silent Tea House',
          areaAndCost: {
            en: '131 Trần Phú · 65,000–110,000đ · Covered heritage house',
            vi: '131 Trần Phú · 65,000–110,000đ · Quán trà tĩnh lặng trong nhà cổ',
            fr: '131 Trần Phú · 65 000–110 000đ · Salon de thé silencieux abrité',
          },
          reason: {
            en: 'Rain swap applied: artisan oolong tea served by Deaf craftspeople in an antique courtyard.',
            vi: 'Đã đổi lịch mưa: thưởng trà ô long tĩnh tại trong nếp nhà gỗ cổ truyền thống.',
            fr: 'Abri pluie activé : dégustation de thé artisanal dans une maison ancienne.',
          },
          image: '/places/stay-kim-long-garden.webp',
          photoCredit: 'Wikimedia Commons · CC BY-SA 4.0',
        },
      },
    ],
  },
  'da-nang': {
    citySlug: 'da-nang',
    cityLabel: 'Đà Nẵng',
    routeTitle: {
      en: 'Dawn Fishermen, Market Broth & Cham Stone · Đà Nẵng',
      vi: 'Chợ Cá Bình Minh, Mì Quảng & Cổ Vật Chăm · Đà Nẵng',
      fr: 'Pêcheurs à l’Aube, Mì Quảng & Art Cham · Đà Nẵng',
    },
    summaryMeta: {
      en: '4 verified stops · Coastal rhythm & rainy-season ready',
      vi: '4 điểm đi thực tế · Nhịp sống biển bản địa',
      fr: '4 étapes vérifiées · Rythme côtier authentique',
    },
    stops: [
      {
        id: 'dn-man-thai',
        time: '06:00',
        title: 'Mân Thái Dawn Basket-Boat Market',
        areaAndCost: {
          en: 'Sơn Trà · Free · Best 05:45–07:00',
          vi: 'Sơn Trà · Miễn phí · Đẹp nhất 05:45–07:00',
          fr: 'Sơn Trà · Gratuit · Idéal 05:45–07:00',
        },
        reason: {
          en: 'Watch round bamboo thúng boats land silver anchovies under Sơn Trà peninsula.',
          vi: 'Xem thuyền thúng cập bờ bán cá tươi ngay dưới chân bán đảo Sơn Trà.',
          fr: 'Arrivée des bateaux-paniers au pied de la péninsule de Sơn Trà.',
        },
        image: '/places/early-market-river.webp',
        photoCredit: 'Wikimedia Commons · CC BY-SA 4.0',
      },
      {
        id: 'dn-mi-quang',
        time: '07:30',
        title: 'Mì Quảng Thi — Hoàng Diệu',
        areaAndCost: {
          en: '251 Hoàng Diệu · Fair price 30,000–45,000đ',
          vi: '251 Hoàng Diệu · Giá chuẩn 30,000–45,000đ',
          fr: '251 Hoàng Diệu · Prix juste 30 000–45 000đ',
        },
        reason: {
          en: 'Turmeric rice noodles with rich concentrated broth, toasted sesame cracker & peanuts.',
          vi: 'Mì quảng nước nhân đậm vị, bánh tráng mè nướng giòn đúng chất Quảng.',
          fr: 'Nouilles au curcuma, bouillon réduit parfumé et galette de sésame grillée.',
        },
        image: '/places/com-hen-hue.webp',
        photoCredit: 'DiMo Editorial',
      },
      {
        id: 'dn-coffee',
        time: '09:30',
        title: 'Hải Châu Shaded Alley Roastery',
        areaAndCost: {
          en: 'Hải Châu · Fair price 25,000–45,000đ',
          vi: 'Hải Châu · Giá chuẩn 25,000–45,000đ',
          fr: 'Hải Châu · Prix juste 25 000–45 000đ',
        },
        reason: {
          en: 'Slow-drip Central Highlands Arabica in a breezy courtyard away from main-road horns.',
          vi: 'Cà phê rang mộc trong sân hẻm yên tĩnh rợp bóng cây giữa lòng Hải Châu.',
          fr: 'Torréfaction locale dans une cour ombragée loin du trafic.',
        },
        image: '/places/stay-vi-da-villa.webp',
        photoCredit: 'DiMo Editorial',
      },
      {
        id: 'dn-afternoon',
        time: '14:30',
        title: 'Bàn Cờ Ridge Coastal Viewpoint',
        areaAndCost: {
          en: 'Sơn Trà Peninsula · Free · Open mountain road',
          vi: 'Bán đảo Sơn Trà · Miễn phí · Cung đường ngoài trời',
          fr: 'Péninsule de Sơn Trà · Gratuit · Route panoramique',
        },
        reason: {
          en: 'Sweeping bay panorama above emerald forest canopies.',
          vi: 'Tầm nhìn toàn cảnh vịnh biển Đà Nẵng từ rừng xanh Sơn Trà.',
          fr: 'Vue panoramique sur toute la baie depuis la forêt côtière.',
        },
        image: '/places/dam-chuon-lagoon.webp',
        photoCredit: 'DiMo Editorial',
        isRainSensitive: true,
        rainReplacement: {
          title: 'Da Nang Museum of Cham Sculpture',
          areaAndCost: {
            en: '02 2 Tháng 9 · 60,000đ · Indoor sandstone galleries',
            vi: '02 Đường 2/9 · 60,000đ · Bảo tàng trong nhà tránh mưa',
            fr: '02 rue 2 Tháng 9 · 60 000đ · Galeries couvertes d’art Cham',
          },
          reason: {
            en: 'Rain swap applied: world’s finest 7th–15th century Cham sandstone reliefs indoors.',
            vi: 'Đã đổi lịch mưa: chiêm ngưỡng bộ sưu tập điêu khắc sa thạch Chăm Pa lớn nhất thế giới.',
            fr: 'Abri pluie activé : chefs-d’œuvre mondiaux de sculpture gréseuse Champa.',
          },
          image: '/places/thanh-tien-paper-village.webp',
          photoCredit: 'Wikimedia Commons · CC BY-SA 4.0',
        },
      },
    ],
  },
};
