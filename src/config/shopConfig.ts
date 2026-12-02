export interface ShopConfig {
  shopName: string;
  shortName: string;
  monogram: string;
  legalName: string;
  establishedYear: string;
  tagline: string;
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  shortLocation: string;
  fullAddress: string;
  phoneDisplay: string;
  whatsappNumber: string;
  hours: string;
  rating: string;
  reviewCount: string;
  heroImage: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  authorizedBrands: string[];
  emiPartners: string[];
  stats: {
    value: string;
    label: string;
  }[];
  whyChooseUs: {
    title: string;
    description: string;
  }[];
  services: {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    badge: string;
    highlights: string[];
    whatsappText: string;
  }[];
  testimonials: {
    name: string;
    area: string;
    rating: number;
    comment: string;
    device: string;
  }[];
}

export const shopConfig: ShopConfig = {
  shopName: 'Nandita Mobile Shop',
  shortName: 'Nandita Mobile',
  monogram: 'NM',
  legalName: 'M/S Nandita',
  establishedYear: '2000',
  tagline: "Nabadwip's Trusted Smartphone, Accessories & Express Repair Showroom",
  heroBadge: 'Serving Nabadwip Since 2000 • Poramatala More',
  heroTitleStart: 'Nandita Mobile Shop.',
  heroTitleHighlight: 'Your Trusted Tech Partner in Nabadwip.',
  heroSubtitle:
    'Visit our Poramatala Road showroom for 100% genuine new smartphones, certified pre-owned phones, original accessories, and 30-minute express repair—backed by instant WhatsApp pricing & 0% down-payment EMI.',
  shortLocation: 'Poramatala Road, Nabadwip',
  fullAddress:
    'Poramatala Road (Paramtala Mod / Malanchya Para Road), Nabadwip, Nadia, West Bengal 741302',
  phoneDisplay: '+91 93337 66804',
  whatsappNumber: '919333766804',
  hours: '10:00 AM – 10:00 PM (Open All Days)',
  rating: '4.8',
  reviewCount: '320+',
  heroImage: '/images/hero-store.jpg',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nandita+Mobile+Shop+Poramatala+Road+Nabadwip',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Poramatala%20Road,%20Nabadwip,%20West%20Bengal%20741302&t=&z=16&ie=UTF8&iwloc=&output=embed',
  authorizedBrands: ['Apple', 'Samsung', 'OnePlus', 'Vivo', 'Oppo', 'Xiaomi', 'Realme'],
  emiPartners: ['Bajaj Finserv', 'HDFC EasyEMI', 'IDFC First', 'TVS Credit', 'Samsung Finance+'],
  stats: [
    { value: 'Since 2000', label: '25+ Years of Local Trust' },
    { value: '15,000+', label: 'Happy Customers in Nadia' },
    { value: '30 Min', label: 'Express Screen & Battery Care' },
    { value: '0% Down', label: 'Instant In-Store EMI' },
  ],
  whyChooseUs: [
    {
      title: '100% Sealed & GST Billed',
      description:
        'Every new smartphone comes with an official brand warranty, sealed box verification, and genuine GST invoice.',
    },
    {
      title: 'Live In-Store Price Match',
      description:
        'Message us on WhatsApp before visiting Poramatala More to lock in today’s best store discount & free accessories.',
    },
    {
      title: 'Free Setup & Data Transfer',
      description:
        'We transfer all your WhatsApp chats, contacts, and photos safely to your new phone right at our counter.',
    },
  ],
  services: [
    {
      id: 'repair',
      title: 'Express Repair Lab',
      subtitle: 'Same-day precision hardware & software care',
      description:
        'Cracked display, draining battery, charging port issue, or speaker repair? Our skilled technicians fix most smartphones in 30–60 minutes right in front of you.',
      badge: '90-Day Warranty',
      highlights: [
        'Original-Grade Display & Battery Replacement',
        'iPhone & Android Motherboard Micro-Soldering',
        '100% Data Privacy — Repaired Openly at Counter',
      ],
      whatsappText:
        'Hello Nandita Mobile Shop! I need a repair quote for my smartphone.',
    },
    {
      id: 'exchange',
      title: 'Instant Phone Exchange',
      subtitle: 'Top resale value for your existing phone',
      description:
        'Upgrade at Poramatala Road effortlessly. Bring your old iPhone or Android for a quick 5-minute check and get an instant price deduction on your new phone.',
      badge: 'Best Value Guaranteed',
      highlights: [
        '5-Minute Transparent Device Valuation',
        'Special Upgrade Bonus on Flagship Models',
        'Complete Data Backup & Secure Wipe Included',
      ],
      whatsappText:
        'Hello Nandita Mobile Shop! I want to exchange my old phone for a new one.',
    },
    {
      id: 'emi',
      title: 'Zero-Hassle Easy EMI',
      subtitle: 'Take home your dream phone today',
      description:
        'Flexible monthly installments with minimal documentation. Available on all smartphones above ₹10,000 with instant 10-minute approval.',
      badge: '0% Down Payment*',
      highlights: [
        'Bajaj Finserv, HDFC, IDFC & Samsung Finance+',
        'Instant Approval with Aadhaar & PAN Card',
        'No-Cost EMI Plans on Popular 5G Phones',
      ],
      whatsappText:
        'Hello Nandita Mobile Shop! Please share EMI eligibility and plans for a smartphone.',
    },
  ],
  testimonials: [
    {
      name: 'Subhajit Saha',
      area: 'Poramatala, Nabadwip',
      rating: 5,
      device: 'iPhone 15 • Easy EMI',
      comment:
        'Nandita Mobile Shop has been our family’s go-to phone store since childhood. Bought my iPhone 15 on Bajaj EMI in 15 minutes with free tempered glass and data transfer.',
    },
    {
      name: 'Ananya Chatterjee',
      area: 'Mayapur Road, Nadia',
      rating: 5,
      device: 'Samsung Galaxy S24',
      comment:
        'Got a much better exchange price for my old phone than online apps. Very polite staff and 100% genuine sealed-box experience.',
    },
    {
      name: 'Rohan Mondal',
      area: 'Nabadwip Dham',
      rating: 5,
      device: 'Express Display Repair',
      comment:
        'My screen broke in the morning and they replaced it within 40 minutes at a very fair rate. Looks and works like brand new!',
    },
  ],
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${shopConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
