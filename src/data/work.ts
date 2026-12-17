export const work = [
  {
    slug: "cyberscan",
    title: "Cyberscan",
    role: "Co-author",
    description:
      "George Vlassis co-authored Cyberscan at Cyberscope. Explore his work on token distribution, honeypot detection and the CoinMarketCap integration.",
    summary:
      "I co-authored Cyberscope’s platform for exploring blockchain projects, from contract security to token distribution.",
    image: "/images/coinscope.png",
    sections: [
      [
        "One place to investigate a project",
        "A token holder looking at a project might want to know whether its contract has been audited, who holds the supply and how active its developers are. Answering those questions meant piecing together information from different sources. Cyberscope’s previous CTO and I built Cyberscan to bring those signals together around a security assessment.",
      ],
      [
        "What I built",
        "I built the decentralization section, including holder data, burned supply distribution and tracking for token and liquidity pool (LP) lockers. I also implemented the website checks using DNS, WHOIS and Lighthouse, along with GitHub repository statistics and social metrics.",
      ],
      [
        "The hardest questions",
        "Two parts stretched me the most. One was building the honeypot detector, which checks whether a buyer could be prevented from selling a token. The other was tracking token and LP locks, which help readers understand how much of a project’s supply or liquidity is tied up.",
      ],
      [
        "From CoinMarketCap to Cyberscan",
        "I worked on the technical side of the CoinMarketCap integration. On the Coinscope listing, the Cyberscope link under Audits takes readers directly to the project profile. From there they can inspect the audit alongside the project’s other signals. Cyberscan also supports live token scans by network and contract address.",
      ],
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
    image: "/images/cyberscan-ai.png",
    sections: [
      [
        "A new responsibility",
        "Cyberscan AI was one of the first projects I led after becoming CTO and VP of Product at Cyberscope. My role spanned the product direction and the engineering work needed to deliver it.",
      ],
      [
        "From architecture to delivery",
        "I designed the initial architecture and started building the tool. As more engineers joined the effort, I coordinated their work through delivery.",
      ],
      [
        "What developers can do",
        "A developer can analyze related contracts together, inspect the findings and ask follow-up questions about how to address them. The tool can also generate a report to share with the team. The overview is public. Running an audit requires signing in.",
      ],
    ],
  },
] as const;
export type Study = (typeof work)[number];
