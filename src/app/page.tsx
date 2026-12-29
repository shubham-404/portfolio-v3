// Content is server-rendered from the JSON-driven renderer, with CollapsingCards in the hero reveal and WorkSection combining the pinned threshold and WorksWheel.
import { CollapsingCards } from "@/components/ui/collapsing-cards";
import { WorkSection } from "@/components/work-section";
import {
  renderAbout,
  renderContact,
  renderExtras,
  renderHeader,
  renderHeroFront,
  renderHeroSeam,
  renderHeroUnderBottom,
  renderHeroUnderHeader,
  renderSkills,
  renderWorkThreshold,
  topFiveCards,
  workWheelItems,
} from "../lib/site.mjs";

export default function Home() {
  const items = workWheelItems();
  const topFive = topFiveCards();
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: renderHeader() }} />
      <main id="main">
        <div className="hero-stage">
          <section className="hero scene" id="hero" aria-label="Introduction">
            <div className="hero-under" id="heroUnder">
              <div
                className="under-header"
                data-inview=""
                dangerouslySetInnerHTML={{ __html: renderHeroUnderHeader() }}
              />
              <div
                className="under-wall under-wall-accordion"
                aria-label="Top 5 projects"
              >
                <CollapsingCards cards={topFive} />
              </div>
              <div
                className="under-bottom"
                dangerouslySetInnerHTML={{ __html: renderHeroUnderBottom() }}
              />
            </div>
            <div
              className="hero-front"
              id="heroFront"
              dangerouslySetInnerHTML={{ __html: renderHeroFront() }}
            />
            <div dangerouslySetInnerHTML={{ __html: renderHeroSeam() }} />
          </section>
        </div>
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
