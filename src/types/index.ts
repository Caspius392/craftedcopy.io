export interface Service {
  slug: string;
  name: string;
  price: string;
  priceNum: number;
  delivery: string;
  headline: string;
  subheadline: string;
  icon: string; // Lucide icon name
  whatYouGet: string[];
  whatWeNeed: string[];
  faq: FaqItem[];
  ctaText: string;
  stripeLink?: string; // Stripe Payment Link URL
  seo: SeoMeta;
  tiers?: Tier[];
  disclaimer?: string;
}

export interface Tier {
  name: string;
  price: string;
  description: string;
  stripeLink?: string; // Stripe Payment Link URL
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  category: string;
  items: FaqItem[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  service: string;
  photo?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavDropdownItem {
  label: string;
  href: string;
  price: string;
}

export interface SeoMeta {
  title: string;
  description: string;
}
