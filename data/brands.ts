export interface PartnerBrand {
  id: string;
  name: string;
  logo: string;
}

const partnerFiles = [
  "Screenshot_2026-09-01_171521-removebg-preview.webp",
  "Screenshot_2026-09-01_171526-removebg-preview.webp",
  "Screenshot_2026-09-01_171531-removebg-preview.webp",
  "Screenshot_2026-09-01_171538-removebg-preview.webp",
  "Screenshot_2026-09-01_171544-removebg-preview.webp",
  "Screenshot_2026-09-01_171548-removebg-preview.webp",
  "Screenshot_2026-09-01_171554-removebg-preview.webp",
  "Screenshot_2026-09-01_171559-removebg-preview.webp",
  "Screenshot_2026-09-01_171603-removebg-preview.webp",
  "Screenshot_2026-09-01_171607-removebg-preview.webp",
  "Screenshot_2026-09-01_171610-removebg-preview.webp",
  "Screenshot_2026-09-01_171614-removebg-preview.webp",
  "Screenshot_2026-09-01_171619-removebg-preview.webp",
  "Screenshot_2026-09-01_171624-removebg-preview.webp",
  "Screenshot_2026-09-01_171629-removebg-preview.webp",
  "Screenshot_2026-09-01_171632-removebg-preview.webp",
  "Screenshot_2026-09-01_171635-removebg-preview.webp",
  "Screenshot_2026-09-01_171639-removebg-preview.webp",
  "Screenshot_2026-09-01_171642-removebg-preview.webp"
];

export const partnerBrands: PartnerBrand[] = partnerFiles.map((file, i) => ({
  id: `partner-${i + 1}`,
  name: `Partner Brand ${i + 1}`,
  logo: `/assets/partner-brands/${file}`
}));
