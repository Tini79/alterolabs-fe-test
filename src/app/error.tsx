"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamation } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-12">
      <section
        role="alert"
        aria-labelledby="error-title"
        className="w-full max-w-lg rounded-2xl border border-pebble bg-white px-6 py-10 text-center shadow-sm sm:px-10"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-sale-background text-sale"
        >
          <FontAwesomeIcon icon={faExclamation} className="size-6" />
        </div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-sale">
          Temporary issue
        </p>
        <h1
          id="error-title"
          className="text-2xl font-semibold text-obsidian sm:text-3xl"
        >
          We couldn&apos;t load this page
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate">
          Something went wrong while loading the page. Please try again in a
          moment.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            name="Try again"
            onClick={reset}
            className="inline-flex min-w-36 items-center justify-center px-6 hover:bg-slate"
          />
          <Link
            href="/products"
            className="inline-flex min-h-10 items-center justify-center rounded-full px-4 text-sm font-medium text-obsidian hover:bg-porcelain"
          >
            Back to products
          </Link>
        </div>
      </section>
    </main>
  );
}
