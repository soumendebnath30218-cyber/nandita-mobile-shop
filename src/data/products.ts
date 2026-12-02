export type ProductCategory = 'new' | 'used' | 'accessories';

export type BrandName =
  | 'Apple'
  | 'Samsung'
  | 'OnePlus'
  | 'Vivo'
  | 'Xiaomi'
  | 'Realme'
  | 'Accessories';

export interface Product {
  id: string;
  name: string;
  brand: BrandName;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  emiPerMonth?: number;
  condition?: string; // e.g., "Sealed Box" | "Mint • 98% Battery"
  badge?: string;
  inStock: boolean;
  storageOptions?: string[];
  colorName: string;
  colorHex: string;
  screenGradient: string;
  isAccessory?: boolean;
  accessoryType?: 'earbuds' | 'charger' | 'watch' | 'case';
  specs: {
    display: string;
    processor: string;
    camera: string;
    battery: string;
  };
  highlights: string[];
}

export const products: Product[] = [
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    brand: 'Apple',
    category: 'new',
    price: 114900,
    originalPrice: 119900,
    emiPerMonth: 4788,
    condition: 'Brand New • Sealed Box',
    badge: 'Flagship',
    inStock: true,
    storageOptions: ['128GB', '256GB', '512GB'],
    colorName: 'Desert Titanium',
    colorHex: '#c8b09a',
    screenGradient: 'from-[#1b2838] via-[#4a304d] to-[#c88a65]',
    specs: {
      display: '6.3" Super Retina XDR 120Hz',
      processor: 'Apple A18 Pro (3nm)',
      camera: '48MP Fusion + 5x Telephoto',
      battery: 'All-day + MagSafe Fast Charge',
    },
    highlights: [
      '1 Year Official Apple India Warranty',
      'Camera Control Button & 4K 120fps Dolby Vision',
      '0% Down Payment EMI Available in Store',
    ],
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    brand: 'Apple',
    category: 'new',
    price: 61900,
    originalPrice: 69900,
    emiPerMonth: 2579,
    condition: 'Brand New • Sealed Box',
    badge: 'Best Seller',
    inStock: true,
    storageOptions: ['128GB', '256GB'],
    colorName: 'Ice Blue',
    colorHex: '#cfe0ee',
    screenGradient: 'from-[#0f2942] via-[#24669c] to-[#87c3eb]',
    specs: {
      display: '6.1" Super Retina XDR OLED',
      processor: 'Apple A16 Bionic',
      camera: '48MP Main + 2x Telephoto',
      battery: 'USB-C • Up to 20 hrs video',
    },
    highlights: [
      'Dynamic Island & Ceramic Shield Front',
      'Free Tempered Glass & Setup at Nandita Mobile Shop',
      'Instant Exchange Bonus on Old iPhones',
    ],
  },
  {
    id: 'galaxy-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'new',
    price: 109999,
    originalPrice: 129999,
    emiPerMonth: 4583,
    condition: 'Brand New • Sealed Box',
    badge: 'Galaxy AI',
    inStock: true,
    storageOptions: ['256GB', '512GB'],
    colorName: 'Titanium Gray',
    colorHex: '#b4b2ac',
    screenGradient: 'from-[#1a1c2c] via-[#3f3d56] to-[#d4af37]',
    specs: {
      display: '6.8" QHD+ Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3 for Galaxy',
      camera: '200MP Quad Tele System',
      battery: '5000 mAh • 45W Fast Charge',
    },
    highlights: [
      'Built-in S Pen & Titanium Frame',
      'Circle to Search & Live Translate AI',
      'Samsung Finance+ Zero Down Payment',
    ],
  },
  {
    id: 'oneplus-13r',
    name: 'OnePlus 13R 5G',
    brand: 'OnePlus',
    category: 'new',
    price: 42999,
    originalPrice: 44999,
    emiPerMonth: 2389,
    condition: 'Brand New • Sealed Box',
    badge: 'Value King',
    inStock: true,
    storageOptions: ['256GB (12GB)', '512GB (16GB)'],
    colorName: 'Nebula Noir',
    colorHex: '#2c3038',
    screenGradient: 'from-[#0f172a] via-[#1e3a8a] to-[#38bdf8]',
    specs: {
      display: '6.78" 1.5K ProXDR 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      camera: '50MP Sony LYT-700 + Telephoto',
      battery: '6000 mAh • 80W SUPERVOOC',
    },
    highlights: [
      'Massive 6000mAh Silicon-Carbon Battery',
      '80W Charger Included in the Box',
      '4 Years OS Updates Guaranteed',
    ],
  },
  {
    id: 'vivo-v40-pro',
    name: 'Vivo V40 Pro 5G',
    brand: 'Vivo',
    category: 'new',
    price: 49999,
    originalPrice: 54999,
    emiPerMonth: 2777,
    condition: 'Brand New • Sealed Box',
    badge: 'ZEISS Camera',
    inStock: true,
    storageOptions: ['256GB (8GB)', '512GB (12GB)'],
    colorName: 'Ganges Blue',
    colorHex: '#6395b8',
    screenGradient: 'from-[#0c2d48] via-[#145da0] to-[#b1d4e0]',
    specs: {
      display: '6.78" 3D Curved AMOLED 120Hz',
      processor: 'Dimensity 9200+ 5G',
      camera: '50MP Triple ZEISS Optics',
      battery: '5500 mAh • 80W FlashCharge',
    },
    highlights: [
      'ZEISS Multifocal Portrait Studio',
      'IP68 Dust & Water Resistance',
      'Ultra-Slim 7.58mm Curved Design',
    ],
  },
  {
    id: 'redmi-note-14-pro',
    name: 'Redmi Note 14 Pro+ 5G',
    brand: 'Xiaomi',
    category: 'new',
    price: 29999,
    originalPrice: 32999,
    emiPerMonth: 1667,
    condition: 'Brand New • Sealed Box',
    badge: 'Popular',
    inStock: true,
    storageOptions: ['128GB (8GB)', '256GB (8GB)'],
    colorName: 'Spectre Blue',
    colorHex: '#4f7396',
    screenGradient: 'from-[#16222a] via-[#3a6073] to-[#7dd3fc]',
    specs: {
      display: '6.67" 1.5K Curved AMOLED',
      processor: 'Snapdragon 7s Gen 3',
      camera: '50MP Light Fusion 800 OIS',
      battery: '6200 mAh • 90W HyperCharge',
    },
    highlights: [
      'Corning Gorilla Glass Victus 2',
      'IP68 Waterproof Rating in Mid-Range',
      '90W Charger Included in Box',
    ],
  },
  {
    id: 'used-iphone-14-pro',
    name: 'iPhone 14 Pro (Certified Pre-Owned)',
    brand: 'Apple',
    category: 'used',
    price: 56500,
    originalPrice: 119900,
    condition: 'Mint • 92% Battery Health',
    badge: 'Certified Used',
    inStock: true,
    storageOptions: ['128GB', '256GB'],
    colorName: 'Space Black',
    colorHex: '#2f2f33',
    screenGradient: 'from-[#141418] via-[#38334e] to-[#7c6aa8]',
    specs: {
      display: '6.1" ProMotion 120Hz OLED',
      processor: 'Apple A16 Bionic',
      camera: '48MP ProRAW Triple Camera',
      battery: '92% Health • Original Parts',
    },
    highlights: [
      '32-Point Hardware Check Passed',
      'Original Box, Bill & 3 Months Store Warranty',
      'Zero Scratches — Like-New Condition',
    ],
  },
  {
    id: 'used-s23-5g',
    name: 'Samsung Galaxy S23 5G (Pre-Owned)',
    brand: 'Samsung',
    category: 'used',
    price: 33500,
    originalPrice: 74999,
    condition: 'Mint • 8 Months Old',
    badge: 'Great Deal',
    inStock: true,
    storageOptions: ['128GB (8GB)'],
    colorName: 'Cream',
    colorHex: '#ede7da',
    screenGradient: 'from-[#1e293b] via-[#64748b] to-[#f1f5f9]',
    specs: {
      display: '6.1" Dynamic AMOLED 2X 120Hz',
      processor: 'Snapdragon 8 Gen 2',
      camera: '50MP Nightography + 3x Zoom',
      battery: '3900 mAh • Fast Wireless',
    },
    highlights: [
      '100% Unopened Original Device',
      'Includes Original Cable & Store Warranty',
      'Compact Flagship Feel',
    ],
  },
  {
    id: 'airpods-pro-2',
    name: 'Apple AirPods Pro (2nd Gen USB-C)',
    brand: 'Accessories',
    category: 'accessories',
    price: 21900,
    originalPrice: 24900,
    condition: 'Brand New • 100% Genuine',
    badge: 'Original Audio',
    inStock: true,
    colorName: 'White',
    colorHex: '#f5f5f7',
    screenGradient: 'from-[#e2e8f0] to-[#ffffff]',
    isAccessory: true,
    accessoryType: 'earbuds',
    specs: {
      display: 'H2 Chip • Adaptive Audio',
      processor: '2x Active Noise Cancellation',
      camera: 'Conversation Awareness',
      battery: 'Up to 30 hrs with MagSafe Case',
    },
    highlights: [
      '100% Genuine Apple Sealed Pack',
      'USB-C Charging Case with Precision Finding',
      '1 Year Official Apple Warranty',
    ],
  },
  {
    id: 'apple-20w-magsafe',
    name: 'Original 20W USB-C + MagSafe Bundle',
    brand: 'Accessories',
    category: 'accessories',
    price: 3499,
    originalPrice: 4500,
    condition: 'Genuine Store Bundle',
    badge: 'Combo Offer',
    inStock: true,
    colorName: 'Silver / White',
    colorHex: '#e5e7eb',
    screenGradient: 'from-[#f8fafc] to-[#e2e8f0]',
    isAccessory: true,
    accessoryType: 'charger',
    specs: {
      display: '20W Power Delivery Adapter',
      processor: 'Fast Charge 50% in 30 Mins',
      camera: 'Braided USB-C Cable Included',
      battery: 'Surge & Overheat Protected',
    },
    highlights: [
      'Safe for iPhone Battery Health',
      'Includes Tempered Glass Free Installation',
      '6 Months Replacement Warranty',
    ],
  },
  {
    id: 'galaxy-watch-7',
    name: 'Samsung Galaxy Watch 7 (44mm)',
    brand: 'Accessories',
    category: 'accessories',
    price: 27999,
    originalPrice: 32999,
    emiPerMonth: 1555,
    condition: 'Brand New • Sealed Box',
    badge: 'Smartwatch',
    inStock: true,
    colorName: 'Silver',
    colorHex: '#d1d5db',
    screenGradient: 'from-[#0f172a] via-[#1e293b] to-[#0ea5e9]',
    isAccessory: true,
    accessoryType: 'watch',
    specs: {
      display: '1.5" Sapphire Crystal Super AMOLED',
      processor: '3nm Exynos W1000',
      camera: 'Dual-Frequency GPS & BioActive',
      battery: 'Fast Wireless Charging',
    },
    highlights: [
      'Energy Score & Sleep Apnea Insights',
      'Sapphire Glass Durability',
      'Instant Pairing with All Android Phones',
    ],
  },
];
