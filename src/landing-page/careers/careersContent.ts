export type Department =
  | "Engineering"
  | "Product"
  | "Customer Success"
  | "Sales & Partnerships"
  | "Government & Public Sector";

export interface OpenRole {
  id: string;
  title: string;
  department: Department;
  location: string;
  type: "Full-time" | "Contract";
}

export const DEPARTMENTS: Department[] = [
  "Engineering",
  "Product",
  "Customer Success",
  "Sales & Partnerships",
  "Government & Public Sector",
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: "sr-backend-platform-core",
    title: "Senior Backend Engineer, Platform Core",
    department: "Engineering",
    location: "Chennai · Hybrid",
    type: "Full-time",
  },
  {
    id: "frontend-config-studio",
    title: "Frontend Engineer, Configuration Studio",
    department: "Engineering",
    location: "Chennai · Hybrid",
    type: "Full-time",
  },
  {
    id: "devops-platform-reliability",
    title: "DevOps Engineer, Platform Reliability",
    department: "Engineering",
    location: "Remote · India",
    type: "Full-time",
  },
  {
    id: "qa-automation",
    title: "QA Engineer, Automation",
    department: "Engineering",
    location: "Chennai · Hybrid",
    type: "Full-time",
  },
  {
    id: "pm-workflow-automation",
    title: "Product Manager, Workflow Automation",
    department: "Product",
    location: "Chennai · Hybrid",
    type: "Full-time",
  },
  {
    id: "technical-writer-dev-guide",
    title: "Technical Writer, Developer Guide",
    department: "Product",
    location: "Remote · India",
    type: "Contract",
  },
  {
    id: "implementation-consultant-healthcare",
    title: "Implementation Consultant, Healthcare",
    department: "Customer Success",
    location: "Bengaluru · Hybrid",
    type: "Full-time",
  },
  {
    id: "customer-success-manager",
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Chennai · Hybrid",
    type: "Full-time",
  },
  {
    id: "enterprise-account-executive",
    title: "Enterprise Account Executive",
    department: "Sales & Partnerships",
    location: "Mumbai · Hybrid",
    type: "Full-time",
  },
  {
    id: "partner-programme-manager",
    title: "Partner Programme Manager",
    department: "Sales & Partnerships",
    location: "Remote · India",
    type: "Full-time",
  },
  {
    id: "solutions-architect-gov-defence",
    title: "Solutions Architect, Government & Defence",
    department: "Government & Public Sector",
    location: "New Delhi · Hybrid",
    type: "Full-time",
  },
];

export const CAREERS_FAQS = [
  {
    id: 1,
    question: "What does Agile Labs look for in candidates?",
    answer:
      "We hire for craft and curiosity over pedigree. The strongest candidates can point to something they built or fixed end-to-end, ask sharp questions about how Axpert's platform works, and are comfortable owning a problem with real customers on the other end — a hospital network or a government department, not a demo.",
  },
  {
    id: 2,
    question: "What's the interview process like?",
    answer:
      "Most roles run through an initial recruiter call, a hands-on technical or case exercise relevant to the role, a conversation with the hiring manager, and a final panel with the wider team. We aim to complete the full loop within two to three weeks and give feedback either way.",
  },
  {
    id: 3,
    question: "Do you offer remote or hybrid roles?",
    answer:
      "Yes. Most engineering and product roles are hybrid out of our Chennai office, with several fully remote across India. Roles that work closely with government and enterprise customers tend to be based near those customers — each listing states its location.",
  },
  {
    id: 4,
    question: "How do I verify a recruiter is legitimately from Agile Labs?",
    answer:
      "Genuine Agile Labs recruiters only reach out from an @agilelabs.com address and will never ask for payment, banking details, or sensitive personal documents before an offer. If you're unsure about an email or message claiming to be from us, contact us directly through this page before responding.",
  },
];

export const CULTURE_LINKS = [
  {
    title: "Inside Configuration Studio",
    description:
      "How the team designs a point-and-click workflow builder that still holds up at enterprise scale.",
    linkText: "Explore the Developer Guide",
  },
  {
    title: "Engineering for government scale",
    description:
      "What it takes to ship audit-ready, secure software for public-sector customers.",
    linkText: "See Government & Defence",
  },
  {
    title: "Built for hospital networks",
    description:
      "The access-control and data model decisions behind Axpert's healthcare deployments.",
    linkText: "See Healthcare",
  },
  {
    title: "Shipping for startups",
    description:
      "Why small teams choose Axpert to launch production-ready applications in days.",
    linkText: "See Startups",
  },
  {
    title: "One platform, every industry",
    description:
      "A look at how the same low-code building blocks power banks, pharma, and retail alike.",
    linkText: "See Enterprise",
  },
];
