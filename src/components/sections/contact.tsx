import { ArrowUpRightIcon } from "lucide-react";
import { site } from "@/data/site";
import Link from "next/link";

import { ContactForm } from "@/components/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { socialLinks } from "@/data/social-links";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t py-16 sm:py-24"
    >
      <h2
        id="contact-title"
        className="text-4xl leading-tight tracking-tight text-balance sm:text-5xl"
      >
        Get in touch
      </h2>
      <p className="text-muted-foreground mt-3 max-w-lg leading-relaxed text-pretty">
        Email me at{" "}
        <a
          className="text-primary underline underline-offset-4"
          href={`mailto:${site.email}`}
        >
          {site.email}
        </a>{" "}
        or use the form below.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
        <ul className="flex flex-col gap-2 md:col-span-5 md:self-start">
          {socialLinks.map(({ label, handle, href }) => (
            <li key={label}>
              <Item
                variant="outline"
                render={
                  <Link href={href} target="_blank" rel="noopener noreferrer" />
                }
              >
                <ItemContent>
                  <ItemTitle>{label}</ItemTitle>
                  <ItemDescription>{handle}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="text-muted-foreground size-4"
                  />
                </ItemActions>
              </Item>
            </li>
          ))}
        </ul>

        <Card className="md:col-span-7">
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
