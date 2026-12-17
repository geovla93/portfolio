import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { work, type Study } from "@/data/work";
import { Walkthrough } from "@/components/walkthrough";

export function ProductView({ study }: { study: Study }) {
  return study.slug === "cyberscan" ? (
    <Walkthrough />
  ) : (
    <Image
      src={study.image}
      alt="Cyberscope’s public introduction to AI smart contract audits"
      width={1440}
      height={900}
      sizes="(min-width: 768px) 620px, 100vw"
      className="w-full rounded-xl"
    />
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="work-title"
      className="border-t pt-10 pb-20"
    >
      <h2 id="work-title" className="text-4xl tracking-tight sm:text-5xl">
        Selected work
      </h2>
      {work.map((study) => (
        <article
          key={study.slug}
          className="grid items-start gap-5 border-b py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10 md:py-14"
        >
          <div className="md:sticky md:top-24 md:pt-3">
            <h3 className="text-3xl font-medium tracking-tight lg:text-4xl">
              {study.title}
            </h3>
            <p className="text-primary mt-2 text-sm">
              {study.role} at Cyberscope
            </p>
            <p className="my-5 leading-relaxed text-pretty">{study.summary}</p>
            <Link
              className="hover:text-primary group inline-flex items-center gap-2 py-2 font-medium"
              href={`/projects/${study.slug}`}
            >
              Read case study <span className="sr-only">for {study.title}</span>
              <ArrowRight className="size-4 group-hover:translate-x-1 motion-safe:transition-transform" />
            </Link>
          </div>
          <ProductView study={study} />
        </article>
      ))}
      <h3 className="mt-14 text-2xl tracking-tight">Personal projects</h3>
      <div className="mt-6 grid gap-8 sm:grid-cols-3">
        {projects.map((p) => (
          <article id={`project-${p.id}`} key={p.id}>
            <a className="group block" href={p.live.url}>
              <div className="overflow-hidden rounded-lg">
                <Image
                  src={p.image}
                  width={600}
                  height={375}
                  sizes="(min-width:640px) 300px,100vw"
                  alt={p.imageAlt}
                  className="aspect-[8/5] w-full object-cover duration-500 group-hover:scale-105 motion-safe:transition-transform"
                />
              </div>
              <h4 className="group-hover:text-primary mt-4 flex items-center justify-between text-xl tracking-tight">
                {p.title}
                <ArrowUpRight className="size-5" />
              </h4>
            </a>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {p.summary}
            </p>
            <details className="mt-3 text-sm">
              <summary className="text-primary cursor-pointer py-2">
                Technical details
              </summary>
              <div>
                {p.specs.map((s) => (
                  <p key={s.label} className="py-1">
                    <strong>{s.label}</strong> {s.value}
                  </p>
                ))}
                <p className="mt-3">{p.technologies.join(" · ")}</p>
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
