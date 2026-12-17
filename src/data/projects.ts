export type Project = {
  /** Stable fragment identifier for links and structured data. */
  id: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** Address shown beside the title, without the protocol. */
  address: string;
  specs: { label: string; value: string }[];
  decisions?: string[];
  technologies: string[];
  /** Where to try the product, labeled with what opens. */
  live?: { label: string; url: string };
  githubUrl?: string;
};

export const projects = [
  {
    id: "udegen",
    title: "uDegen",
    summary:
      "An AI-powered crypto analysis platform: ask uAI about any token, run honeypot and holder checks, and scan trending, new, and top-moving tokens across chains.",
    image: "/images/udegen.png",
    imageAlt:
      "uDegen home page: the uAI chat prompt above the Alpha Scanner token search",
    address: "udegen.io",
    specs: [
      { label: "Interface", value: "Web app in Next.js and React" },
      { label: "Content", value: "Payload CMS" },
      {
        label: "Networks",
        value: "Ethereum, BNB Smart Chain, Solana, TON, Robinhood Chain",
      },
      { label: "Hosting", value: "Vercel" },
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Payload CMS",
      "Tailwind CSS",
      "shadcn/ui",
      "viem",
      "Upstash Redis",
      "Upstash QStash",
    ],
    live: { label: "Visit site", url: "https://udegen.io" },
  },
  {
    id: "volume-boost",
    title: "Volume Boost",
    summary:
      "A DeFi automation tool that raises a token's trading volume, liquidity, and visibility through automated trading.",
    image: "/images/volboost.png",
    imageAlt: "Volume Boost logo: a robot mascot beside the product name",
    address: "t.me/volboost_bot",
    specs: [
      { label: "Interface", value: "Telegram bot" },
      { label: "Contracts", value: "Solidity, deployed on multiple networks" },
      { label: "Chain access", value: "Viem" },
      { label: "Runtime", value: "Node.js and TypeScript, with Telegraf" },
    ],
    technologies: ["Node.js", "TypeScript", "Viem", "Telegraf", "Solidity"],
    live: { label: "Open in Telegram", url: "https://t.me/volboost_bot" },
  },
  {
    id: "utopia",
    title: "Utopia",
    summary:
      "A Web3 DeFi platform with a cryptocurrency mining game and a decentralized exchange.",
    image: "/images/utopia.png",
    imageAlt: "Utopia home page: the game's title over an illustrated city",
    address: "utopiabnb.com",
    specs: [
      { label: "Network", value: "BNB Smart Chain" },
      { label: "Interface", value: "Web app in Next.js and React" },
      { label: "Wallet and chain", value: "Wagmi and Viem" },
      { label: "Contracts", value: "Solidity" },
    ],
    technologies: [
      "React",
      "Next.js",
      "Solidity",
      "Viem",
      "Wagmi",
      "TypeScript",
      "shadcn/ui",
    ],
    live: { label: "Visit site", url: "https://utopiabnb.com" },
  },
] as const satisfies Project[];
