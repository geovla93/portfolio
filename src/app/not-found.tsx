import type { Metadata } from "next";

import { ButtonLink } from "@/components/button-link";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "This page does not exist. Return to George Vlassis's portfolio.",
};

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto w-full max-w-5xl px-4 py-16 outline-none sm:px-6 sm:py-24 lg:px-8"
    >
      <Empty>
        <EmptyHeader>
          <EmptyTitle className="text-4xl">
            <h1>Page not found</h1>
          </EmptyTitle>
          <EmptyDescription>This page does not exist.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <ButtonLink href="/">
            Return to George Vlassis&apos;s portfolio
          </ButtonLink>
        </EmptyContent>
      </Empty>
    </main>
  );
}
