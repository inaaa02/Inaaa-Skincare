/* ==========================================================================
   INAA SKINCARE - CATALOG DATA
   Seluruh gambar disimpan secara lokal di assets/images/ (relative path)
   ========================================================================== */

const INAA_STORE_INFO = {
  name: "Inaa Skincare",
  whatsappDisplay: "081256776788",
  whatsappInternational: "6281256776788",
  instagramHandle: "@inaaskincare",
  instagramUrl: "https://www.instagram.com/inaaskincare/",
  address: "Jl. Perintis Kemerdekaan"
};

const INAA_CATEGORIES = [
  { id: "Facial Wash", name: "Facial Wash", desc: "Pembersih wajah lembut" },
  { id: "Toner", name: "Toner", desc: "Penyegar & penyeimbang pH" },
  { id: "Serum", name: "Serum", desc: "Perawatan konsentrat aktif" },
  { id: "Moisturizer", name: "Moisturizer", desc: "Pelembap & skin barrier" },
  { id: "Sunscreen", name: "Sunscreen", desc: "Perlindungan sinar UV" },
  { id: "Masker Wajah", name: "Masker Wajah", desc: "Detoks & nutrisi ekstra" },
  { id: "Paket Skincare", name: "Paket Skincare", desc: "Rangkaian lengkap hemat" }
];

const INAA_PRODUCTS = [
  {
    id: "fw-wardah-perfect-bright",
    name: "Perfect Bright Creamy Foam Bright + Oil Control",
    brand: "Wardah",
    category: "Facial Wash",
    variant: "100 ml",
    price: 34000,
    discountPrice: 28500,
    image: "assets/images/facial-wash-wardah-perfect-bright.png",
    description: "Pembersih wajah bertekstur creamy foam dengan kandungan 4X Bright Berries dan Kaolin Clay yang membantu mengangkat kotoran serta minyak berlebih tanpa membuat kulit terasa tertarik.",
    benefits: "Membersihkan kotoran dan sebum berlebih, membantu mencerahkan kulit kusam, serta menjaga kulit tetap segar.",
    isBestseller: true,
    isNew: false
  },
  {
    id: "fw-cetaphil-gentle",
    name: "Gentle Skin Cleanser",
    brand: "Cetaphil",
    category: "Facial Wash",
    variant: "125 ml",
    price: 115000,
    discountPrice: 98000,
    image: "assets/images/facial-wash-cetaphil-gentle.png",
    description: "Pembersih wajah lembut bebas sabun dan pewangi yang diformulasikan dengan Niacinamide, Panthenol, dan Glycerin untuk menjaga kelembapan alami kulit sensitif.",
    benefits: "Membersihkan wajah secara lembut tanpa merusak skin barrier, cocok untuk kulit kering dan sensitif.",
    isBestseller: true,
    isNew: false
  },
  {
    id: "tn-cosrx-aha-bha",
    name: "AHA/BHA Clarifying Treatment Toner",
    brand: "COSRX",
    category: "Toner",
    variant: "150 ml",
    price: 185000,
    discountPrice: 159000,
    image: "assets/images/toner-cosrx-aha-bha.png",
    description: "Exfoliating toner ringan dengan kandungan mineral water, AHA, dan BHA alami untuk membantu mengangkat sel kulit mati dan menjaga tekstur kulit tetap halus.",
    benefits: "Membantu menghaluskan tekstur kulit, membersihkan pori-pori tersumbat, dan menyiapkan kulit untuk tahap skincare berikutnya.",
    isBestseller: false,
    isNew: false
  },
  {
    id: "tn-skintific-5x-ceramide",
    name: "5X Ceramide Soothing Toner",
    brand: "Skintific",
    category: "Toner",
    variant: "80 ml",
    price: 119000,
    discountPrice: 99000,
    image: "assets/images/toner-skintific-5x-ceramide.png",
    description: "Toner dengan 5 tipe Ceramide, Probiotic Complex, dan Calendula yang membantu menenangkan kulit kemerahan serta memberikan hidrasi instan.",
    benefits: "Menenangkan kulit iritasi ringan, mengembalikan kelembapan setelah mencuci muka, dan memperkuat skin barrier.",
    isBestseller: true,
    isNew: true
  },
  {
    id: "sr-somethinc-niacinamide",
    name: "5% Niacinamide + Moisture Sabi Beet Serum",
    brand: "Somethinc",
    category: "Serum",
    variant: "20 ml",
    price: 99000,
    discountPrice: 84000,
    image: "assets/images/serum-somethinc-niacinamide.png",
    description: "Serum pencerah dengan 5% Niacinamide dan ekstrak Beet yang membantu menyamarkan noda hitam sekaligus menjaga kadar air pada lapisan kulit.",
    benefits: "Membantu mencerahkan warna kulit tidak merata, menyamarkan bekas jerawat, dan melembapkan kulit.",
    isBestseller: true,
    isNew: false
  },
  {
    id: "sr-avoskin-miraculous",
    name: "Miraculous Refining Serum",
    brand: "Avoskin",
    category: "Serum",
    variant: "30 ml",
    price: 249000,
    discountPrice: 215000,
    image: "assets/images/serum-avoskin-miraculous.png",
    description: "Serum eksfoliasi dengan kombinasi 10% AHA, 3% BHA, 2% Niacinamide, dan Ceramide untuk membantu proses regenerasi kulit dan menjaga pori tetap bersih.",
    benefits: "Membantu mengangkat sel kulit mati, merawat komedo, dan membuat tampilan pori tampak lebih halus.",
    isBestseller: false,
    isNew: true
  },
  {
    id: "mo-skintific-ceramide",
    name: "5X Ceramide Barrier Moisture Gel",
    brand: "Skintific",
    category: "Moisturizer",
    variant: "30 g",
    price: 139000,
    discountPrice: 118000,
    image: "assets/images/moisturizer-skintific-ceramide.png",
    description: "Pelembap bertekstur gel ringan dengan 5X Ceramide, Hyaluronic Acid, dan Centella Asiatica yang cepat meresap tanpa rasa lengket.",
    benefits: "Mengunci kelembapan kulit, membantu merawat lapisan pelindung kulit (skin barrier), dan menenangkan kemerahan.",
    isBestseller: true,
    isNew: false
  },
  {
    id: "mo-emina-bright-stuff",
    name: "Bright Stuff Moisturizing Cream",
    brand: "Emina",
    category: "Moisturizer",
    variant: "20 ml",
    price: 28000,
    discountPrice: null,
    image: "assets/images/moisturizer-emina-bright-stuff.png",
    description: "Krim pelembap harian dengan ekstrak Summer Plum dan Vitamin E untuk menjaga kulit remaja maupun dewasa tetap lembut, lembap, dan cerah alami.",
    benefits: "Melembapkan kulit wajah sehari-hari dan membantu memberikan tampilan wajah cerah natural.",
    isBestseller: false,
    isNew: true
  },
  {
    id: "ss-azarine-hydrasoothe",
    name: "Hydrasoothe Sunscreen Gel SPF45 PA++++",
    brand: "Azarine",
    category: "Sunscreen",
    variant: "50 ml",
    price: 65000,
    discountPrice: 57000,
    image: "assets/images/sunscreen-azarine-hydrasoothe.png",
    description: "Tabir surya berbentuk gel berbahan dasar air yang terasa dingin, ringan, tanpa whitecast, diperkaya ekstrak Royal Jelly, Aloe Vera, dan Green Tea.",
    benefits: "Melindungi kulit dari paparan sinar UVA dan UVB sekaligus menenangkan dan melembapkan kulit.",
    isBestseller: true,
    isNew: false
  },
  {
    id: "ss-skin-aqua-uv",
    name: "UV Moisture Milk SPF 50+ PA+++",
    brand: "Skin Aqua",
    category: "Sunscreen",
    variant: "40 g",
    price: 68000,
    discountPrice: null,
    image: "assets/images/sunscreen-skin-aqua-uv.png",
    description: "Sunscreen harian dengan perlindungan tinggi SPF 50+ PA+++ serta kandungan Improved Hyaluronic Acid dan Collagen untuk menjaga elastisitas kulit.",
    benefits: "Memberikan perlindungan optimal dari sinar matahari sekaligus menjaga kelembapan kulit sepanjang hari.",
    isBestseller: false,
    isNew: false
  },
  {
    id: "mk-freeman-clay",
    name: "Feeling Beautiful Avocado & Oatmeal Clay Mask",
    brand: "Freeman",
    category: "Masker Wajah",
    variant: "175 ml",
    price: 95000,
    discountPrice: 82000,
    image: "assets/images/masker-senka-perfect-whip.png",
    description: "Masker bilas berbahan dasar tanah liat (clay) dengan ekstrak alpukat dan oatmeal yang membantu menyerap minyak berlebih sekaligus menutrisi kulit.",
    benefits: "Membersihkan pori-pori secara mendalam, mengurangi kilap minyak berlebih, dan membuat kulit terasa halus.",
    isBestseller: false,
    isNew: false
  },
  {
    id: "mk-skintific-mugwort",
    name: "Mugwort Anti Pores & Acne Clay Stick",
    brand: "Skintific",
    category: "Masker Wajah",
    variant: "40 g",
    price: 109000,
    discountPrice: 92000,
    image: "assets/images/masker-skintific-mugwort.png",
    description: "Masker clay berbentuk stik praktis dengan kandungan Mugwort, Niacinamide, dan Salicylic Acid untuk merawat kulit berjerawat dan komedo.",
    benefits: "Membantu membersihkan pori-pori, menenangkan jerawat meradang, dan mengontrol sebum secara praktis.",
    isBestseller: true,
    isNew: true
  },
  {
    id: "pk-wardah-crystal-secret",
    name: "Crystal Secret Complete Brightening Package",
    brand: "Wardah",
    category: "Paket Skincare",
    variant: "4 Item (Wash, Toner, Serum, Day Cream)",
    price: 265000,
    discountPrice: 229000,
    image: "assets/images/paket-wardah-crystal-secret.png",
    description: "Paket lengkap perawatan harian dengan kandungan Edelweiss Extract dan Alpha Arbutin untuk membantu mencerahkan kulit secara bertahap dan merata.",
    benefits: "Rangkaian lengkap pagi dan malam untuk membantu menyamarkan noda hitam dan membuat kulit tampak cerah bening.",
    isBestseller: false,
    isNew: true
  },
  {
    id: "pk-skintific-barrier-set",
    name: "5X Ceramide Skin Barrier Repair Kit",
    brand: "Skintific",
    category: "Paket Skincare",
    variant: "4 Item (Cleanser, Toner, Serum, Moisturizer)",
    price: 399000,
    discountPrice: 345000,
    image: "assets/images/paket-skintific-barrier-set.png",
    description: "Set perawatan 4 langkah yang diformulasikan khusus untuk menenangkan kulit sensitif, kering, dan memperbaiki lapisan pelindung kulit yang terganggu.",
    benefits: "Menghidrasi secara menyeluruh, menenangkan kemerahan, dan memperkuat ketahanan skin barrier.",
    isBestseller: true,
    isNew: false
  }
];
