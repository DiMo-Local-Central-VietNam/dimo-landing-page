export type Locale = 'en' | 'vi' | 'fr';

export interface TranslationDictionary {
  nav: {
    howItWorks: string;
    sampleRoutes: string;
    orderCards: string;
    cityGuides: string;
    pricing: string;
    getApp: string;
  };
  smartBanner: {
    title: string;
    subtitle: string;
    cta: string;
  };
  hero: {
    regionPill: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineAccent: string;
    promise: string;
    description: string;
    appStoreTop: string;
    appStoreMain: string;
    playStoreTop: string;
    playStoreMain: string;
    qrTitle: string;
    qrSub: string;
    vivuBubble: string;
    screenTabs: {
      today: string;
      plan: string;
      order: string;
      night: string;
    };
    metrics: Array<{ value: string; label: string }>;
  };
  interactive: {
    heading: string;
    subheading: string;
    routeBadge: string;
    rainToggleOn: string;
    rainToggleOff: string;
    rainSwapAppliedBadge: string;
    verifiedStopBadge: string;
    openFullRouteCta: string;
    orderFreeBadge: string;
    orderTitle: string;
    orderSubtitle: string;
    showVendorBtn: string;
    playAudioBtn: string;
    playingAudioBtn: string;
    fairPricePrefix: string;
    knowBeforeYouGo: string;
    vendorModalHint: string;
    closeBtn: string;
  };
  cities: {
    heading: string;
    subheading: string;
    verifiedBadge: string;
    exploreGuideCta: string;
  };
  pricing: {
    heading: string;
    subheading: string;
    tiers: Array<{
      id: 'free' | 'trip' | 'annual';
      name: string;
      price: string;
      period: string;
      badge?: string;
      features: string[];
      cta: string;
      highlighted?: boolean;
    }>;
  };
  nightBanner: {
    eyebrow: string;
    headlineLine1: string;
    headlineAccent: string;
    body: string;
    qrLabel: string;
  };
  footer: {
    craftedIn: string;
    privacy: string;
    terms: string;
    support: string;
    cityGuidesLabel: string;
  };
  earlyAccessModal: {
    badge: string;
    title: string;
    description: string;
    platformIos: string;
    platformAndroid: string;
    emailPlaceholder: string;
    submitBtn: string;
    submittedTitle: string;
    submittedBody: string;
    followVivuCta: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    nav: {
      howItWorks: 'Sample route',
      sampleRoutes: 'Rain swap',
      orderCards: 'Free Order Cards',
      cityGuides: 'City Guides',
      pricing: 'Pricing',
      getApp: 'Get the app',
    },
    smartBanner: {
      title: 'DiMo – Huế, Đà Nẵng, Hội An',
      subtitle: 'Local-verified trip plans · Free',
      cta: 'GET',
    },
    hero: {
      regionPill: 'Huế · Hội An · Đà Nẵng',
      headlineLine1: 'Huế isn’t boring.',
      headlineLine2: 'You just haven’t walked',
      headlineAccent: 'it with a local.',
      promise: 'No one pays to be listed on DiMo.',
      description:
        'Tell Vivu your mood and days — get a golden-hour route across Huế, Hội An & Đà Nẵng with places visited in person by locals, fair street prices, rain-ready indoor swaps, and free Vietnamese Order Cards.',
      appStoreTop: 'Download on the',
      appStoreMain: 'App Store',
      playStoreTop: 'GET IT ON',
      playStoreMain: 'Google Play',
      qrTitle: 'Scan for iOS & Android',
      qrSub: 'Free download · Offline ready',
      vivuBubble: '“Đi mô? Let Vivu plan your morning.”',
      screenTabs: {
        today: 'Today in Huế',
        plan: 'Local Plan',
        order: 'Order Card',
        night: 'Night Mode',
      },
      metrics: [
        { value: '265+ Verified Places', label: 'Visited in person by locals' },
        { value: '43+ Dish Order Cards', label: '100% free with Vietnamese audio' },
        { value: 'Rain-Ready & Offline', label: '1-tap indoor swaps when Huế rains' },
      ],
    },
    interactive: {
      heading: 'Built on local truth, not scraped tourist traps.',
      subheading:
        'Try DiMo’s signature tools right here on the web before your flight lands in Central Vietnam.',
      routeBadge: 'Interactive Route & Rain Swap',
      rainToggleOn: 'Rain 14:00 · Swap ON',
      rainToggleOff: 'Clear sky · Tap to test rain',
      rainSwapAppliedBadge: 'Indoor rain backup applied',
      verifiedStopBadge: 'Visited in person · Verified by DiMo',
      openFullRouteCta: 'Open full route in DiMo App',
      orderFreeBadge: '100% Free Forever',
      orderTitle: 'Vietnamese Order Card',
      orderSubtitle:
        'Tap preferences to update the phrase, play Vietnamese pronunciation, or show fullscreen to the vendor.',
      showVendorBtn: 'Show vendor',
      playAudioBtn: 'Play audio',
      playingAudioBtn: 'Speaking…',
      fairPricePrefix: 'Fair local price:',
      knowBeforeYouGo: 'Know the fair price before you go',
      vendorModalHint:
        'Always forced Light Mode with high contrast and zero prices shown — hand or show directly to the stall owner.',
      closeBtn: 'Close',
    },
    cities: {
      heading: 'Three cities, one honest local companion.',
      subheading:
        'Explore golden-hour timings, rainy-day backups, and 2026 fair street prices for each city.',
      verifiedBadge: 'Verified by DiMo · 2026',
      exploreGuideCta: 'Read local city guide',
    },
    pricing: {
      heading: 'Simple, trip-friendly pricing.',
      subheading:
        'Signature routes, fair price guides, and Vietnamese Order Cards stay free forever. Upgrade in-app only when you want full offline audio and automatic rain rescheduling.',
      tiers: [
        {
          id: 'free',
          name: 'Free Forever',
          price: '$0',
          period: 'Always free · No account required',
          features: [
            'All curated local routes & Explore map',
            '100% free Vietnamese Order Cards + audio',
            'Know the fair price before you go',
            '3 personalized AI trip plans per month',
          ],
          cta: 'Download Free App',
        },
        {
          id: 'trip',
          name: '14-Day Trip Pass',
          price: '$5.99',
          period: 'One-time purchase · Never auto-renews',
          badge: 'Best for short trips',
          highlighted: true,
          features: [
            'Unlimited personalized Central Vietnam plans',
            'Full high-res offline pack + all Vivu audio stories',
            'Automatic Rain Mode rescheduling & alerts',
            'Zero ads across the entire app',
          ],
          cta: 'Unlock in DiMo App',
        },
        {
          id: 'annual',
          name: 'Slow Traveler Annual',
          price: '$19.99',
          period: 'Per year (~$1.66/mo) · Cancel anytime',
          features: [
            'Everything in DiMo Pass all year round',
            'Built for expats, nomads & return travelers',
            'Seasonal Huế, Hội An & Đà Nẵng updates',
            'Cloud saved-trip sync across iOS & Android',
          ],
          cta: 'Download Free App',
        },
      ],
    },
    nightBanner: {
      eyebrow: 'Dark Mode · Perfume River Night',
      headlineLine1: 'Where to? Let Vivu show',
      headlineAccent: 'you around Central Vietnam.',
      body: 'No one pays to be listed on DiMo. Follow real field stories on @dimo.vivu.',
      qrLabel: 'Scan to get DiMo',
    },
    footer: {
      craftedIn: 'No one pays to be listed on DiMo. · Handcrafted in Huế, Central Vietnam.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      support: 'Support',
      cityGuidesLabel: 'City Guides:',
    },
    earlyAccessModal: {
      badge: 'TestFlight & Android Early Access',
      title: 'Be first to walk Central Vietnam with Vivu.',
      description:
        'DiMo is finalizing field verification across Huế, Hội An & Đà Nẵng. Leave your email for an instant TestFlight / Google Play invite, or message us on @dimo.vivu.',
      platformIos: 'iOS (TestFlight)',
      platformAndroid: 'Android (Google Play)',
      emailPlaceholder: 'you@example.com',
      submitBtn: 'Request Early Access Invite',
      submittedTitle: 'You’re on the priority invite list!',
      submittedBody:
        'Your device preference has been saved. You can also send a quick DM to @dimo.vivu if your trip starts this week.',
      followVivuCta: 'Follow @dimo.vivu on Instagram',
    },
  },
  vi: {
    nav: {
      howItWorks: 'Lộ trình mẫu',
      sampleRoutes: 'Đổi lịch mưa',
      orderCards: 'Thẻ gọi món',
      cityGuides: 'Cẩm nang',
      pricing: 'Bảng giá',
      getApp: 'Tải ứng dụng',
    },
    smartBanner: {
      title: 'DiMo – Huế, Đà Nẵng, Hội An',
      subtitle: 'Lộ trình bản địa đi thực tế · Miễn phí',
      cta: 'TẢI',
    },
    hero: {
      regionPill: 'Huế · Hội An · Đà Nẵng',
      headlineLine1: 'Huế không hề buồn.',
      headlineLine2: 'Chỉ là bạn chưa đi',
      headlineAccent: 'cùng người Huế.',
      promise: 'Không ai trả tiền để được lên DiMo.',
      description:
        'Nói với Vivu tâm trạng và số ngày bạn có — nhận ngay lộ trình đúng khung giờ vàng ở Huế, Hội An & Đà Nẵng, quán người dân ăn thật, mức giá minh bạch và phương án đổi điểm khi trời đổ mưa.',
      appStoreTop: 'Tải về trên',
      appStoreMain: 'App Store',
      playStoreTop: 'TẢI NỘI DUNG TRÊN',
      playStoreMain: 'Google Play',
      qrTitle: 'Quét mã iOS & Android',
      qrSub: 'Tải miễn phí · Dùng được offline',
      vivuBubble: '“Đi mô? Để Vivu xếp buổi sáng cho bạn.”',
      screenTabs: {
        today: 'Hôm nay ở Huế',
        plan: 'Lộ trình',
        order: 'Thẻ gọi món',
        night: 'Giao diện đêm',
      },
      metrics: [
        { value: '265+ Điểm Đi Thực Tế', label: 'Khảo sát trực tiếp bởi người bản địa' },
        { value: '43+ Thẻ Gọi Món', label: 'Miễn phí 100% kèm phát âm chuẩn' },
        { value: 'Sẵn Sàng Ngày Mưa', label: '1 chạm đổi sang điểm có mái che' },
      ],
    },
    interactive: {
      heading: 'Dữ liệu đi thật tại miền Trung, không gom bài quảng cáo.',
      subheading:
        'Chạm thử ngay 2 công cụ đặc trưng của DiMo trên web trước khi bạn khởi hành đến Huế, Hội An & Đà Nẵng.',
      routeBadge: 'Dùng Thử Lộ Trình & Đổi Lịch Mưa',
      rainToggleOn: 'Mưa 14:00 · Đã đổi điểm',
      rainToggleOff: 'Trời nắng · Bấm thử khi mưa',
      rainSwapAppliedBadge: 'Đã chuyển sang điểm có mái che',
      verifiedStopBadge: 'Đi thực tế · Verified by DiMo',
      openFullRouteCta: 'Mở trọn lộ trình trên app DiMo',
      orderFreeBadge: 'Miễn Phí Vĩnh Viễn',
      orderTitle: 'Thẻ Gọi Món & Khẩu Vị',
      orderSubtitle:
        'Chọn chip khẩu vị để đổi câu gọi món, bấm nghe phát âm hoặc bật toàn màn hình đưa cô bán hàng.',
      showVendorBtn: 'Đưa quán xem',
      playAudioBtn: 'Nghe phát âm',
      playingAudioBtn: 'Đang đọc…',
      fairPricePrefix: 'Giá tham khảo chuẩn:',
      knowBeforeYouGo: 'Biết giá hợp lý trước khi đi',
      vendorModalHint:
        'Luôn hiển thị nền sáng tương phản cao và ẩn hoàn toàn giá tham khảo để bạn thoải mái đưa cô chú bán hàng xem.',
      closeBtn: 'Đóng',
    },
    cities: {
      heading: 'Ba thành phố, một người bạn đồng hành thật thà.',
      subheading:
        'Xem khung giờ vàng tránh đoàn đông, gợi ý ngày mưa và bảng giá ăn uống 2026 cho từng thành phố.',
      verifiedBadge: 'Verified by DiMo · 2026',
      exploreGuideCta: 'Xem cẩm nang bản địa',
    },
    pricing: {
      heading: 'Chi phí rõ ràng, đúng tinh thần đi tự túc.',
      subheading:
        'Toàn bộ lộ trình mẫu, bảng giá chuẩn và Thẻ gọi món luôn miễn phí. Chỉ nâng cấp trong app khi bạn cần tải trọn bộ âm thanh Vivu offline và tự động xếp lại lịch ngày mưa.',
      tiers: [
        {
          id: 'free',
          name: 'Miễn Phí Mãi Mãi',
          price: '0đ',
          period: 'Không cần tạo tài khoản',
          features: [
            'Toàn bộ lộ trình tuyển chọn & bản đồ Explore',
            'Miễn phí 100% Thẻ gọi món + phát âm',
            'Biết giá hợp lý trước khi vào quán',
            '3 lượt tạo lộ trình cá nhân hoá / tháng',
          ],
          cta: 'Tải App Miễn Phí',
        },
        {
          id: 'trip',
          name: '14-Day Trip Pass',
          price: '$5.99',
          period: 'Mua 1 lần · Không tự động gia hạn',
          badge: 'Best for short trips',
          highlighted: true,
          features: [
            'Tạo lộ trình cá nhân hoá không giới hạn',
            'Tải offline ảnh nét cao + trọn bộ audio Vivu',
            'Tự động đổi lịch & báo thức khi sắp mưa',
            'Hoàn toàn không có quảng cáo',
          ],
          cta: 'Mở Khoá Trong App',
        },
        {
          id: 'annual',
          name: 'Slow Traveler Annual',
          price: '$19.99',
          period: 'Mỗi năm (~$1.66/tháng) · Huỷ bất cứ lúc nào',
          features: [
            'Trọn quyền lợi DiMo Pass suốt 12 tháng',
            'Hợp cho người hay ra miền Trung & lưu trú dài ngày',
            'Cập nhật điểm mới theo mùa lễ hội & mùa mưa',
            'Đồng bộ chuyến đi đã lưu trên iOS & Android',
          ],
          cta: 'Tải App Miễn Phí',
        },
      ],
    },
    nightBanner: {
      eyebrow: 'Dark Mode · Đêm Sông Hương',
      headlineLine1: 'Đi mô? Để Vivu dẫn bạn',
      headlineAccent: 'dạo miền Trung đúng giờ đẹp nhất.',
      body: 'Không ai trả tiền để được lên DiMo. Theo dõi hành trình thực địa tại @dimo.vivu.',
      qrLabel: 'Quét mã tải DiMo',
    },
    footer: {
      craftedIn: 'Không ai trả tiền để được lên DiMo. · Làm tại Huế, miền Trung Việt Nam.',
      privacy: 'Chính sách bảo mật',
      terms: 'Điều khoản sử dụng',
      support: 'Hỗ trợ',
      cityGuidesLabel: 'Cẩm nang:',
    },
    earlyAccessModal: {
      badge: 'TestFlight & Trải Nghiệm Sớm',
      title: 'Nhận vé mời trải nghiệm sớm DiMo.',
      description:
        'DiMo đang hoàn tất rà soát thực địa tại Huế, Hội An & Đà Nẵng. Để lại email để nhận link TestFlight / Google Play sớm nhất, hoặc nhắn tin trực tiếp qua @dimo.vivu.',
      platformIos: 'iOS (TestFlight)',
      platformAndroid: 'Android (Google Play)',
      emailPlaceholder: 'ban@email.com',
      submitBtn: 'Đăng Ký Nhận Link Tải Sớm',
      submittedTitle: 'Đã ghi nhận vào danh sách ưu tiên!',
      submittedBody:
        'Nếu chuyến đi miền Trung của bạn khởi hành ngay tuần này, hãy nhắn DM cho @dimo.vivu để nhận link TestFlight ngay nhé.',
      followVivuCta: 'Theo dõi @dimo.vivu trên Instagram',
    },
  },
  fr: {
    nav: {
      howItWorks: 'Itinéraire type',
      sampleRoutes: 'Mode pluie',
      orderCards: 'Cartes repas',
      cityGuides: 'Guides villes',
      pricing: 'Tarifs',
      getApp: 'Télécharger',
    },
    smartBanner: {
      title: 'DiMo – Huế, Đà Nẵng, Hội An',
      subtitle: 'Itinéraires vérifiés sur place · Gratuit',
      cta: 'VOIR',
    },
    hero: {
      regionPill: 'Huế · Hội An · Đà Nẵng',
      headlineLine1: 'Huế n’est pas ennuyeuse.',
      headlineLine2: 'Vous ne l’avez pas encore',
      headlineAccent: 'marchée avec un local.',
      promise: 'No one pays to be listed on DiMo.',
      description:
        'Indiquez votre rythme à Vivu — recevez un itinéraire aux heures dorées à Huế, Hội An et Đà Nẵng : adresses visitées en personne par des locaux, prix justes, alternatives en cas de pluie et cartes de commande en vietnamien.',
      appStoreTop: 'Télécharger dans',
      appStoreMain: 'l’App Store',
      playStoreTop: 'DISPONIBLE SUR',
      playStoreMain: 'Google Play',
      qrTitle: 'Scanner pour iOS & Android',
      qrSub: 'Gratuit · Mode hors-ligne',
      vivuBubble: '« Đi mô ? Vivu prépare votre matinée. »',
      screenTabs: {
        today: 'Aujourd’hui à Huế',
        plan: 'Itinéraire',
        order: 'Carte repas',
        night: 'Mode nuit',
      },
      metrics: [
        { value: '265+ Lieux Vérifiés', label: 'Visités en personne par des locaux' },
        { value: '43+ Cartes Repas', label: '100% gratuites avec audio vietnamien' },
        { value: 'Mode Pluie & Offline', label: 'Alternatives abritées en 1 geste' },
      ],
    },
    interactive: {
      heading: 'Ancré dans le réel, loin des pièges à touristes.',
      subheading:
        'Testez directement sur le web les outils phares de DiMo avant votre départ pour le Centre du Vietnam.',
      routeBadge: 'Aperçu Itinéraire & Mode Pluie',
      rainToggleOn: 'Pluie 14:00 · Abri activé',
      rainToggleOff: 'Ciel clair · Tester la pluie',
      rainSwapAppliedBadge: 'Alternative abritée activée',
      verifiedStopBadge: 'Visité en personne · Verified by DiMo',
      openFullRouteCta: 'Ouvrir l’itinéraire complet dans DiMo',
      orderFreeBadge: '100% Gratuit à Vie',
      orderTitle: 'Carte de Commande Vietnamienne',
      orderSubtitle:
        'Ajustez vos préférences, écoutez la prononciation locale ou affichez en plein écran au stand.',
      showVendorBtn: 'Montrer au stand',
      playAudioBtn: 'Écouter l’audio',
      playingAudioBtn: 'Lecture…',
      fairPricePrefix: 'Prix local juste :',
      knowBeforeYouGo: 'Connaître le juste prix avant d’y aller',
      vendorModalHint:
        'Toujours affiché sur fond clair à fort contraste et sans aucun prix affiché — présentez simplement l’écran au vendeur.',
      closeBtn: 'Fermer',
    },
    cities: {
      heading: 'Trois villes, un compagnon local sincère.',
      subheading:
        'Découvrez les meilleures heures, les plans pluie et les prix locaux 2026 pour chaque étape.',
      verifiedBadge: 'Verified by DiMo · 2026',
      exploreGuideCta: 'Lire le guide local',
    },
    pricing: {
      heading: 'Des tarifs simples, pensés pour le voyage.',
      subheading:
        'Les itinéraires signatures et les cartes de commande restent gratuits. Passez au Pass uniquement pour l’audio complet hors-ligne et le mode pluie automatique.',
      tiers: [
        {
          id: 'free',
          name: 'Gratuit à Vie',
          price: '$0',
          period: 'Toujours gratuit · Sans compte requis',
          features: [
            'Itinéraires locaux & carte Explore',
            'Cartes de commande vietnamiennes + audio',
            'Repères de prix justes & heures calmes',
            '3 itinéraires personnalisés IA / mois',
          ],
          cta: 'Télécharger Gratuitement',
        },
        {
          id: 'trip',
          name: '14-Day Trip Pass',
          price: '$5.99',
          period: 'Achat unique · Sans renouvellement auto',
          badge: 'Best for short trips',
          highlighted: true,
          features: [
            'Itinéraires personnalisés illimités',
            'Pack hors-ligne HD + tous les récits audio Vivu',
            'Reprogrammation automatique en cas de pluie',
            'Zéro publicité dans toute l’application',
          ],
          cta: 'Débloquer dans l’App',
        },
        {
          id: 'annual',
          name: 'Slow Traveler Annual',
          price: '$19.99',
          period: 'Par an (~$1.66/mois) · Résiliable à tout moment',
          features: [
            'Tous les avantages DiMo Pass toute l’année',
            'Idéal pour expatriés, nomades & longs séjours',
            'Mises à jour saisonnières Huế, Hội An & Đà Nẵng',
            'Synchronisation cloud iOS & Android',
          ],
          cta: 'Télécharger Gratuitement',
        },
      ],
    },
    nightBanner: {
      eyebrow: 'Mode Nuit · Rivière des Parfums',
      headlineLine1: 'Où aller ? Laissez Vivu vous',
      headlineAccent: 'guider dans le Centre du Vietnam.',
      body: 'No one pays to be listed on DiMo. Suivez nos carnets de terrain sur @dimo.vivu.',
      qrLabel: 'Scanner pour installer',
    },
    footer: {
      craftedIn: 'No one pays to be listed on DiMo. · Conçu à Huế, Vietnam.',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      support: 'Support',
      cityGuidesLabel: 'Guides :',
    },
    earlyAccessModal: {
      badge: 'Accès Anticipé TestFlight & Android',
      title: 'Explorez Huế, Hội An & Đà Nẵng en avant-première.',
      description:
        'Laissez votre e-mail pour recevoir votre lien TestFlight / Google Play, ou écrivez-nous directement sur @dimo.vivu.',
      platformIos: 'iOS (TestFlight)',
      platformAndroid: 'Android (Google Play)',
      emailPlaceholder: 'vous@exemple.fr',
      submitBtn: 'Recevoir mon lien d’accès',
      submittedTitle: 'Vous êtes inscrit sur la liste prioritaire !',
      submittedBody:
        'Vous partez cette semaine ? Envoyez un message à @dimo.vivu pour recevoir un accès TestFlight immédiat.',
      followVivuCta: 'Suivre @dimo.vivu sur Instagram',
    },
  },
};
