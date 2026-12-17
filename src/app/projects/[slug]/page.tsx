import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/button-link";
import { ProductCapture } from "@/components/product-capture";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { Walkthrough } from "@/components/walkthrough";
import { site } from "@/data/site";
import { work, type Study } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

async function getStudy({ params }: Props) {
  const { slug } = await params;
  return work.find((study) => study.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const study = await getStudy(props);
  const title = `${study.title} — ${study.role} at Cyberscope`;
  const { description } = study;
  const url = `${site.url}/projects/${study.slug}`;
  const images = [
    { url: study.socialImage, width: 1200, height: 630, alt: study.title },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${title} | ${site.name}`,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function getJsonLd(study: Study) {
  const url = `${site.url}/projects/${study.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: `${study.title} at Cyberscope`,
        description: study.description,
        author: {
          "@type": "Person",
          "@id": `${site.url}/#person`,
          name: site.name,
          url: site.url,
        },
        image: site.url + study.socialImage,
        mainEntityOfPage: url,
        about: {
          "@type": "SoftwareApplication",
          name: study.title,
          url: `https://www.cyberscope.io/${study.slug}`,
          copyrightHolder: {
            "@type": "Organization",
            name: "Cyberscope",
            url: "https://www.cyberscope.io",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Selected work",
            item: `${site.url}/#projects`,
          },
          { "@type": "ListItem", position: 2, name: study.title, item: url },
        ],
      },
    ],
  };
}

function StudySection({
  title,
  text,
  points,
  capture,
}: Study["sections"][number]) {
  return (
    <section className="grid gap-3 py-10 md:grid-cols-12 md:gap-12">
      <h2 className="text-2xl font-medium tracking-tight text-balance md:col-span-5">
        {title}
      </h2>
      <div className="md:col-span-7">
        <p className="max-w-prose leading-relaxed text-pretty">{text}</p>
        {points && (
          <ItemGroup className="mt-6 gap-3">
            {points.map((point) => (
              <Item key={point.title} role="listitem" variant="outline">
                <ItemContent>
                  <ItemTitle>{point.title}</ItemTitle>
                  <ItemDescription className="line-clamp-none">
                    {point.text}
                  </ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        )}
        {capture && (
          <ProductCapture
            capture={capture}
            sizes="328px"
            className="mt-6 max-w-82"
          />
        )}
      </div>
    </section>
  );
}

export default async function Project(props: Props) {
  const study = await getStudy(props);
  const next = work.find(({ slug }) => slug !== study.slug)!;

  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto w-full max-w-5xl px-4 py-10 outline-none sm:px-6 sm:py-14 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Escaping '<' prevents content from closing the script element.
          __html: JSON.stringify(getJsonLd(study)).replace(/</g, "\\u003c"),
        }}
      />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink
              className="py-2"
              render={<Link href="/#projects" />}
            >
              Selected work
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{study.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <article>
        <h1 className="mt-6 text-5xl leading-none tracking-[-0.04em] sm:text-6xl">
          {study.title}
        </h1>
        <p className="text-primary mt-5 font-medium">
          {study.role} at Cyberscope
        </p>
        <p className="mt-4 max-w-[46ch] text-xl leading-snug text-pretty sm:text-2xl">
          {study.summary}
        </p>
        <ButtonLink
          href={`https://www.cyberscope.io/${study.slug}`}
          size="lg"
          className="mt-7"
        >
          Explore {study.title}
          <ArrowUpRightIcon data-icon="inline-end" />
        </ButtonLink>

        <div className="mt-12">
          <Walkthrough title={study.title} views={study.views} />
        </div>

        <div className="mt-16 divide-y border-y">
          {study.sections.map((section) => (
            <StudySection key={section.title} {...section} />
          ))}
        </div>
        <p className="text-muted-foreground mt-6 text-sm">
          By {site.name}. {study.title} is owned by Cyberscope.
        </p>
      </article>

      <nav
        aria-label="Continue"
        className="mt-10 flex flex-wrap justify-between gap-3"
      >
        <ButtonLink href={`mailto:${site.email}`} variant="outline" size="lg">
          Get in touch
          <ArrowUpRightIcon data-icon="inline-end" />
        </ButtonLink>
        <ButtonLink href={`/projects/${next.slug}`} variant="outline" size="lg">
          Next: {next.title}
          <ArrowRightIcon data-icon="inline-end" />
        </ButtonLink>
      </nav>
    </main>
  );
}
