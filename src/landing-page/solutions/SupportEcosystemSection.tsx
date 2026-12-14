import type { ReactNode } from "react";
import { CalloutLink } from "../components/Buttons";
import {
  AreaChartIcon,
  BrowserWithCodeIcon,
  ChatBubblesIcon,
  GlobeWithBlockIcon,
  GlobeWithPersonIcon,
} from "../components/BlendIcons";
import { SectionFrame } from "../components/SectionFrame";

type DetailItem = {
  title: string;
  description: string;
  ctaLabel: string;
  icon: ReactNode;
};

const DETAILS: DetailItem[] = [
  {
    title: "Startup sales",
    description:
      "Get a custom proposal from our sales team, who will tailor a solution to your specific business model and challenges.",
    ctaLabel: "Contact sales",
    icon: <ChatBubblesIcon />,
  },
  {
    title: "Growth support",
    description:
      "Talk to a dedicated support team that knows your integration and gives you extra attention to solve issues faster.",
    ctaLabel: "Learn more",
    icon: <AreaChartIcon />,
  },
  {
    title: "Consulting partners",
    description:
      "Engage a certified Axpert partner to help with strategy, implementation, deployment, global expansion, or managed services for your Axpert solution.",
    ctaLabel: "Find a partner",
    icon: <GlobeWithPersonIcon />,
  },
  {
    title: "Technology partners",
    description:
      "Work with software, platform, or cloud providers that offer integrated solutions and connect with Axpert for easy deployment.",
    ctaLabel: "Find a partner",
    icon: <BrowserWithCodeIcon />,
  },
  {
    title: "Professional services",
    description:
      "Get started and grow quickly, with the help of our expert implementation and advisory teams.",
    ctaLabel: "Learn more",
    icon: <GlobeWithBlockIcon />,
  },
];

export function SupportEcosystemSection({ id }: { id?: string }) {
  return (
    <SectionFrame id={id} className="bg-[#F6F9FC]">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold text-[#0A0E27] sm:text-4xl">
          Need help?
        </h2>
        <p className="mt-4 text-base leading-6 text-[#0A0E27]/70 sm:text-lg">
          Our ecosystem of experts can help you find the right solution,
          integrate faster, and stay agile.
        </p>
      </div>

      <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-3">
        {DETAILS.map((detail) => (
          <div key={detail.title}>
            {detail.icon}
            <h3 className="mt-4 text-lg font-semibold text-[#0A0E27]">
              {detail.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#0A0E27]/70">
              {detail.description}
            </p>
            <div className="mt-3">
              <CalloutLink href="#" hint={`${detail.title} ${detail.description}`}>{detail.ctaLabel}</CalloutLink>
            </div>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
