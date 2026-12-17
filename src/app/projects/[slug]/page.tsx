import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { work } from "@/data/work";
import { site } from "@/data/site";
import { ProductView } from "@/components/sections/projects";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}
async function getStudy({ params }: Props) {
  const { slug } = await params;
  return work.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const study = await getStudy(props);
  const title = study.title + " — " + study.role + " at Cyberscope";
  const description = study.description;
  const url = site.url + "/projects/" + study.slug;
  const images = [
    { url: study.image, width: 1440, height: 900, alt: study.title },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: title + " | " + site.name,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export default async function Project(props: Props) {
  const study = await getStudy(props);
  const next = work.find((s) => s.slug !== study.slug)!;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title + " at Cyberscope",
    description: study.description,
    author: {
      "@type": "Person",
      "@id": site.url + "/#person",
      name: site.name,
      url: site.url,
    },
    image: site.url + study.image,
    mainEntityOfPage: site.url + "/projects/" + study.slug,
    about: {
      "@type": "SoftwareApplication",
      name: study.title,
      url: "https://www.cyberscope.io/" + study.slug,
      copyrightHolder: {
        "@type": "Organization",
        name: "Cyberscope",
        url: "https://www.cyberscope.io",
      },
    },
  };
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto max-w-4xl px-5 py-12 sm:py-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(article).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/#projects" className="text-sm hover:underline">
        ← Selected work
      </Link>
      <article>
        <h1 className="mt-8 text-5xl tracking-tight sm:text-7xl">
          {study.title}
        </h1>
        <p className="text-primary mt-4">
          {site.name} · {study.role} at Cyberscope
        </p>
        <p className="my-9 max-w-2xl text-xl text-pretty sm:text-2xl">
          {study.summary}
        </p>
        <ProductView study={study} />
        <div className="mx-auto my-14 max-w-prose">
          {study.sections.map(([title, text]) => (
            <section key={title} className="mt-10">
              <h2 className="text-2xl font-medium tracking-tight">{title}</h2>
              <p className="mt-3 text-lg leading-relaxed">{text}</p>
            </section>
          ))}
          <p className="text-muted-foreground mt-10">
            {study.title} is owned by Cyberscope.
          </p>
          <a
            className="text-primary inline-block py-3 underline underline-offset-4"
            href={`https://www.cyberscope.io/${study.slug}`}
          >
            Explore {study.title} at Cyberscope ↗
          </a>
        </div>
      </article>
      <div className="flex flex-wrap justify-between gap-6 border-t pt-8">
        <a href={`mailto:${site.email}`}>Get in touch ↗</a>
        <Link href={`/projects/${next.slug}`}>{next.title} →</Link>
      </div>
    </main>
  );
}
