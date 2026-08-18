import type { Metadata } from "next";
import { pageFrameClassName } from "lib/layout";
import SdkGrid from "components/homepage/sdk-grid";
import { sdks } from "~/data/sdk-data";

export default function Sdks() {
  return (
    <div className="pb-20 text-[#e8e9ea]">
      <div className={pageFrameClassName}>
        <section className="mt-10">
          <h1 className="max-w-4xl text-3xl font-light leading-tight text-orange md:text-4xl lg:text-5xl">
            SDKs
          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white md:text-base lg:text-lg">
            {sdks.length} client libraries and language bindings across
            Directory, SLIM, OASF, observability, evaluation, and identity — so
            you can publish, discover, connect, instrument, and verify agents
            from the stack you already use. Filter by component to find the
            right one.
          </p>

          <div className="mt-10">
            <SdkGrid />
          </div>
        </section>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "SDKs — AGNTCY",
  description:
    "Client libraries and language bindings for AGNTCY across Directory, SLIM, OASF, observability, evaluation, and identity — available for Go, Python, TypeScript, .NET, Java, Kotlin, Node.js, and more.",
  keywords:
    "AGNTCY SDK, agent SDK, Go SDK, Python SDK, TypeScript SDK, .NET SDK, Java SDK, Kotlin SDK, Node.js SDK, SLIM bindings, Directory client, OASF SDK",
  alternates: {
    canonical: "/sdks",
  },
};
