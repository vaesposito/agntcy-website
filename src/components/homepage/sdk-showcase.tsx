import Link from "next/link";
import { SdkLogo } from "./sdk-logos";
import { ArrowLongRight } from "~/components/icons";
import type { SdkLanguageKey } from "~/data/sdk-data";
import { cn } from "lib/utils";
import { pageFrameClassName } from "lib/layout";

const showcaseLanguages: SdkLanguageKey[] = [
  "go",
  "python",
  "js",
  "dotnet",
  "java",
  "kotlin",
  "nodejs",
  "react",
];

const SdkShowcase = () => {
  return (
    <section className={cn(pageFrameClassName, "pb-16 md:pb-24")}>
      <div className="relative overflow-hidden rounded-3xl border border-accent-blue/20 bg-gradient-to-br from-[#001B3D] via-[#00142B] to-[#00142B] p-8 shadow-[0_8px_60px_rgba(24,122,220,0.15)] md:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-blue/20 blur-[100px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-orange/10 blur-[100px]"
        />

        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              SDKs
            </p>
            <h2 className="mt-3 text-2xl font-medium leading-tight text-white md:text-3xl">
              Build with AGNTCY in the language you already use
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60 md:text-base">
              Client libraries and bindings across Directory, SLIM, OASF,
              observability, evaluation, and identity — from Go and Python to
              .NET, Java, Kotlin, and React Native.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {showcaseLanguages.map((language) => (
                <span
                  key={language}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-200 hover:border-accent-blue/50 hover:bg-white/[0.08]"
                >
                  <SdkLogo
                    language={language}
                    className="h-6 w-6 shrink-0 text-white"
                  />
                </span>
              ))}
              <span className="ml-1 text-sm font-medium text-white/40">
                & more
              </span>
            </div>
          </div>

          <Link
            href="/sdks"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#187ADC] px-7 py-3.5 text-base font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#187ADC]/90 hover:shadow-[0_8px_28px_rgba(24,122,220,0.45)] lg:self-auto"
          >
            Explore all SDKs
            <span className="inline-flex transition-transform duration-200 group-hover:translate-x-1">
              <ArrowLongRight size={22} color="currentColor" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SdkShowcase;
