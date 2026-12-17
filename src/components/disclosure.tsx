import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type DisclosureProps = {
  label: string;
  /** Names what the details belong to, for screen readers. */
  subject: string;
  children: React.ReactNode;
};

export function Disclosure({ label, subject, children }: DisclosureProps) {
  return (
    <Collapsible>
      <CollapsibleTrigger
        render={
          <Button
            variant="link"
            className="group/disclosure h-11 px-0 has-[>svg]:px-0 md:h-9"
          />
        }
      >
        {label}
        <span className="sr-only"> for {subject}</span>
        <ChevronDownIcon
          data-icon="inline-end"
          className="transition-transform group-data-panel-open/disclosure:rotate-180"
        />
      </CollapsibleTrigger>
      {/* hiddenUntilFound keeps closed details in the HTML, where crawlers and
          the browser's find-in-page can reach them. */}
      <CollapsibleContent
        hiddenUntilFound
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-250 ease-out data-ending-style:h-0 data-starting-style:h-0"
      >
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
