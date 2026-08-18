"use client";

import { useMemo, useState } from "react";
import SdkCard from "~/components/resources/sdk-card";
import SectionHeader from "./section-header";
import { sdkFamilies, sdks, type SdkFamily } from "~/data/sdk-data";
import { sdkSectionStatement } from "~/data/homepage-data";
import { cn } from "lib/utils";
import { pageFrameClassName } from "lib/layout";

type Filter = SdkFamily | "All";

const filters: Filter[] = ["All", ...sdkFamilies];

const filterChipClassName = (active: boolean) =>
  cn(
    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    active
      ? "border-transparent bg-accent-blue text-white"
      : "border-white/10 bg-white/[0.04] text-white/60 hover:border-white/25 hover:text-white"
  );

const SdkCards = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const visibleSdks = useMemo(
    () =>
      activeFilter === "All"
        ? sdks
        : sdks.filter((sdk) => sdk.family === activeFilter),
    [activeFilter]
  );

  return (
    <section className={cn(pageFrameClassName, "pb-16 md:pb-24")}>
      <SectionHeader
        title={sdkSectionStatement.title}
        statement={sdkSectionStatement.statement}
        documentation={sdkSectionStatement.documentation}
      />

      <div
        className="mb-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter SDKs by component"
      >
        {filters.map((filter) => {
          const isActive = filter === activeFilter;

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter)}
              className={filterChipClassName(isActive)}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleSdks.map((sdk) => (
          <SdkCard key={`${sdk.family}-${sdk.href}`} sdk={sdk} />
        ))}
      </div>
    </section>
  );
};

export default SdkCards;
