"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  discordChannels,
  outlineCtaButtonClassName,
  outlineCtaIconClassName,
} from "lib/links";
import { cn } from "lib/utils";

export default function DiscordDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(outlineCtaButtonClassName, "gap-2")}
      >
        <Image
          src="/images/homepage/discord.svg"
          width={20}
          height={20}
          alt=""
          aria-hidden
          className={outlineCtaIconClassName}
        />
        <span>Join us on Discord</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Discord communities"
          className="absolute left-0 top-full z-40 mt-2 min-w-[200px] rounded-2xl border border-[#187adc]/50 bg-[#00142b] p-1.5 shadow-[0px_12px_40px_rgba(24,122,220,0.35)]"
        >
          {discordChannels.map((channel) => (
            <Link
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="group/item flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm text-[#e8e9ea] transition-colors hover:bg-[#187adc]/15 focus-visible:bg-[#187adc]/15 focus-visible:outline-none"
            >
              <span>{channel.label}</span>
              <ArrowUpRight
                className="h-4 w-4 text-white/40 transition-colors duration-200 group-hover/item:text-accent-blue"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
