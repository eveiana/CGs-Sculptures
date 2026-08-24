import { Sculpture, User } from '../types';
import akinyiImg from '../assets/images/akinyi_sculpture_1786703518419.png';
import bosiboriImg from '../assets/images/bosibori_sculpture_1786703532369.png';
import morioImg from '../assets/images/morio_sculpture_1786703547674.png';
import nyanduseImg from '../assets/images/nyanduse_sculpture_1786703560478.png';
import wacukaImg from '../assets/images/wacuka_sculpture_1786703573951.png';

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
  bio: `In March 2025, I took a much-needed break from Creatives Garage to rest and recharge. During that time, I enrolled in a pottery class and by the time I walked out, I was convinced I could sculpt. Meet the WATU collection—my clay squad.`,
  tagline: 'Now, let me introduce you to my clay friends:',
};

export const INITIAL_SCULPTURES: Sculpture[] = [
  {
    id: 'sculpture-bosibori',
    title: 'Boss-Bori',
    artist: 'Ithayu',
    artistBio: 'Ithayu is a visionary creative at Creatives Garage Nairobi. In March 2025, after taking a restorative break and enrolling in pottery, she began hand-moulding expressive clay portraits that capture the essence of Nairobi\'s vibrant spirit.',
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
    description: `Boss-Bori is, in every true essence, a BOSS. She's got this unapologetic energy badass loca wrapped in a headscarf that gives off serious Erykah Badu vibes. There's a joint hanging from her lips—not just as accessory, but as attitude. She's the one who walks in and commands the room without saying a word. Raw, unfiltered, and absolutely unforgettable.`,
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
    description: `Don't let her calm demeanor fool you, she's no pushover. She's just mastered the art of minding her business and living soft, with a stash of supplements and self-awareness to keep her centered. Wacuka is zen meets strength—peace without passivity.`,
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
    description: `Akinyi (Named by Jay) was my very first attempt at sculpting and oh boy, did I struggle with the eyes and the lips. I didn't have a proper stand, so I improvised and used the kitchen towel holder from my studio. She's imperfectly perfect—the genesis of a creative obsession.`,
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
    description: `Morio is the first guy in the crew and definitely not the last. His hair? Think Mr. T, but with an extra dose of cool. He doesn't have grills yet, but trust, he's saving up because he's got that swagger and the ambition to match.`,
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
    description: `Nyanduse (named by my good friend Gakii) is the fifth to join the fold, and she's unapologetically herself. No hair, no problem. In fact, that's exactly what makes her cool, raw, and effortlessly authentic. That tongue out? It's not disrespect—it's freedom.`,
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
  }
];
