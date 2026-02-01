export type HeaderLink = {
  label: string;
  href: string;
};

type ShopLink = {
  href: string;
  src: string;
};

export const leftLinks: HeaderLink[] = [
  { label: "Science", href: "#Science" },
  { label: "The Beckham Stack", href: "#The Beckham Stack" },
  { label: "Welcome from David", href: "#Welcome from David" },
];

export const rightLinks: HeaderLink[] = [
  { label: "Reviews", href: "#Reviews" },
  { label: "Ingredients", href: "#Ingredients" },
];

export const discoverLink: HeaderLink[] = [
  { label: "About Us", href: "#About Us" },
  { label: "Our Impact", href: "#Our Impact" },
  { label: "Quality and Standards", href: "#Quality and Standards" },
  { label: "The Healthspan Blog", href: "#The Healthspan Blog" },
];

export const shopLinks: ShopLink[] = [
  {
    href: "#",
    src: "//im8health.com/cdn/shop/files/DUE-thumb.png?v=1762223928",
  },
  {
    href: "#",
    src: "//im8health.com/cdn/shop/files/DUL-thumb.png?v=1762223929",
  },
  {
    href: "#",
    src: "//im8health.com/cdn/shop/files/navbar_bstack_50dfae75-582e-400b-bce4-77aa74faa198.png?v=1762223932",
  },
  {
    href: "#",
    src: "//im8health.com/cdn/shop/files/nav_wallofhealth.png?v=1736149918",
  },
  {
    href: "#",
    src: "//im8health.com/cdn/shop/files/nav-d-merch-04.png?v=1732028322",
  },
  {
    href: "#",
    src: "//im8health.com/cdn/shop/files/nav-d-all-05_fab95fb1-4357-4180-8f66-e5a20b4d8b4f.png?v=1762223931",
  },
];

export const mobileLinks: HeaderLink[] = [
  { label: "Welcome from David", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Science", href: "#" },
  { label: "Ingredients", href: "#" },
  { label: "Quality and Standards", href: "#" },
  { label: "IM8 Inner Circle", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "The Healthspan Blog", href: "#" },
];
