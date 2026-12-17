import { ArrowUpRightIcon, DownloadIcon } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/button-link";
import { DownloadButton } from "@/components/download-button";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-name">
      <div className="intro grid items-center gap-6 py-12 sm:grid-cols-[1fr_27%] sm:gap-8 sm:py-16 lg:py-20">
        <div>
          <h1
            id="hero-name"
            className="text-[clamp(2.3rem,11vw,3rem)] leading-[0.98] tracking-[-0.04em] sm:text-[min(7.4vw,5.25rem)]"
          >
            George Vlassis
          </h1>
          <p className="text-primary mt-5 font-medium">
            CTO &amp; VP of Product at Cyberscope
          </p>
          <p className="mt-4 max-w-[42ch] text-xl leading-snug text-pretty sm:text-2xl">
            I lead engineering and product in blockchain security, staying
            hands-on from architecture and implementation to code review.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink href={`mailto:${site.email}`} size="lg">
              Get in touch <ArrowUpRightIcon />
            </ButtonLink>
            <DownloadButton
              href="/george_vlassis_cv.pdf"
              variant="ghost"
              size="lg"
            >
              <DownloadIcon /> Download CV
            </DownloadButton>
          </div>
        </div>

        <Image
          src="/images/me.jpg"
          alt="George Vlassis"
          width={578}
          height={870}
          preload
          sizes="(min-width: 640px) 260px, 96px"
          className="order-first aspect-square w-24 rounded-xl object-cover object-[50%_30%] sm:order-last sm:aspect-[4/5] sm:w-full"
        />
      </div>
    </section>
  );
}
