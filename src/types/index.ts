export type ProductCategory = 'All' | 'Moong' | 'Urad' | 'Speciality';

export interface ProductItem {
  id: string;
  tag: Exclude<ProductCategory, 'All'>;
  name: string;
  description: string;
  image: string;
  packWeight?: string;
}

export interface JustOneMoreItem {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  logo: string;
  url: string;
}

export interface VideoReelItem {
  id: string;
  label: string;
  title: string;
  caption: string;
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}
