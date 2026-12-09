export interface StatItem {
  label: string;
  value: string;
  description: string;
  universe: number;
  coverage: number;
  coveragePercent: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface OfficeLocation {
  id: string;
  name: string;
  country: string;
  isHeadquarters?: boolean;
  address: string[];
  mapUrl?: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  established: string;
  description: string;
  mission: string;
  vision: string;
  values: CoreValue[];
  stats: StatItem[];
  offices: OfficeLocation[];
  contact: {
    address: string[];
    kuwaitAddress: string[];
    dubaiAddress: string[];
    phones: string[];
    emails: string[];
    infoEmail: string;
    careersEmail: string;
    website: string;
  };
}

export const companyData: CompanyInfo = {
  name: "Imaxtel Intl General Trading Co. W.L.L",
  tagline: "Connecting Global Products with Kuwait & Regional Markets",
  established: "2010",
  description: "Imaxtel Intl General Trading Co. W.L.L is a premier Kuwait-based FMCG business group specializing in the import, global sourcing, and regional distribution of high-quality Fast-Moving Consumer Goods. Headquartered in Salmiya, Kuwait, and operating active commercial operations in Dubai, UAE, we connect leading international suppliers with Kuwait and GCC markets through structured wholesale, retail, and logistics networks.",
  mission: "To source premium products from trusted global suppliers and distribute them efficiently through a robust supply network across Kuwait and the wider GCC, backed by our operating hubs in Kuwait and Dubai, while maintaining the highest standards of quality, reliability, and client satisfaction.",
  vision: "To become Kuwait's premier general trading and distribution powerhouse in the FMCG sector, recognized across the GCC for delivering top-tier consumer products, dependable supply chain services, and innovative distribution solutions.",
  values: [
    {
      title: "Integrity",
      description: "Conducting business with absolute transparency, honesty, and maintaining ethical standards across all partnerships and client operations."
    },
    {
      title: "Quality",
      description: "Ensuring that every product sourced and distributed meets stringent international standards and exceeds customer expectations."
    },
    {
      title: "Innovation",
      description: "Embracing modern supply chain technologies, automated inventory systems, and innovative distribution methodologies."
    },
    {
      title: "Sustainability",
      description: "Promoting responsible product choices, eco-friendly supply chain operations, and reducing environmental impact where possible."
    }
  ],
  stats: [
    {
      label: "Grocery (DTS)",
      value: "3,000+",
      description: "Neighbourhood grocery stores and retail outlets supplied with essential goods across Kuwait.",
      universe: 3000,
      coverage: 1750,
      coveragePercent: "58%"
    },
    {
      label: "Hypermarkets (OT)",
      value: "50",
      description: "Large-scale modern trade hypermarkets with structured shelf listings in Kuwait & GCC.",
      universe: 50,
      coverage: 24,
      coveragePercent: "48%"
    },
    {
      label: "HORECA",
      value: "4,000+",
      description: "Hotels, restaurants, and catering businesses serviced with reliable supply chain systems.",
      universe: 4000,
      coverage: 2158,
      coveragePercent: "54%"
    },
    {
      label: "Supermarkets (FS)",
      value: "150",
      description: "Cooperative societies and local retail supermarkets with high consumer traffic across Kuwait.",
      universe: 150,
      coverage: 83,
      coveragePercent: "55%"
    },
    {
      label: "Wholesale (WS)",
      value: "20",
      description: "Major wholesale hubs and trade distributors handling bulk quantities in Shuwaikh and beyond.",
      universe: 20,
      coverage: 20,
      coveragePercent: "100%"
    }
  ],
  offices: [
    {
      id: "kuwait-hq",
      name: "Kuwait Corporate Headquarters",
      country: "Kuwait",
      isHeadquarters: true,
      address: [
        "Office No. 6, 2nd Floor, Al Zibin Complex",
        "Salem Al Mubarak Street, Block 9",
        "Salmiya, Kuwait"
      ],
      mapUrl: "https://maps.google.com/?q=Al+Zibin+Complex+Salem+Al+Mubarak+Street+Salmiya+Kuwait"
    },
    {
      id: "dubai-office",
      name: "Dubai (UAE) Corporate Operations",
      country: "United Arab Emirates",
      isHeadquarters: false,
      address: [
        "Muteena Street, Burj Nahar Mall",
        "M2 Floor, Office No. A30",
        "Deira, Dubai, United Arab Emirates"
      ],
      mapUrl: "https://maps.google.com/?q=Burj+Nahar+Mall+Muteena+Street+Dubai+UAE"
    }
  ],
  contact: {
    address: [
      "Office No. 6, 2nd Floor, Al Zibin Complex",
      "Salem Al Mubarak Street, Block 9",
      "Salmiya, Kuwait"
    ],
    kuwaitAddress: [
      "Office No. 6, 2nd Floor, Al Zibin Complex",
      "Salem Al Mubarak Street, Block 9",
      "Salmiya, Kuwait"
    ],
    dubaiAddress: [
      "Muteena Street, Burj Nahar Mall",
      "M2 Floor, Office No. A30",
      "Deira, Dubai, United Arab Emirates"
    ],
    phones: [
      "+965 99738186",
      "+965 60316465",
      "+971 043 381870",
      "+971 588 179166"
    ],
    emails: [
      "procurement@imaxtelintl.com",
      "operations@imaxtelintl.com"
    ],
    infoEmail: "procurement@imaxtelintl.com",
    careersEmail: "operations@imaxtelintl.com",
    website: "https://imaxtelintl.com"
  }
};
