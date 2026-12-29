// Content is server-rendered from the JSON-driven renderer, with WorkSection combining the pinned threshold and WorksWheel.
import { WorkSection } from "@/components/work-section";
import {
  renderAbout,
  renderContact,
  renderExtras,
  renderHeader,
  renderHero,
  renderSkills,
  renderWorkThreshold,
  workWheelItems,
} from "../lib/site.mjs";

export default function Home() {
  const items = workWheelItems();
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: renderHeader() }} />
      <main id="main">
        <div
          className="hero-stage"
          dangerouslySetInnerHTML={{ __html: renderHero() }}
        />
        <WorkSection items={items} thresholdHtml={renderWorkThreshold()} />
        <div
          dangerouslySetInnerHTML={{
            __html: `${renderSkills()}${renderAbout()}${renderContact()}`,
          }}
        />
      </main>
      <div dangerouslySetInnerHTML={{ __html: renderExtras() }} />
    </>
  );
}
