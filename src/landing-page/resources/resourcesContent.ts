export interface CustomerStoryStat {
  label: string;
  value: string;
  boldFirst?: boolean;
}

export interface CustomerStory {
  id: string;
  initial: string;
  color: string;
  logo: string;
  image: string;
  title: string;
  stats: CustomerStoryStat[];
  href: string;
}

// Migrated verbatim from the now-deleted BusinessSizesSection.tsx (EnterpriseSection).
export const CUSTOMER_STORIES: CustomerStory[] = [
  {
    id: "kauvery",
    initial: "K",
    color: "#1A6FC4",
    logo: "/assets/logos/kavery.jpg",
    image: "/assets/case-studies/kauvery.webp",
    title: "Kauvery Hospital unifies patient records with Axpert.",
    stats: [
      { label: "hospitals on the network", value: "40+" },
      { label: "patient records digitised", value: "2M+" },
      {
        label: "Products used",
        value: "Hospital Management, e-Governance, Custom Data Sources",
        boldFirst: true,
      },
    ],
    href: "#",
  },
  {
    id: "quess",
    initial: "Q",
    color: "#F47920",
    logo: "/assets/logos/quess.jpg",
    image: "/assets/case-studies/quess.webp",
    title: "Quess Corp consolidates workforce operations onto Axpert.",
    stats: [
      { label: "branch locations", value: "50+" },
      { label: "employees managed", value: "10,000+" },
      {
        label: "Products used",
        value: "Workforce Solutions, Access Control, Custom Data Sources",
        boldFirst: true,
      },
    ],
    href: "#",
  },
  {
    id: "ksbcl",
    initial: "K",
    color: "#1A7A4A",
    logo: "/assets/logos/ksbcl.png",
    image: "/assets/case-studies/ksbcl.jpg",
    title: "KSBCL modernises government distribution with Axpert.",
    stats: [
      { label: "retail outlets", value: "1,000+" },
      { label: "real-time inventory tracking", value: "Yes" },
      {
        label: "Products used",
        value: "e-Governance, Inventory, Reporting",
        boldFirst: true,
      },
    ],
    href: "#",
  },
  {
    id: "prince-pharma",
    initial: "P",
    color: "#7C5CE0",
    logo: "/assets/logos/prince.jpg",
    image: "/assets/case-studies/prince-pharma.png",
    title: "Prince Pharma streamlines pharmaceutical distribution with Axpert.",
    stats: [
      { label: "distribution network", value: "Pan-India" },
      { label: "orders processed monthly", value: "50,000+" },
      {
        label: "Products used",
        value: "ERP, Custom Data Sources, Workflow Automation",
        boldFirst: true,
      },
    ],
    href: "#",
  },
];

export interface CaseStudyCard {
  name: string;
  tagline: string;
  image: string;
  logo: boolean;
}

// Migrated verbatim from the now-deleted BusinessSizesSection.tsx (StartupsSection).
export const CASE_STUDIES: CaseStudyCard[] = [
  {
    name: "iTech",
    tagline: "iTech scales its delivery pipeline with Axpert.",
    image: "/assets/case-studies/itech.png",
    logo: true,
  },
  {
    name: "Infoway",
    tagline: "Infoway cuts build time in half with Axpert.",
    image: "/assets/case-studies/infoway.png",
    logo: true,
  },
  {
    name: "BSS",
    tagline: "BSS launches client portals faster with Axpert.",
    image: "/assets/case-studies/bss.jpg",
    logo: true,
  },
  {
    name: "Beltexco",
    tagline: "Beltexco takes control of its ERP with Axpert.",
    image: "/assets/case-studies/beltexco.png",
    logo: true,
  },
];
