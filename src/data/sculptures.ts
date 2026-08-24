import { Sculpture, User } from '../types';
import akinyiImg from '../assets/images/akinyi_sculpture_1786703518419.jpg';
import bosiboriImg from '../assets/images/bosibori_sculpture_1786703532369.jpg';
import morioImg from '../assets/images/morio_sculpture_1786703547674.jpg';
import nyanduseImg from '../assets/images/nyanduse_sculpture_1786703560478.jpg';
import wacukaImg from '../assets/images/wacuka_sculpture_1786703573951.jpg';

export const DEFAULT_USERS: User[] = [
  {
    id: 'user-evaline',
    name: 'Evaline Atieno',
    email: 'evalineatieno857@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'collector',
    organization: 'East Africa Art Patron Collective',
    walletBalance: 3500000,
  },
  {
    id: 'user-ithayu',
    name: 'Ithayu',
    email: 'ithayu@creativesgarage.org',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    role: 'artist',
    organization: 'Creatives Garage / ithayu.me',
    walletBalance: 1850000,
  },
];

// Helper to generate dynamic future timestamp
const futureDate = (days: number, hours: number = 5, mins: number = 49): string => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(d.getHours() + hours);
  d.setMinutes(d.getMinutes() + mins);
  return d.toISOString();
};

export const WATU_COLLECTION_STORY = {
  title: 'WATU Clay Sculptures',
  subtitle: 'Hand-moulded portrait sculptures exploring the beauty and fragility of human existence',
  author: 'Ithayu',
  bio: `In March 2025, I took a much-needed break from Creatives Garage to rest and recharge. During that time, I enrolled in a pottery class and by the time I walked out, I was convinced I could [...]
  tagline: 'Now, let me introduce you to my clay friends:',
};

export const INITIAL_SCULPTURES: Sculpture[] = [
  {
    id: 'sculpture-bosibori',
    title: 'Boss-Bori',
    artist: 'Ithayu',
    artistBio: 'Ithayu is a visionary creative at Creatives Garage Nairobi. In March 2025, after taking a restorative break and enrolling in pottery, she began hand-moulding expressive clay portra[...]
    year: 2025,
    medium: 'Raw Bisque Terracotta paired with Fired High-Gloss Black Glazed Edition on Natural Cedar Wood Slab Plinth',
    category: 'Ceramic & Mixed',
    dimensions: '72 × 34 × 28 cm (including wood slab)',
    weight: '18.2 kg',
    startingBid: 180000,
    currentBid: 320000,
    reservePrice: 300000,
    reserveMet: true,
    bidCount: 19,
    imageUrl: bosiboriImg,
    galleryImages: [
      bosiboriImg,
      'https://images.unsplash.com/photo-1549887534-1541e9326642?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=1000&auto=format&fit=crop&q=85'
    ],
    endTime: futureDate(1, 14, 15),
    status: 'ending_soon',
    description: `Boss-Bori is, in every true essence, a BOSS. She's got this unapologetic energy badass loca wrapped in a headscarf that gives off serious Erykah Badu vibes. There's a joint hangi[...]
    provenance: 'Created for the WATU Clay Collection (2025) by Ithayu. First studio release from Creatives Garage Nairobi.',
    authenticityCertificate: 'WATU-ITHAYU-2025-BB01 signed original studio certificate with provenance registry',
    estimatedValue: 'KSh 380,000 – KSh 520,000',
    featured: true,
    sellerId: 'user-ithayu',
    sellerName: 'Ithayu',
    sellerOrg: 'Creatives Garage Nairobi',
    bids: [
      {
        id: 'b-bs-1',
        sculptureId: 'sculpture-bosibori',
        bidderId: 'u-collector-12',
        bidderName: 'Siddharth M.',
        bidderEmail: 'siddharth@mahindra-art.in',
        amount: 220000,
        timestamp: '1 day ago',
      },
      {
        id: 'b-bs-2',
        sculptureId: 'sculpture-bosibori',
        bidderId: 'u-collector-58',
        bidderName: 'Kwame Mensah',
        bidderEmail: 'kwame@accra-modern.gh',
        amount: 280000,
        timestamp: '6 hours ago',
      },
      {
        id: 'b-bs-3',
        sculptureId: 'sculpture-bosibori',
        bidderId: 'user-evaline',
        bidderName: 'Evaline Atieno',
        bidderEmail: 'evalineatieno857@gmail.com',
        amount: 320000,
        timestamp: '35 mins ago',
      }
    ]
  },
  {
    id: 'sculpture-wacuka',
    title: 'Wacuka',
    artist: 'Ithayu',
    artistBio: 'Ithayu is a Kenyan creative exploring raw earthenware portraiture at Creatives Garage, sculpting characters that reflect peace, self-sovereignty, and emotional resilience.',
    year: 2025,
    medium: 'Hand-Moulded Natural Clay with Sculpted Locs & Soft Satin Finish',
    category: 'Terracotta & Clay',
    dimensions: '76 × 29 × 25 cm',
    weight: '13.5 kg',
    startingBid: 140000,
    currentBid: 285000,
    reservePrice: 250000,
    reserveMet: true,
    bidCount: 18,
    imageUrl: wacukaImg,
    galleryImages: [
      wacukaImg,
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1549887534-1541e9326642?w=1000&auto=format&fit=crop&q=85'
    ],
    endTime: futureDate(2, 19, 50),
    status: 'live',
    description: `Don't let her calm demeanor fool you, she's no pushover. She's just mastered the art of minding her business and living soft, with a stash of supplements and self-awareness to k[...]
    provenance: 'Second official portrait sculpture in the WATU collection by Ithayu (Creatives Garage Nairobi, 2025).',
    authenticityCertificate: 'WATU-ITHAYU-2025-WC02 authenticated studio stamp',
    estimatedValue: 'KSh 320,000 – KSh 460,000',
    featured: true,
    sellerId: 'user-ithayu',
    sellerName: 'Ithayu',
    sellerOrg: 'Creatives Garage Nairobi',
    bids: [
      {
        id: 'b-wc-1',
        sculptureId: 'sculpture-wacuka',
        bidderId: 'u-collector-62',
        bidderName: 'Klaus Vanderhoof',
        bidderEmail: 'klaus@vanderhoof-capital.de',
        amount: 180000,
        timestamp: '1 day ago',
      },
      {
        id: 'b-wc-2',
        sculptureId: 'sculpture-wacuka',
        bidderId: 'u-collector-34',
        bidderName: 'Yuki Takahashi',
        bidderEmail: 'yuki@roppongi-arts.jp',
        amount: 235000,
        timestamp: '7 hours ago',
      },
      {
        id: 'b-wc-3',
        sculptureId: 'sculpture-wacuka',
        bidderId: 'u-collector-15',
        bidderName: 'Zane Gallagher',
        bidderEmail: 'zane@gallagher-design.com',
        amount: 285000,
        timestamp: '45 mins ago',
      }
    ]
  },
  {
    id: 'sculpture-akinyi',
    title: 'Akinyi',
    artist: 'Ithayu',
    artistBio: 'Ithayu started her clay sculpting journey in March 2025 after a break from Creatives Garage, producing the landmark WATU series of expressive character busts.',
    year: 2025,
    medium: 'Hand-Moulded Raw Terracotta Earthenware on Kitchen Towel Stand Support',
    category: 'Terracotta & Clay',
    dimensions: '68 × 28 × 24 cm',
    weight: '12.4 kg',
    startingBid: 120000,
    currentBid: 240000,
    reservePrice: 200000,
    reserveMet: true,
    bidCount: 14,
    imageUrl: akinyiImg,
    galleryImages: [
      akinyiImg,
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=1000&auto=format&fit=crop&q=85'
    ],
    endTime: futureDate(2, 6, 30),
    status: 'live',
    description: `Akinyi (Named by Jay) was my very first attempt at sculpting and oh boy, did I struggle with the eyes and the lips. I didn't have a proper stand, so I improvised and used the ki[...]
    provenance: 'The historic Genesis Sculpture (#1) of the WATU Collection by Ithayu (Creatives Garage Nairobi, March 2025).',
    authenticityCertificate: 'WATU-ITHAYU-2025-AK03 inaugural piece certificate of authenticity',
    estimatedValue: 'KSh 300,000 – KSh 420,000',
    featured: true,
    sellerId: 'user-ithayu',
    sellerName: 'Ithayu',
    sellerOrg: 'Creatives Garage Nairobi',
    bids: [
      {
        id: 'b-ak-1',
        sculptureId: 'sculpture-akinyi',
        bidderId: 'u-collector-99',
        bidderName: 'Hansel R.',
        bidderEmail: 'h.richter@zurich-art.ch',
        amount: 150000,
        timestamp: '18 hours ago',
      },
      {
        id: 'b-ak-2',
        sculptureId: 'sculpture-akinyi',
        bidderId: 'u-collector-44',
        bidderName: 'Camille Dubois',
        bidderEmail: 'camille@atelier-dubois.fr',
        amount: 195000,
        timestamp: '9 hours ago',
      },
      {
        id: 'b-ak-3',
        sculptureId: 'sculpture-akinyi',
        bidderId: 'user-evaline',
        bidderName: 'Evaline Atieno',
        bidderEmail: 'evalineatieno857@gmail.com',
        amount: 240000,
        timestamp: '1 hour ago',
      }
    ]
  },
  {
    id: 'sculpture-morio',
    title: 'Morio',
    artist: 'Ithayu',
    artistBio: 'Ithayu captures the vibrant youth culture and pulse of Nairobi through tactile, expressive character sculpting in the WATU collection.',
    year: 2025,
    medium: 'Hand-Sculpted Earthenware with Mr. T Hairstyle & Textured Finish',
    category: 'Terracotta & Clay',
    dimensions: '75 × 30 × 26 cm',
    weight: '14.1 kg',
    startingBid: 90000,
    currentBid: 195000,
    reservePrice: 160000,
    reserveMet: true,
    bidCount: 12,
    imageUrl: morioImg,
    galleryImages: [
      morioImg,
      'https://images.unsplash.com/photo-1582561424760-0321d75e81fa?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1000&auto=format&fit=crop&q=85'
    ],
    endTime: futureDate(3, 8, 45),
    status: 'live',
    description: `Morio is the first guy in the crew and definitely not the last. His hair? Think Mr. T, but with an extra dose of cool. He doesn't have grills yet, but trust, he's saving up beca[...]
    provenance: 'WATU Collection (Creatives Garage Nairobi, 2025) by Ithayu.',
    authenticityCertificate: 'WATU-ITHAYU-2025-MR04 verified studio certificate',
    estimatedValue: 'KSh 250,000 – KSh 350,000',
    featured: true,
    sellerId: 'user-ithayu',
    sellerName: 'Ithayu',
    sellerOrg: 'Creatives Garage Nairobi',
    bids: [
      {
        id: 'b-mr-1',
        sculptureId: 'sculpture-morio',
        bidderId: 'u-collector-31',
        bidderName: 'Aria Thorne',
        bidderEmail: 'aria.thorne@sfmodern.org',
        amount: 120000,
        timestamp: '1 day ago',
      },
      {
        id: 'b-mr-2',
        sculptureId: 'sculpture-morio',
        bidderId: 'u-collector-88',
        bidderName: 'Tariq Al-Mansoor',
        bidderEmail: 'tariq@almansoor.ae',
        amount: 195000,
        timestamp: '4 hours ago',
      }
    ]
  },
  {
    id: 'sculpture-nyanduse',
    title: 'Nyanduse',
    artist: 'Ithayu',
    artistBio: 'Ithayu is a sculptor and storyteller at Creatives Garage Nairobi, celebrating uncurated candor, emotional truth, and unapologetic character in clay.',
    year: 2025,
    medium: 'Hand-Moulded Natural Terracotta Clay with Dramatic Tongue-Out Expression',
    category: 'Terracotta & Clay',
    dimensions: '70 × 26 × 24 cm',
    weight: '11.8 kg',
    startingBid: 110000,
    currentBid: 210000,
    reservePrice: 180000,
    reserveMet: true,
    bidCount: 16,
    imageUrl: nyanduseImg,
    galleryImages: [
      nyanduseImg,
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=1000&auto=format&fit=crop&q=85'
    ],
    endTime: futureDate(4, 11, 20),
    status: 'live',
    description: `Nyanduse (named by my good friend Gakii) is the fifth to join the fold, and she's unapologetically herself. No hair, no problem. In fact, that's exactly what makes her cool, raw[...]
    provenance: 'Fifth sculpture in the WATU Collection by Ithayu (Creatives Garage Nairobi, 2025).',
    authenticityCertificate: 'WATU-ITHAYU-2025-NY05 verified studio provenance stamp',
    estimatedValue: 'KSh 280,000 – KSh 390,000',
    featured: true,
    sellerId: 'user-ithayu',
    sellerName: 'Ithayu',
    sellerOrg: 'Creatives Garage Nairobi',
    bids: [
      {
        id: 'b-ny-1',
        sculptureId: 'sculpture-nyanduse',
        bidderId: 'u-collector-77',
        bidderName: 'Lord Arthur Sterling',
        bidderEmail: 'sterling@mayfair-arts.co.uk',
        amount: 140000,
        timestamp: '2 days ago',
      },
      {
        id: 'b-ny-2',
        sculptureId: 'sculpture-nyanduse',
        bidderId: 'u-collector-19',
        bidderName: 'Mei-Ling Chen',
        bidderEmail: 'chen.meiling@taipei-fineart.tw',
        amount: 210000,
        timestamp: '2 hours ago',
      }
    ]
  },
  {
    id: 'sculpture-1',
    title: 'Eternal Loop',
    artist: 'Mara Voss',
    artistBio: 'Mara Voss is a Berlin-based spatial sculptor exploring topological continuity, Möbius geometries, and high-tensile patinated bronze.',
    year: 2023,
    medium: 'Cast Bronze with Dark Verdigris Patina',
    category: 'Bronze',
    dimensions: '74 × 48 × 35 cm',
    weight: '24.2 kg',
    startingBid: 80000,
    currentBid: 120000,
    reservePrice: 150000,
    reserveMet: false,
    bidCount: 9,
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1000&auto=format&fit=crop&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=1000&auto=format&fit=crop&q=85'
    ],
    endTime: futureDate(3, 5, 49),
    status: 'live',
    description: 'A seamless, undulating continuous ribbon cast in solid bronze. Eternal Loop captures tension and perpetual motion through subtle convex transitions that reflect ambient light dy[...]
    provenance: 'Acquired directly from the artist\'s Friedrichshain studio. Displayed at Art Basel Discovery Section 2023.',
    authenticityCertificate: 'CG-AUCTION-2023-0891 verified with cryptographic provenance hash',
    estimatedValue: 'KSh 180,000 – KSh 250,000',
    featured: false,
    sellerId: 'user-gallery-1',
    sellerName: 'Creatives Garage Curatorial Archive',
    sellerOrg: 'Creatives Garage International',
    bids: [
      {
        id: 'b-101',
        sculptureId: 'sculpture-1',
        bidderId: 'u-collector-99',
        bidderName: 'Hansel R.',
        bidderEmail: 'h.richter@zurich-art.ch',
        amount: 90000,
        timestamp: '18 hours ago',
      },
      {
        id: 'b-102',
        sculptureId: 'sculpture-1',
        bidderId: 'u-collector-44',
        bidderName: 'Camille Dubois',
        bidderEmail: 'camille@atelier-dubois.fr',
        amount: 105000,
        timestamp: '11 hours ago',
      },
      {
        id: 'b-103',
        sculptureId: 'sculpture-1',
        bidderId: 'u-collector-12',
        bidderName: 'Siddharth M.',
        bidderEmail: 'siddharth@mahindra-art.in',
        amount: 120000,
        timestamp: '2 hours ago',
      }
    ]
  },
  {
    id: 'sculpture-3',
    title: 'Amber Flow',
    artist: 'Lena Kowalski',
    artistBio: 'A master glassmaker and sculptor from Krakow, Kowalski combines hot-sculpted soda-lime crystal with molten cast brass cores.',
    year: 2024,
    medium: 'Hand-Blown Honey Amber Crystal & Brushed Brass Base',
    category: 'Glass',
    dimensions: '56 × 32 × 28 cm',
    weight: '11.2 kg',
    startingBid: 180000,
    currentBid: 260000,
    reservePrice: 240000,
    reserveMet: true,
    bidCount: 14,
    imageUrl: 'https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=1000&auto=format&fit=crop&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1000&auto=format&fit=crop&q=85'
    ],
    endTime: futureDate(7, 5, 49),
    status: 'live',
    description: 'A mesmerizing organic form frozen in radiant amber crystal. Light refracts through internal micro-bubbles and liquid inclusions, creating an intoxicating warmth under changing d[...]
    provenance: 'Direct from Krakow Glass Triennale, Winner of 2024 Innovations in Form Award.',
    authenticityCertificate: 'CG-AUCTION-2024-1109 with artisan glassblower mark',
    estimatedValue: 'KSh 320,000 – KSh 450,000',
    featured: false,
    sellerId: 'user-gallery-3',
    sellerName: 'Vistula Fine Glass Guild',
    sellerOrg: 'Creatives Garage Network',
    bids: [
      {
        id: 'b-301',
        sculptureId: 'sculpture-3',
        bidderId: 'u-collector-52',
        bidderName: 'Elena Rostova',
        bidderEmail: 'elena@rostova-gallery.at',
        amount: 220000,
        timestamp: '1 day ago',
      },
      {
        id: 'b-302',
        sculptureId: 'sculpture-3',
        bidderId: 'user-evaline',
        bidderName: 'Evaline Atieno',
        bidderEmail: 'evalineatieno857@gmail.com',
        amount: 260000,
        timestamp: '4 hours ago',
      }
    ]
  },
  {
    id: 'sculpture-4',
    title: 'Reclining Muse',
    artist: 'Julian St. Clair',
    artistBio: 'Julian St. Clair is a classical-modernist sculptor trained in Florence, dedicated to reinterpreting human anatomy through monolithic stone reduction.',
    year: 2021,
    medium: 'Statuary Carrara Marble on Black Belgian Granite Plinth',
    category: 'Marble & Stone',
    dimensions: '92 × 50 × 44 cm',
    weight: '62.0 kg',
    startingBid: 250000,
    currentBid: 350000,
    reservePrice: 380000,
    reserveMet: false,
    bidCount: 16,
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop&q=85',
      'https://images.unsplash.com/photo-1582561424760-0321d75e81fa?w=1000&auto=format&fit=crop&q=85'
    ],
    endTime: futureDate(2, 5, 49),
    status: 'ending_soon',
    description: 'Carved from a single flawless block of Carrara marble. Reclining Muse captures an intimate, serene moment of repose, contrasting velvet-satin polished skin with rough-chiseled b[...]
    provenance: 'Private Collection, Geneva (2021–2024). Consigned for Creatives Garage Benefit Auction.',
    authenticityCertificate: 'CG-AUCTION-2021-0082 with Carrara quarry certification',
    estimatedValue: 'KSh 500,000 – KSh 650,000',
    featured: false,
    sellerId: 'user-gallery-4',
    sellerName: 'St. Clair Studio Editions',
    sellerOrg: 'Creatives Garage Partner',
    bids: [
      {
        id: 'b-401',
        sculptureId: 'sculpture-4',
        bidderId: 'u-collector-77',
        bidderName: 'Lord Arthur Sterling',
        bidderEmail: 'sterling@mayfair-arts.co.uk',
        amount: 310000,
        timestamp: '2 days ago',
      },
      {
        id: 'b-402',
        sculptureId: 'sculpture-4',
        bidderId: 'u-collector-19',
        bidderName: 'Mei-Ling Chen',
        bidderEmail: 'chen.meiling@taipei-fineart.tw',
        amount: 350000,
        timestamp: '3 hours ago',
      }
    ]
  }
];
