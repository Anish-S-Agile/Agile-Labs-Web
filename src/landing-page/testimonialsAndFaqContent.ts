export const testimonials = [
  {
    name: "Sakthi Prabhu S.S",
    role: "Managing Director, Amazing Export Corporation",
    avatarSrc: "/assets/testimonials/avatars/sakthi-prabhu-logo.png",
    socialUrl: "#",
    quote:
      "We replace inhouse ERP development with Axpert and enjoying the customization which is inevitable in our industry.",
  },
  {
    name: "Uniworld Logistics",
    role: "Verified Customer",
    avatarSrc: "/assets/testimonials/avatars/uniworld-logistics-logo.png",
    socialUrl: "#",
    quote:
      "The speed of development and change management in Axpert is tremendous. With Axpert we take less than a few hours to complete a task that used to take many days.",
  },
  {
    name: "Prodimpex S.A",
    role: "Verified Customer",
    avatarSrc: "/assets/testimonials/avatars/prodimpex-logo.png",
    socialUrl: "#",
    quote:
      "Axpert has excellent user interface with good features and excellent technical support. We would like to recommend Axpert to other enterprises also.",
  },
  {
    name: "Prince Farma",
    role: "Pharmaceutical Distributor",
    avatarSrc: "/assets/testimonials/avatars/prince-farma-logo.png",
    socialUrl: "#",
    quote:
      "If you are looking for an ERP solution for the Pharmaceutical industry, you should definitely try Agile Labs' solution — technical updates are also available.",
  },
  {
    name: "Prassanna",
    role: "IT Head, Beltexco",
    avatarSrc: "/assets/testimonials/avatars/beltexco-logo.png",
    socialUrl: "#",
    quote:
      "I feel empowered with Axpert. I do not have to depend on anyone to manage or change my ERP.",
  },
  {
    name: "Johnson",
    role: "Marketing Head, ABS Group",
    avatarSrc: "/assets/testimonials/avatars/abs-group-logo.png",
    socialUrl: "#",
    quote:
      "We have been running software apps on Axpert for last 3+ years. We found it to suit our needs and also grow along with us.",
  },
  {
    name: "Kauvery Hospital",
    role: "Multi-city Hospital Network",
    avatarSrc: "/assets/logos/kavery.jpg",
    socialUrl: "#",
    quote:
      "Axpert let us unify patient records across 40+ hospitals without ripping out what already worked. Role-based access meant every department got exactly the view it needed, nothing more.",
  },
  {
    name: "Quess Corp",
    role: "Workforce Solutions",
    avatarSrc: "/assets/logos/quess.jpg",
    socialUrl: "#",
    quote:
      "Consolidating workforce operations for 10,000+ employees onto one platform used to sound impossible. Axpert made it a configuration exercise, not a multi-year rebuild.",
  },
  {
    name: "Allsec Technologies",
    role: "Verified Customer",
    avatarSrc: "/assets/logos/allsec.jpg",
    socialUrl: "#",
    quote:
      "What stood out was how quickly our own team picked up Axpert's builder. We stopped waiting on external developers for every small workflow change.",
  },
  {
    name: "BMRCL",
    role: "Bengaluru Metro Rail Corporation",
    avatarSrc: "/assets/logos/metro-bangalore.jpg",
    socialUrl: "#",
    quote:
      "Running public infrastructure means audit trails aren't optional. Axpert's built-in access control and logging gave us that without any custom development.",
  },
];

export const FAQ_CATEGORIES = [
  "Platform",
  "Building & development",
  "Integrations & APIs",
  "Security & deployment",
  "Pricing & support",
] as const;

export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export const faqs: {
  id: number;
  category: FaqCategory;
  question: string;
  answer: string;
  href?: string;
}[] = [
  {
    id: 1,
    category: "Platform",
    question: "What industries does Axpert serve?",
    answer:
      "Axpert powers applications across Government & Defence, Healthcare, Banking & Finance, Manufacturing, Logistics, and e-Courts — deployed in over 30 countries.",
  },
  {
    id: 2,
    category: "Building & development",
    question: "Do I need to know how to code to build on Axpert?",
    answer:
      "No. Axpert offers a range of ways to build, from a no-code visual app builder and drag-and-drop workflow designer, to low-code custom data sources and plugins, up to full REST APIs for teams that want complete control.",
  },
  {
    id: 3,
    category: "Integrations & APIs",
    question: "Can Axpert integrate with the systems we already use?",
    answer:
      "Yes. Axpert connects to your existing ERP, HRMS, and finance tools out of the box, and offers a fully documented REST API and webhook events so your team can build custom integrations wherever you need them.",
  },
  {
    id: 4,
    category: "Security & deployment",
    question: "What deployment and security options does Axpert support?",
    answer:
      "Axpert can run in the cloud, on-premise, or in a private cloud, with role-based access control, full audit trails, and single sign-on — the same platform with no compromise on your security posture.",
  },
  {
    id: 5,
    category: "Building & development",
    question: "How long does it take to get started?",
    answer:
      "Most teams go live in days, not months. Axpert Quickstart scaffolds a production-ready application from a starter template so you can start customising immediately instead of building from scratch.",
  },
  {
    id: 6,
    category: "Pricing & support",
    question: "What kind of support does Axpert offer?",
    answer:
      "Beyond our sales and support teams, Axpert has a growing ecosystem of certified consulting, technology, and professional services partners who can help with strategy, implementation, and ongoing managed services.",
  },
  {
    id: 7,
    category: "Platform",
    question: "Can Axpert scale as our business grows?",
    answer:
      "Yes. Add new teams, departments, and offices without rebuilding your workflows — role-based routing and full audit history come standard, so the same platform scales from your first workflow to thousands of users.",
  },
  {
    id: 8,
    category: "Platform",
    question:
      "What's the difference between the no-code builder and writing custom plugins?",
    answer:
      "The no-code visual builder covers most business applications — forms, workflows, dashboards — without writing a line of code. When you need bespoke logic, Custom Plugins and API Plugins let your developers extend Axpert with real code, side by side with the no-code layer, so you never hit a ceiling.",
  },
  {
    id: 9,
    category: "Building & development",
    question:
      "Can I move an application I've already built in Axpert between environments?",
    answer:
      "Yes. Axpert's Publish workflow packages a Tstruct, workflow, or full application definition and lets you promote it from development to staging to production with a versioned audit trail, so nothing changes in production without a deliberate release.",
  },
  {
    id: 10,
    category: "Integrations & APIs",
    question: "Does Axpert support real-time data sync with external systems?",
    answer:
      "Yes. Beyond scheduled data pipelines, Axpert supports webhook-driven and polling-based real-time sync, so changes in an external ERP, HRMS, or finance system can reflect in Axpert — and vice versa — within seconds.",
  },
  {
    id: 11,
    category: "Integrations & APIs",
    question: "Can I connect Axpert to a data source that isn't natively supported?",
    answer:
      "Axpert Data Sources supports custom connector definitions — if a system exposes a REST, SOAP, or database connection, our professional services team (or your own developers, via the documented plugin API) can wire it up as a first-class data source.",
  },
  {
    id: 12,
    category: "Security & deployment",
    question:
      "Where is my data stored, and can I keep it in a specific region or on-premise?",
    answer:
      "Axpert can be deployed in the cloud (including AgileCloud, our managed offering), in your own private cloud, or fully on-premise — so data residency and region requirements are met by where you choose to run it, not by anything hardcoded in the platform.",
  },
  {
    id: 13,
    category: "Security & deployment",
    question: "Does Axpert support single sign-on (SSO)?",
    answer:
      "Yes. Axpert integrates with SAML- and OAuth-based identity providers for single sign-on, alongside its built-in role- and responsibility-based access control down to the field level.",
  },
  {
    id: 14,
    category: "Pricing & support",
    question: "Is pricing based on the number of users, or something else?",
    answer:
      "Pricing is typically structured per named user with tiers for support level and deployment type (cloud vs on-premise). Contact our sales team for a quote tailored to your team size and modules.",
  },
  {
    id: 15,
    category: "Pricing & support",
    question: "What happens if I need help outside business hours?",
    answer:
      "Managed support plans include extended and 24/7 coverage options for production-critical deployments — governments, hospitals, and banks running mission-critical apps on Axpert don't wait until Monday for a fix.",
  },
];
