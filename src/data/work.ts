export type Capture = {
  src: string;
  /** The same view in the product's dark theme, when it has both. */
  darkSrc?: string;
  width: number;
  height: number;
  alt: string;
};

export type Study = {
  slug: string;
  title: string;
  role: string;
  description: string;
  summary: string;
  /** Shown beside the summary on the homepage. */
  cover: Capture;
  /** 1200×630 JPEG for social cards, whose crawlers don't all read WebP. */
  socialImage: string;
  views: {
    label: string;
    capture: Capture;
    caption: string;
    link?: { label: string; url: string };
  }[];
  sections: {
    title: string;
    text: string;
    points?: { title: string; text: string }[];
    capture?: Capture;
  }[];
};

const coinscopeProfile = "https://app.cyberscope.io/audits/coinscope";

const supply: Capture = {
  src: "/images/cyberscan-supply-light.webp",
  darkSrc: "/images/cyberscan-supply-dark.webp",
  width: 2000,
  height: 1148,
  alt: "Cyberscan’s decentralization section for Coinscope: a chart of total tokens burned, 9.3% of total supply",
};

const findings: Capture = {
  src: "/images/cyberscan-ai-findings.webp",
  width: 1792,
  height: 1075,
  alt: "A Cyberscan AI risk assessment: a 70% security score, eight findings listed by severity, and the audit log beside them",
};

export const work: Study[] = [
  {
    slug: "cyberscan",
    title: "Cyberscan",
    role: "Co-author",
    description:
      "George Vlassis co-authored Cyberscan at Cyberscope. Explore his work on honeypot detection, token distribution and the CoinMarketCap integration.",
    summary:
      "I co-authored Cyberscope’s platform for exploring blockchain projects. I built its honeypot detector, token distribution data and website checks.",
    cover: supply,
    socialImage: "/images/cyberscan-og.jpg",
    views: [
      {
        label: "Security",
        capture: {
          src: "/images/cyberscan-security-light.webp",
          darkSrc: "/images/cyberscan-security-dark.webp",
          width: 2000,
          height: 1148,
          alt: "Coinscope’s Cyberscan profile: security score, similar contracts, and a total score of 80% across five categories",
        },
        caption:
          "Coinscope’s security assessment brings the audit and contract checks together.",
        link: {
          label: "Open the security section",
          url: `${coinscopeProfile}#security`,
        },
      },
      {
        label: "Supply",
        capture: supply,
        caption:
          "The decentralization section shows how much of the Coinscope supply has been burned.",
        link: {
          label: "Open the decentralization section",
          url: `${coinscopeProfile}#decentralisation`,
        },
      },
      {
        label: "Website",
        capture: {
          src: "/images/cyberscan-website-light.webp",
          darkSrc: "/images/cyberscan-website-dark.webp",
          width: 2000,
          height: 1148,
          alt: "Cyberscan’s website checks for coinscope.co, listing DNS and security results as passed or flagged",
        },
        caption:
          "The website checks cover DNS records, browser security and page performance.",
        link: {
          label: "Open the website checks",
          url: `${coinscopeProfile}#vitals`,
        },
      },
    ],
    sections: [
      {
        title: "One place to investigate a project",
        text: "A token holder looking at a project might want to know whether its contract has been audited, who holds the supply and how active its developers are. Answering those questions meant piecing together information from different sources. Cyberscope’s previous CTO and I built Cyberscan to bring those signals together around a security assessment.",
      },
      {
        title: "What I built",
        text: "I built the honeypot detector and the decentralization section, including holder data, burned supply distribution and tracking for token and liquidity pool (LP) lockers. I also implemented the website checks using DNS, WHOIS and Lighthouse, along with GitHub repository statistics and social metrics.",
      },
      {
        title: "The honeypot detector",
        text: "A honeypot is a token that people can buy but are prevented from selling. The detector I built for Cyberscan looks for this by simulating a trade in one of the token’s liquidity pools. It works in two modes.",
        points: [
          {
            title: "Best pool, the default",
            text: "Given only a token, the detector finds its best pool and tries a trade simulation there.",
          },
          {
            title: "Specific pool",
            text: "Given a pool as well, the detector runs the check against that pool instead.",
          },
        ],
      },
      {
        title: "The hardest questions",
        text: "Two parts stretched me the most: the honeypot detector, and tracking token and LP locks. Locks help readers understand how much of a project’s supply or liquidity is tied up.",
      },
      {
        title: "From CoinMarketCap to Cyberscan",
        text: "I worked on the technical side of the CoinMarketCap integration. On the Coinscope listing, the Cyberscope link under Audits takes readers directly to the project profile. From there they can inspect the audit alongside the project’s other signals. Cyberscan also supports live token scans by network and contract address.",
        capture: {
          src: "/images/coinmarketcap-links.webp",
          width: 1312,
          height: 1040,
          alt: "The links panel of Coinscope’s CoinMarketCap listing, with the Cyberscope icon in the Audits row",
        },
      },
    ],
  },
  {
    slug: "cyberscan-ai",
    title: "Cyberscan AI",
    role: "Team lead",
    description:
      "How George Vlassis led Cyberscope’s engineering team from initial architecture to delivery of Cyberscan AI, an AI-powered smart contract auditing tool.",
    summary:
      "I led the team behind Cyberscope’s AI-powered smart contract auditing tool, from the first architecture decisions through delivery.",
    cover: findings,
    socialImage: "/images/cyberscan-ai-og.jpg",
    views: [
      {
        label: "Start",
        capture: {
          src: "/images/cyberscan-ai-start.webp",
          width: 1792,
          height: 1075,
          alt: "Cyberscan AI’s start screen: a contract address in the prompt, with a choice of networks below",
        },
        caption:
          "An audit starts from a contract address or a connected project.",
      },
      {
        label: "Findings",
        capture: findings,
        caption:
          "The finished audit scores the contract and lists each finding by severity.",
      },
      {
        label: "Assistant",
        capture: {
          src: "/images/cyberscan-ai-assistant.webp",
          width: 1792,
          height: 1075,
          alt: "The Cyberscan AI assistant answering how to fix an unchecked external call, beside the finding it refers to",
        },
        caption:
          "The assistant answers follow-up questions about a finding and how to fix it.",
      },
    ],
    sections: [
      {
        title: "A new responsibility",
        text: "Cyberscan AI was one of the first projects I led after becoming CTO and VP of Product at Cyberscope. My role spanned the product direction and the engineering work needed to deliver it.",
      },
      {
        title: "From architecture to delivery",
        text: "I designed the initial architecture and started building the tool. As more engineers joined the effort, I coordinated their work through delivery.",
      },
      {
        title: "What developers can do",
        text: "A developer can analyze related contracts together, inspect the findings and ask follow-up questions about how to address them. The tool can also generate a report to share with the team. The overview is public. Running an audit requires signing in.",
      },
    ],
  },
];
