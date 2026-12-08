import moongGarlicImg from '@assets/4 5.png';
import moongSpecialImg from '@assets/5 5.png';
import dhabaImg from '@assets/dhaba chatpata 3.png';
import katraniImg from '@assets/7 5.png';
import chanaChatpataImg from '@assets/chanachatpata 3.png';
import uradGarlicImg from '@assets/9 3.png';
import uradSpecialImg from '@assets/10 3.png';
import moongImg from '@assets/11 3.png';

import keralaChipsImg from '@/assets/extracted/just1more-kerala.png';
import masalaChipsImg from '@/assets/extracted/just1more-masala.png';
import saltedChipsImg from '@/assets/extracted/just1more-salted.png';

import blinkitLogo from '@/assets/extracted/logo-blinkit.png';
import amazonLogo from '@/assets/extracted/logo-amazon.png';
import flipkartLogo from '@/assets/extracted/logo-flipkart.png';
import zeptoLogo from '@/assets/extracted/logo-zepto.png';

import {
  BenefitItem,
  JustOneMoreItem,
  MarketplaceItem,
  ProductCategory,
  ProductItem,
  VideoReelItem,
} from '@/types';

export const MARQUEE_ITEMS: string[] = [
  'Moong',
  'Urad',
  'Garlic',
  'Punjabi',
  'Chatpata',
  'Speciality',
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Moong',
  'Urad',
  'Speciality',
];

export const COLLECTION_PRODUCTS: ProductItem[] = [
  {
    id: 'moong-garlic',
    tag: 'Moong',
    name: 'Moong Garlic (Punjabi)',
    description: 'A bold garlic-forward papad with a classic Punjabi character.',
    image: moongGarlicImg,
    packWeight: '200g',
  },
  {
    id: 'moong-special',
    tag: 'Moong',
    name: 'Moong Special (Punjabi)',
    description: 'A balanced, everyday papad made for traditional Indian meals.',
    image: moongSpecialImg,
    packWeight: '200g',
  },
  {
    id: 'dhabha',
    tag: 'Speciality',
    name: 'Dhabha',
    description: 'Rustic, full-bodied flavour inspired by the roadside dhaba.',
    image: dhabaImg,
    packWeight: '200g',
  },
  {
    id: 'katrani',
    tag: 'Speciality',
    name: 'Katrani',
    description: 'Crisp, savoury strips made for snacking and sharing.',
    image: katraniImg,
    packWeight: '200g',
  },
  {
    id: 'chana-chatpata',
    tag: 'Speciality',
    name: 'Chana Chatpata',
    description: 'A lively chana papad with a deliciously chatpata finish.',
    image: chanaChatpataImg,
    packWeight: '200g',
  },
  {
    id: 'urad-garlic',
    tag: 'Urad',
    name: 'Urad Garlic Papad',
    description: 'Traditional urad papad lifted with the warmth of garlic.',
    image: uradGarlicImg,
    packWeight: '200g',
  },
  {
    id: 'urad-special',
    tag: 'Urad',
    name: 'Urad Special Papad',
    description: 'A versatile family favourite with a satisfying crisp bite.',
    image: uradSpecialImg,
    packWeight: '200g',
  },
  {
    id: 'moong',
    tag: 'Moong',
    name: 'Moong',
    description: 'Simple, familiar and made to complement every meal.',
    image: moongImg,
    packWeight: '200g',
  },
];

export const JUST_ONE_MORE_PRODUCTS: JustOneMoreItem[] = [
  {
    id: 'kerala-banana-chips',
    name: 'Kerala Banana Chips Upvaas Special',
    description: 'Simple banana chips for your Upvaas days.',
    image: keralaChipsImg,
  },
  {
    id: 'masala-banana-chips',
    name: 'Masala Banana Chips',
    description: 'A bold mix of spices sprinkled on the banana chips.',
    image: masalaChipsImg,
  },
  {
    id: 'salted-banana-chips',
    name: 'Salted Banana Chips',
    description: 'Classic salted banana chips for everyday snacking.',
    image: saltedChipsImg,
  },
];

export const MARKETPLACES: MarketplaceItem[] = [
  {
    id: 'blinkit',
    name: 'Blinkit',
    logo: blinkitLogo,
    url: 'https://blinkit.com',
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logo: amazonLogo,
    url: 'https://www.amazon.in',
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    logo: flipkartLogo,
    url: 'https://www.flipkart.com',
  },
  {
    id: 'zepto',
    name: 'Zepto',
    logo: zeptoLogo,
    url: 'https://www.zeptonow.com',
  },
];

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'reel-1',
    label: 'DESCRIPTION',
    title: 'Crispy Roasted Moong Papad',
    caption: 'Roast over an open flame in seconds for a light, crunchy side to every thali.',
  },
  {
    id: 'reel-2',
    label: 'DESCRIPTION',
    title: 'Evening Masala Chai & Katrani',
    caption: 'Crisp savoury Katrani strips crafted for teatime conversations.',
  },
  {
    id: 'reel-3',
    label: 'DESCRIPTION',
    title: 'Dhabha Chatpata Crunch',
    caption: 'Bold roadside dhaba spices paired with an unmistakable crisp bite.',
  },
  {
    id: 'reel-4',
    label: 'DESCRIPTION',
    title: 'Just1More Banana Chips',
    caption: 'Golden, thinly sliced banana chips made for everyday snacking.',
  },
  {
    id: 'reel-5',
    label: 'DESCRIPTION',
    title: 'Festive Family Platters',
    caption: 'Serving generations of Indian households with familiar, honest flavours.',
  },
  {
    id: 'reel-6',
    label: 'DESCRIPTION',
    title: 'Urad Garlic Classic',
    caption: 'Traditional urad papad infused with aromatic roasted garlic.',
  },
];

export const WHY_SABOO_BENEFITS: BenefitItem[] = [
  {
    number: '01',
    title: 'Authentic taste',
    description: 'Recipes made to feel reassuringly familiar.',
  },
  {
    number: '02',
    title: 'Vegetarian',
    description: 'A versatile range for the whole family.',
  },
  {
    number: '03',
    title: 'Crisp texture',
    description: 'Created for a satisfying crunch, every time.',
  },
  {
    number: '04',
    title: 'Made in India',
    description: 'Proudly rooted in Indian food traditions.',
  },
];

export const ENQUIRY_TYPES: string[] = [
  'Retail & Distribution',
  'Dealership Enquiry',
  'Bulk / HoReCa Orders',
  'Export Enquiry',
  'Product Information',
];
