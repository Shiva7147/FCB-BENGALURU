import { Screening, Product, MembershipConfig, ScreeningMediaConfig } from '../types';
import { INITIAL_SCREENINGS, INITIAL_PRODUCTS } from '../data/mockData';

export const STORAGE_KEYS = {
  SCREENINGS: 'fcb_bengaluru_screenings_v4',
  PRODUCTS: 'fcb_bengaluru_products_v3',
  MEMBERSHIP_CONFIG: 'fcb_bengaluru_membership_config_v2',
  SCREENING_MEDIA: 'fcb_bengaluru_screening_media_v3',
  LAST_SYNC: 'fcb_bengaluru_last_sync'
};

export const DEFAULT_SCREENING_MEDIA: ScreeningMediaConfig = {
  driveFolderUrl: 'https://drive.google.com/drive/folders/1NwANncJw0mFJBqX4waVtG3slESgwMaiz',
  scrollerImages: [
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290437/m4e0ttplvvhc3nvl21ss.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290437/ldmgsgnpqqplvasextek.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290436/gxczy5mlndisi3subkyv.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290437/smupfuxm4s7zvrwlj3la.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290436/bdp38p9kmgjdk3p6qumi.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290436/lhd8omjjr2wtmmjayl79.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290438/mezvxmvcnbggux6f9atc.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290439/kqfdn4ytk5c8exqm7q2c.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290439/wftkfgcvmid3qqyrt9hw.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290439/qxafzmhnl2n513sfjwoz.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290439/krf8iokgagdua0hnguo2.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290439/sko3ilv6gtfzqzc3zai5.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290440/miwl0om2rn56h1agddcw.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290440/ocbxyxahxuwpkjzwqea0.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290440/qaodlntjltwwpckj9ugd.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290440/n9xdkr9mksftmxqufgwy.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290440/iddnefs8sfrx4vsu5jmo.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290440/s4no8lprxjk4kz12rmdx.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/kcucfn9dszn85jerhczz.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/uiu0i1utjr6lpnlxvipl.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/bgaabd1rjgknffwrdrd0.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/b6udbrjukviy3uz6dt5j.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/lxtxwhn1kohlvhb3oxca.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/crnzegmqk1m6e4jygypk.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/anwp49atacomxqvj0csu.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/c7cyjp4njgm72k7crnio.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/skx4wbmv6byfsuoi7ix9.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/okupylfzfiyrqp5aiwme.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290445/feereym7z8xlchfkgxid.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/y4tebycfhsc7rqfzjwid.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/sop8nu41t5eaejbvysnb.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/uxvhweiprwy6kb9j1yeo.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290448/lm39ey61qkxtpwhm01qa.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/jpoogrqwqy0ztebhisun.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290447/djjrsfule7euma2irwdu.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290447/omjbfsqmgilmkitkbji0.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290449/feo2ziqusqvatbcsnnix.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290450/qcjrioyiz7nfv0h4zhbt.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290452/ulfp1srhuufjicorb58r.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290452/yqsrprmnq1k9p748lpqa.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290453/oega0q0ph9ywfdgw5ckv.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290450/scz7yoimlxwswvjktnmb.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290461/dqnh6jbkuejb1rim7hsc.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290454/fytiw1sjdzjx2n3mslwr.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290454/lbqquxl8vkmuznqi0lbd.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290456/b4sx8ljjufnesplvtug3.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290455/dv3ullyar0dmn91togqy.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290455/c5aauqrvcsizrdcy6o0z.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290463/the7vibuejfsrrwhmdeg.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290464/embunqgnmj0ak0tafjs2.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290464/xsg9reqcbs6sup0g1cdc.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290463/mrgbij7vb7gpj3i5cggc.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290463/uoowr6sn3mpxdyyc0q1l.jpg',
    'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290463/qyfzguqrjcjw8nmwlvtu.jpg'
  ]
};

export const extractDriveFolderId = (url: string): string | null => {
  if (!url) return null;
  const match = url.match(/\/folders\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
};

export const normalizeDriveImageUrl = (url: string): string => {
  const trimmed = url.trim();
  if (!trimmed) return trimmed;
  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (fileMatch && trimmed.includes('drive.google.com') && !trimmed.includes('/folders/')) {
    return `https://lh3.googleusercontent.com/d/${fileMatch[1]}=w1200`;
  }
  return trimmed;
};

export const DEFAULT_MEMBERSHIP_CONFIG: MembershipConfig = {
  culerPrice: 399,
  sociPrice: 999,
  taxRatePercent: 5,
  platformFee: 20,
  availableKitSizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
  sizePriceSlabs: {
    'S': 0,
    'M': 0,
    'L': 0,
    'XL': 0,
    'XXL': 50,
    '3XL': 100
  },
  razorpayKeyId: ''
};

// Initial screenings with external ticket URLs
const SEED_SCREENINGS: Screening[] = INITIAL_SCREENINGS.map((sc, idx) => ({
  ...sc,
  ticketUrl: sc.ticketUrl || (idx === 0 
    ? 'https://in.bookmyshow.com/bengaluru/events'
    : idx === 1 
    ? 'https://insider.in/bengaluru'
    : 'https://linktr.ee/fcb.bengaluru')
}));

// Initial products with original price comparison
const SEED_PRODUCTS: Product[] = INITIAL_PRODUCTS.map((prod, idx) => ({
  ...prod,
  originalPrice: prod.originalPrice || (idx === 0 ? 999 : idx === 1 ? 1199 : idx === 2 ? 699 : 1599)
}));

export const loadStoredScreenings = (): Screening[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SCREENINGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SCREENINGS, JSON.stringify(SEED_SCREENINGS));
      return SEED_SCREENINGS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_SCREENINGS;
  }
};

export const saveStoredScreenings = (screenings: Screening[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SCREENINGS, JSON.stringify(screenings));
    localStorage.setItem(STORAGE_KEYS.LAST_SYNC, Date.now().toString());
    window.dispatchEvent(new CustomEvent('fcb_store_updated', { detail: { type: 'screenings' } }));
  } catch (err) {
    console.error('Failed to save screenings:', err);
  }
};

export const loadStoredProducts = (): Product[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(SEED_PRODUCTS));
      return SEED_PRODUCTS;
    }
    const parsed: Product[] = JSON.parse(raw);
    // Keep scarf product images up-to-date with official Cloudinary gallery
    const updated = parsed.map(p => {
      if (p.id === 'prod-1') {
        const seedScarf = SEED_PRODUCTS.find(sp => sp.id === 'prod-1');
        return seedScarf ? { ...p, imageUrl: seedScarf.imageUrl, images: seedScarf.images } : p;
      }
      return p;
    });
    return updated;
  } catch {
    return SEED_PRODUCTS;
  }
};

export const saveStoredProducts = (products: Product[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    localStorage.setItem(STORAGE_KEYS.LAST_SYNC, Date.now().toString());
    window.dispatchEvent(new CustomEvent('fcb_store_updated', { detail: { type: 'products' } }));
  } catch (err) {
    console.error('Failed to save products:', err);
  }
};

export const loadStoredMembershipConfig = (): MembershipConfig => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MEMBERSHIP_CONFIG);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.MEMBERSHIP_CONFIG, JSON.stringify(DEFAULT_MEMBERSHIP_CONFIG));
      return DEFAULT_MEMBERSHIP_CONFIG;
    }
    return { ...DEFAULT_MEMBERSHIP_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_MEMBERSHIP_CONFIG;
  }
};

export const saveStoredMembershipConfig = (config: MembershipConfig) => {
  try {
    localStorage.setItem(STORAGE_KEYS.MEMBERSHIP_CONFIG, JSON.stringify(config));
    localStorage.setItem(STORAGE_KEYS.LAST_SYNC, Date.now().toString());
    window.dispatchEvent(new CustomEvent('fcb_store_updated', { detail: { type: 'membership_config' } }));
  } catch (err) {
    console.error('Failed to save membership config:', err);
  }
};

export const loadStoredScreeningMedia = (): ScreeningMediaConfig => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SCREENING_MEDIA);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SCREENING_MEDIA, JSON.stringify(DEFAULT_SCREENING_MEDIA));
      return DEFAULT_SCREENING_MEDIA;
    }
    return { ...DEFAULT_SCREENING_MEDIA, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SCREENING_MEDIA;
  }
};

export const saveStoredScreeningMedia = (config: ScreeningMediaConfig) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SCREENING_MEDIA, JSON.stringify(config));
    localStorage.setItem(STORAGE_KEYS.LAST_SYNC, Date.now().toString());
    window.dispatchEvent(new CustomEvent('fcb_store_updated', { detail: { type: 'screening_media' } }));
  } catch (err) {
    console.error('Failed to save screening media:', err);
  }
};
