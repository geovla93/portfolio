import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/button-link";
import { Disclosure } from "@/components/disclosure";
import { ProductCapture } from "@/components/product-capture";
import { Technologies } from "@/components/technologies";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import { projects } from "@/data/projects";
import { work, type Study } from "@/data/work";

function FeaturedProject({ slug, title, role, summary, cover }: Study) {
  return (
    // The case study link's ::after covers the row, so the capture is
    // clickable without a second link to the same page.
    <article className="relative grid items-center gap-6 py-10 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-5">
        <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
          {title}
        </h3>
        <p className="text-primary mt-1 text-sm font-medium">
          {role} at Cyberscope
        </p>
        <p className="mt-4 leading-relaxed text-pretty">{summary}</p>
        <ButtonLink
          href={`/projects/${slug}`}
          variant="outline"
          className="mt-6 after:absolute after:inset-0"
        >
          Read case study<span className="sr-only"> for {title}</span>
          <ArrowRightIcon data-icon="inline-end" />
        </ButtonLink>
      </div>
      <ProductCapture
        capture={cover}
        sizes="(min-width: 1024px) 543px, (min-width: 768px) 56vw, 100vw"
        className="max-md:order-first md:col-span-7"
      />
    </article>
  );
}

function PersonalProject({
  id,
  title,
  summary,
  image,
  imageAlt,
  specs,
  technologies,
  live,
}: (typeof projects)[number]) {
  return (
    <article id={`project-${id}`}>
      <a className="group block" href={live.url}>
        <div className="overflow-hidden rounded-xl border">
          {/* 2:1 is close to every source image, so nothing gets cut off. */}
          <Image
            src={image}
            width={600}
            height={300}
            sizes="(min-width: 1024px) 299px, (min-width: 640px) 33vw, 100vw"
            alt={imageAlt}
            className="aspect-2/1 w-full object-cover duration-500 group-hover:scale-105 motion-safe:transition-transform"
          />
        </div>
        <h4 className="group-hover:text-primary mt-4 flex items-center justify-between text-xl tracking-tight">
          {title}
          <ArrowUpRightIcon aria-hidden="true" className="size-5" />
        </h4>
      </a>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        {summary}
      </p>
      <Disclosure label="Technical details" subject={title}>
        <Table>
          <TableBody>
            {specs.map(({ label, value }) => (
              <TableRow key={label} className="hover:bg-transparent">
                <TableHead
                  scope="row"
                  className="text-muted-foreground h-auto w-24 py-2 pl-0 align-top font-normal whitespace-normal"
                >
                  {label}
                </TableHead>
                <TableCell className="pr-0 align-top whitespace-normal">
                  {value}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="pt-3 pb-1">
          <Technologies names={technologies} />
        </div>
      </Disclosure>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="work-title"
      className="border-t py-16 sm:py-24"
    >
      <h2
        id="work-title"
        className="text-4xl leading-tight tracking-tight text-balance sm:text-5xl"
      >
        Selected work
      </h2>

      <div className="mt-10 divide-y border-y">
        {work.map((study) => (
          <FeaturedProject key={study.slug} {...study} />
        ))}
      </div>

      <h3 className="mt-14 text-2xl font-medium tracking-tight sm:text-3xl">
        Personal projects
      </h3>
      <div className="mt-6 grid gap-8 sm:grid-cols-3">
        {projects.map((project) => (
          <PersonalProject key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}
