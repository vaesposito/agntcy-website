import {
  siDotnet,
  siGo,
  siJavascript,
  siKotlin,
  siNodedotjs,
  siOpenjdk,
  siPython,
  siReact,
} from "simple-icons";
import { Boxes } from "lucide-react";
import type { SdkLanguageKey } from "~/data/sdk-data";

type SimpleIcon = { path: string; title: string; hex: string };

/** Logos are rendered monochrome (currentColor); the card controls the tint. */
const brandIcons: Record<Exclude<SdkLanguageKey, "grpc">, SimpleIcon> = {
  go: siGo,
  python: siPython,
  js: siJavascript,
  dotnet: siDotnet,
  java: siOpenjdk,
  kotlin: siKotlin,
  nodejs: siNodedotjs,
  react: siReact,
};

export function SdkLogo({
  language,
  className,
}: {
  language: SdkLanguageKey;
  className?: string;
}) {
  if (language === "grpc") {
    return <Boxes className={className} aria-hidden="true" />;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d={brandIcons[language].path} />
    </svg>
  );
}
