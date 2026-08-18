import SectionHeader from "./section-header";
import SdkGrid from "./sdk-grid";
import { sdkSectionStatement } from "~/data/homepage-data";
import { cn } from "lib/utils";
import { pageFrameClassName } from "lib/layout";

const SdkCards = () => {
  return (
    <section className={cn(pageFrameClassName, "pb-16 md:pb-24")}>
      <SectionHeader
        title={sdkSectionStatement.title}
        statement={sdkSectionStatement.statement}
        documentation={sdkSectionStatement.documentation}
      />

      <div className="mt-8">
        <SdkGrid includeAll={false} />
      </div>
    </section>
  );
};

export default SdkCards;
