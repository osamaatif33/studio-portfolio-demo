// Real estate work: campaign posters and vertical reels.
//
// Two sources sit here. The Daran Real Estate sets (Saudi Arabia: Tuwaiq in
// Riyadh and Abhar in Jeddah) are the newest campaign; the Huthup and AGK
// posters were made earlier and lived in the Social Media Posters section
// until they were moved here, so their image files still sit under the
// social-media-posters folder.

const posterImage = (set, file, caption, captionAr, width = 1080, height = 1350) => ({
  src: `/img/real-estate/posters/${set}/${file}.webp`,
  width,
  height,
  cardSrc: `/img/real-estate/cards/${set}/${file}.webp`,
  cardWidth: 800,
  cardHeight: 1000,
  caption,
  captionAr,
});

const posterProject = ({ slug, title, titleAr, subtitle, subtitleAr, overview, overviewAr, deliverables, deliverablesAr, client, gallery }) => ({
  slug,
  title,
  posterTitleAr: titleAr,
  category: "Real Estate",
  year: "2026",
  client,
  role: "Social media campaign",
  subtitle,
  posterSubtitleAr: subtitleAr,
  overview: [overview],
  posterOverviewAr: [overviewAr],
  deliverables,
  posterDeliverablesAr: deliverablesAr,
  image: gallery[0].src,
  imageWidth: gallery[0].width,
  imageHeight: gallery[0].height,
  cardImage: gallery[0].cardSrc,
  cardImageWidth: gallery[0].cardWidth,
  cardImageHeight: gallery[0].cardHeight,
  gallery,
  views: "",
  likes: "",
  real: true,
});

// Earlier property and construction campaigns, moved out of Social Media Posters.
const huthupGallery = [
  ["1", 912, 1600, 456, 800, "Residential listing", "فرصة سكنية في حي الجداف"],
  ["2", 912, 1600, 456, 800, "Investment post", "إعلان استثماري من داخل السيارة"],
  ["3", 912, 1600, 456, 800, "Property listing", "أستثمر وتملك — ٣٠٠٬٠٠٠ درهم"],
  ["4", 912, 1600, 456, 800, "Residential project", "فرصة لتملك بيت العمر — ٦٥٠٬٠٠٠ درهم"],
  ["5", 912, 1600, 456, 800, "Investment campaign", "استثمارك في قلب المدينة — ١٬٢٥٠٬٠٠٠ درهم"],
  ["6", 912, 1600, 456, 800, "Property campaign", "استثمر وتملك — ١٬٤٠٠٬٠٠٠ درهم"],
  ["8", 1600, 1095, 800, 547, "Residential property post", "بيت العمر — ١٬٤٠٠٬٠٠٠ درهم بأسعار تبدأ من"],
  ["7", 1600, 893, 800, 447, "Home construction campaign", "١٥٪ إنجاز — ٥٤٪ تمويل"],
  ["9", 1600, 893, 800, 447, "Residential project campaign", "أكثر من ٢٠ عاماً من الثقة"],
  ["10", 1600, 893, 800, 447, "Contracting brand post", "منذ تأسيس الشركة وحتى اليوم"],
].map(([file, width, height, cardWidth, cardHeight, caption, captionAr]) => ({
  src: `/img/social-media-posters/optimized/gallery/folder-6/${file}.webp`,
  width,
  height,
  cardSrc: `/img/social-media-posters/optimized/card/folder-6/${file}.webp`,
  cardWidth,
  cardHeight,
  caption,
  captionAr,
}));

export const realEstatePosterProjects = [
  posterProject({
    slug: "daran-tuwaiq",
    title: "Daran — Tuwaiq",
    titleAr: "داران — حي طويق",
    subtitle: "Residential campaign for Daran's Tuwaiq townhouses in Riyadh.",
    subtitleAr: "حملة سكنية لتاون هاوس داران في حي طويق بالرياض.",
    overview:
      "Five-post Arabic campaign for Daran Real Estate's Tuwaiq development: 322 m² townhouses over three floors, a site-visit invitation, an investment angle at 1,050,000 SAR and a new-year construction message.",
    overviewAr:
      "حملة من خمسة منشورات عربية لتطوير داران في حي طويق: تاون هاوس ٣٢٢ م² على ثلاثة أدوار، ودعوة لمعاينة المشروع، وزاوية استثمارية بـ١٬٠٥٠٬٠٠٠ ريال، ورسالة تطوير للسنة الجديدة.",
    deliverables: ["Campaign posters", "Arabic art direction", "Listing creatives"],
    deliverablesAr: ["بوسترات الحملة", "توجيه فني عربي", "تصاميم العقارات"],
    client: "Daran Real Estate",
    gallery: [
      posterImage("daran-tuwaiq", "1", "322 m² over three floors, Tuwaiq", "٣٢٢ م² على ثلاثة أدوار — حي طويق"),
      posterImage("daran-tuwaiq", "2", "Own in Tuwaiq, listing post", "تملّك في حي طويق — منشور العرض"),
      posterImage("daran-tuwaiq", "3", "Book a site visit", "احجز معاينتك"),
      posterImage("daran-tuwaiq", "4", "Investment angle, 1,050,000 SAR", "استثمر وتملّك — ١٬٠٥٠٬٠٠٠ ريال"),
      posterImage("daran-tuwaiq", "5", "New year, ongoing development", "سنة جديدة — تطوير وإعمار مستمر"),
    ],
  }),
  posterProject({
    slug: "daran-abhar",
    title: "Daran — Abhar",
    titleAr: "داران — أبحر",
    subtitle: "Investment campaign for a Daran building in Abhar, Jeddah.",
    subtitleAr: "حملة استثمارية لمبنى داران في أبحر بجدة.",
    overview:
      "A poster pair and a four-panel carousel for a two-year-old building in Abhar, Jeddah: 650,000 SAR, retail ground floor and an income case built around no vacancy.",
    overviewAr:
      "بوستران وكاروسيل من أربع شرائح لمبنى عمره سنتان في أبحر بجدة: ٦٥٠٬٠٠٠ ريال، وأصل تجاري في الدور الأرضي، وفكرة استثمارية مبنية على انعدام الشغور.",
    deliverables: ["Poster pair", "Carousel", "Investment copy"],
    deliverablesAr: ["بوستران", "كاروسيل", "نص استثماري"],
    client: "Daran Real Estate",
    gallery: [
      posterImage("daran-abhar", "1", "Abhar investment poster, 650,000 SAR", "بوستر أبحر — ٦٥٠٬٠٠٠ ريال"),
      posterImage("daran-abhar", "2", "Modern two-storey building", "مبنى حديث من طابقين"),
      posterImage("daran-abhar", "3", "Five reasons it works as an investment", "خمسة أسباب تجعله قراراً استثمارياً"),
      posterImage("daran-abhar", "4", "Abhar location, demand for homes and retail", "موقع أبحر — طلب على السكن والتجارة"),
      posterImage("daran-abhar", "5", "No vacancy, retail ground floor", "بدون شغور — أصل تجاري"),
      posterImage("daran-abhar", "6", "Two-year-old building, 650,000 SAR", "مبنى عمره سنتان — ٦٥٠٬٠٠٠ ريال"),
    ],
  }),
  posterProject({
    slug: "huthup-agk-property",
    title: "Huthup & AGK",
    titleAr: "هَثَب وAGK",
    subtitle: "Property listings, investment posts and construction campaigns.",
    subtitleAr: "عروض عقارية ومنشورات استثمارية وحملات مقاولات.",
    overview:
      "Property listing and investment posts for Huthup Real Estate, grouped with AGK General Contracting's residential build campaigns.",
    overviewAr:
      "منشورات عروض واستثمار عقاري لهَثَب، مع حملات البناء السكني لشركة AGK للمقاولات العامة.",
    deliverables: ["Property listings", "Investment posts", "Construction campaigns"],
    deliverablesAr: ["عروض عقارية", "منشورات استثمارية", "حملات مقاولات"],
    client: "Huthup Real Estate · AGK",
    gallery: huthupGallery,
  }),
];

const reel = (slug, title, titleAr, subtitle, subtitleAr, duration) => ({
  slug,
  title,
  titleAr,
  subtitle,
  subtitleAr,
  duration,
  src: `/media/real-estate/reels/${slug}.mp4`,
  poster: `/media/real-estate/reels/${slug}.jpg`,
  width: 720,
  height: 1280,
  client: "Daran Real Estate",
  year: "2026",
});

// Vertical campaign reels. The order runs from the strongest walkthrough to the
// brand films, so the first card a visitor sees is the product itself.
export const realEstateReels = [
  reel(
    "tuwaiq-townhouse",
    "Tuwaiq Townhouse",
    "تون هاوس حي طويق",
    "Interior and exterior walkthrough of the 322 m² townhouse.",
    "جولة داخل وخارج التاون هاوس ٣٢٢ م².",
    "0:43"
  ),
  reel(
    "own-in-tuwaiq",
    "Own in Tuwaiq",
    "تملّك في حي طويق",
    "Exterior film for the Tuwaiq townhouses at golden hour.",
    "فيلم خارجي لتاون هاوس حي طويق وقت الغروب.",
    "0:20"
  ),
  reel(
    "ground-floor-for-sale",
    "Ground Floor For Sale",
    "دور أرضي للبيع",
    "Private entrance, courtyard and parking, from 750,000 SAR.",
    "مدخل وحوش وموقف خاص، بأسعار تبدأ من ٧٥٠٬٠٠٠ ريال.",
    "0:57"
  ),
  reel(
    "daran-tower-jeddah",
    "Daran Tower, Jeddah",
    "برج داران — جدة",
    "Tower film on Madinah Road, Jeddah.",
    "فيلم البرج على طريق المدينة بجدة.",
    "0:45"
  ),
  reel(
    "plot-320",
    "Plot 320",
    "قطعة ٣٢٠",
    "Plot film cut from city aerials.",
    "فيلم القطعة من لقطات جوية للمدينة.",
    "0:38"
  ),
  reel(
    "riyadh",
    "Riyadh",
    "الرياض",
    "Brand film built on the Riyadh skyline at night.",
    "فيلم للعلامة مبني على أفق الرياض ليلاً.",
    "0:26"
  ),
  reel(
    "every-story-foundation",
    "Every Story Starts at the Foundation",
    "كل حكاية تبدأ من الأساس",
    "Brand film cutting city movement into the build story.",
    "فيلم للعلامة يربط حركة المدينة بقصة البناء.",
    "0:31"
  ),
  reel(
    "investment-opportunity",
    "Investment Opportunity",
    "فرصة استثمارية",
    "Short brand teaser on an investment message.",
    "تيزر قصير للعلامة حول الفرصة الاستثمارية.",
    "0:55"
  ),
];

export const realEstateCounts = {
  posters: realEstatePosterProjects.length,
  reels: realEstateReels.length,
};
