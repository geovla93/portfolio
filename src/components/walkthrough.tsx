"use client";
import Image from "next/image";
import { useState } from "react";

const profile = "https://app.cyberscope.io/audits/coinscope";
const contract = "0xd41c4805a9a3128f9f7a7074da25965371ba50d5";
const views = [
  [
    "Security",
    "coinscope",
    "Coinscope’s security assessment brings the audit and contract checks together.",
    profile + "#security",
  ],
  [
    "Supply",
    "holders",
    "The decentralization section shows how much of the Coinscope supply has been burned.",
    profile + "#decentralisation",
  ],
  [
    "Token scan",
    "scan",
    "A live scan takes a network and contract address. These example inputs come from Coinscope’s public profile.",
    profile,
  ],
  [
    "CoinMarketCap",
    "listing",
    "The Cyberscope icon under Audits links the Coinscope listing to its Cyberscan profile.",
    "https://coinmarketcap.com/currencies/coinscope/",
  ],
];

export function Walkthrough() {
  const [index, select] = useState(0);
  const [label, image, caption, url] = views[index];
  return (
    <figure>
      <div
        role="group"
        aria-label="Coinscope walkthrough"
        className="mb-3 grid grid-cols-2 text-sm sm:flex sm:gap-x-5"
      >
        {views.map(([name], i) => (
          <button
            type="button"
            className="hover:text-primary aria-pressed:border-primary aria-pressed:text-primary cursor-pointer border-b-2 border-transparent py-3"
            key={name}
            onClick={() => select(i)}
            aria-pressed={i === index}
          >
            {name}
          </button>
        ))}
      </div>
      {image === "scan" ? (
        <div className="preview bg-muted grid aspect-[8/5] content-center gap-3 rounded-xl p-5 sm:p-9">
          <p className="text-xl font-medium tracking-tight">Coinscope</p>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Network</dt>
              <dd>BNB Smart Chain</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Token contract</dt>
              <dd className="font-mono break-all select-all">{contract}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <a
          href={url}
          className="bg-muted grid aspect-[8/5] grid-rows-[minmax(0,1fr)] place-items-center overflow-hidden rounded-xl"
          aria-label={`Open Coinscope on ${image === "listing" ? "CoinMarketCap" : "Cyberscan"}`}
        >
          <Image
            key={image}
            className="preview h-full max-h-full w-full object-contain"
            src={`/images/${image}.png`}
            width={image === "listing" ? 298 : 1440}
            height={image === "listing" ? 276 : 900}
            sizes="(min-width: 768px) 620px, 100vw"
            alt={`Coinscope · ${label}`}
          />
        </a>
      )}
      <figcaption
        className="text-muted-foreground mt-3 text-sm leading-relaxed"
        aria-live="polite"
      >
        {caption}{" "}
        <a className="underline underline-offset-4" href={url}>
          {image === "scan" ? "View Coinscope" : `Open ${label}`}
        </a>
      </figcaption>
    </figure>
  );
}
