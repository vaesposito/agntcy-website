export type SdkLanguageKey =
  | "go"
  | "python"
  | "js"
  | "dotnet"
  | "java"
  | "kotlin"
  | "nodejs"
  | "react"
  | "grpc";

export type SdkFamily =
  | "Directory"
  | "SLIM"
  | "OASF"
  | "Observability"
  | "Evaluation"
  | "Identity";

/** Filter order for the component chips. */
export const sdkFamilies: SdkFamily[] = [
  "Directory",
  "SLIM",
  "OASF",
  "Observability",
  "Evaluation",
  "Identity",
];

export type SdkEntry = {
  /** The AGNTCY component this SDK belongs to — used for filtering. */
  family: SdkFamily;
  /** Drives which brand logo is shown — the developer's actual tool / workflow. */
  language: SdkLanguageKey;
  /** Short label shown under the logo, e.g. "Go", ".NET", "React Native". */
  label: string;
  /** One-line summary of what the SDK lets you do. */
  description: string;
  href: string;
  /** Where the package lives, e.g. "PyPI", "npm", "pkg.go.dev". */
  registry: string;
};

export const sdks: SdkEntry[] = [
  {
    family: "Directory",
    language: "go",
    label: "Go",
    description: "Push, publish, and search OASF records from Go.",
    href: "https://pkg.go.dev/github.com/agntcy/dir/client",
    registry: "pkg.go.dev",
  },
  {
    family: "Directory",
    language: "python",
    label: "Python",
    description: "Connect to local or remote Directory servers with pip.",
    href: "https://pypi.org/project/agntcy-dir/",
    registry: "PyPI",
  },
  {
    family: "Directory",
    language: "js",
    label: "JS / TS",
    description: "Directory client for Node.js with JavaScript & TypeScript.",
    href: "https://www.npmjs.com/package/agntcy-dir",
    registry: "npm",
  },
  {
    family: "SLIM",
    language: "python",
    label: "Python",
    description: "Connect Python apps to the SLIM messaging fabric.",
    href: "https://pypi.org/project/slim-bindings/",
    registry: "PyPI",
  },
  {
    family: "SLIM",
    language: "go",
    label: "Go",
    description: "Idiomatic Go wrappers for SLIM messaging & routing.",
    href: "https://github.com/agntcy/slim-bindings-go",
    registry: "GitHub",
  },
  {
    family: "SLIM",
    language: "dotnet",
    label: ".NET",
    description: "C# bindings for SLIM for .NET applications.",
    href: "https://www.nuget.org/packages/Agntcy.Slim",
    registry: "NuGet",
  },
  {
    family: "SLIM",
    language: "java",
    label: "Java",
    description: "SLIM bindings for JVM-based agent workloads.",
    href: "https://github.com/agntcy/slim-bindings/tree/main/java",
    registry: "Maven Central",
  },
  {
    family: "SLIM",
    language: "kotlin",
    label: "Kotlin",
    description: "SLIM bindings for Android and JVM apps.",
    href: "https://github.com/agntcy/slim-bindings/tree/main/kotlin",
    registry: "Maven Central",
  },
  {
    family: "SLIM",
    language: "nodejs",
    label: "Node.js",
    description: "Node.js bindings for the SLIM messaging fabric.",
    href: "https://www.npmjs.com/package/@agntcy/slim-bindings",
    registry: "npm",
  },
  {
    family: "SLIM",
    language: "react",
    label: "React Native",
    description: "React Native & WebAssembly bindings for mobile/edge.",
    href: "https://www.npmjs.com/package/@agntcy/slim-bindings-react-native",
    registry: "npm",
  },
  {
    family: "OASF",
    language: "go",
    label: "Go",
    description: "Validate, translate & decode OASF records in Go.",
    href: "https://pkg.go.dev/github.com/agntcy/oasf-sdk/pkg",
    registry: "pkg.go.dev",
  },
  {
    family: "OASF",
    language: "grpc",
    label: "gRPC service",
    description: "Translation & validation service with multi-language protos.",
    href: "https://github.com/agntcy/oasf-sdk",
    registry: "GitHub",
  },
  {
    family: "Observability",
    language: "python",
    label: "Python",
    description: "OpenTelemetry observability for multi-agent systems.",
    href: "https://pypi.org/project/ioa-observe-sdk/",
    registry: "PyPI",
  },
  {
    family: "Evaluation",
    language: "python",
    label: "Python",
    description: "Compute evaluation metrics from agent telemetry.",
    href: "https://pypi.org/project/metrics-computation-engine/",
    registry: "PyPI",
  },
  {
    family: "Identity",
    language: "python",
    label: "Python",
    description: "Verify agent & MCP server identity badges from Python.",
    href: "https://pypi.org/project/agntcy-identity-sdk/",
    registry: "PyPI",
  },
  {
    family: "Identity",
    language: "go",
    label: "Go",
    description: "Identity Node REST client — resolve IDs & metadata in Go.",
    href: "https://pkg.go.dev/github.com/agntcy/identity/api/client",
    registry: "pkg.go.dev",
  },
];
