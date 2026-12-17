import { ArrowUpRightIcon } from "lucide-react";

import { ProductCapture } from "@/components/product-capture";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Study } from "@/data/work";

type WalkthroughProps = {
  title: string;
  views: Study["views"];
};

export function Walkthrough({ title, views }: WalkthroughProps) {
  return (
    <Tabs defaultValue={views[0].label} className="gap-4">
      {/* 44px tall on touch-sized screens. */}
      <TabsList
        aria-label={`${title} walkthrough`}
        className="w-full group-data-horizontal/tabs:h-11 sm:w-fit md:group-data-horizontal/tabs:h-9"
      >
        {views.map(({ label }) => (
          <TabsTrigger key={label} value={label} className="px-4">
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {views.map(({ label, capture, caption, link }) => (
        // Kept mounted so every caption is in the served HTML.
        <TabsContent key={label} value={label} keepMounted>
          <figure className="preview">
            <ProductCapture
              capture={capture}
              sizes="(min-width: 1024px) 960px, 100vw"
            />
            <figcaption className="text-muted-foreground mt-3 flex flex-wrap gap-x-3 gap-y-1 leading-relaxed">
              {caption}
              {link && (
                <a
                  href={link.url}
                  className="text-foreground inline-flex items-center gap-1 underline underline-offset-4"
                >
                  {link.label}
                  <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                </a>
              )}
            </figcaption>
          </figure>
        </TabsContent>
      ))}
    </Tabs>
  );
}
