import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SdkEntry } from "~/data/sdk-data";
import { SdkLogo } from "~/components/homepage/sdk-logos";

export default function SdkCard({ sdk }: { sdk: SdkEntry }) {
  return (
    <Link
      href={sdk.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${sdk.family} ${sdk.label} SDK — open on ${sdk.registry} in a new tab`}
      className="group flex h-full flex-col rounded-xl border border-white/10 bg-[#00142B] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-blue/60 hover:shadow-[0_0_24px_rgba(24,122,220,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <SdkLogo
          language={sdk.language}
          className="h-7 w-7 shrink-0 text-white"
        />
        <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-white/45">
          {sdk.family}
        </span>
      </div>

      <h3 className="text-[15px] font-semibold leading-tight text-white">
        {sdk.label}
      </h3>

      <p className="mt-1.5 text-xs leading-relaxed text-white/55">
        {sdk.description}
      </p>

      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-medium text-accent-blue">
        View on {sdk.registry}
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
