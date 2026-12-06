import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight } from "./Icons";

type DemoStyle = "luxury" | "marketplace" | "conversation";

const styles: { id: DemoStyle; label: string; sub: string }[] = [
  { id: "luxury", label: "Luxury editorial", sub: "Calm, image-led" },
  { id: "marketplace", label: "Property marketplace", sub: "Browse and compare" },
  { id: "conversation", label: "Conversation first", sub: "Minimal and focused" },
];

const properties = [
  {
    id: "harbour",
    name: "Harbour House",
    neighborhood: "Illustrative · Liberty Village",
    price: "CAD 2,450 / month",
    details: "1 bed · 1 bath · 7 min to transit",
    fit: "Sample fit: close to transit with a quieter street profile.",
    transit: true,
    tone: "blue",
  },
  {
    id: "cedar",
    name: "Cedar Courtyard",
    neighborhood: "Illustrative · The Junction",
    price: "CAD 2,180 / month",
    details: "1 bed · 1 bath · 10 min to transit",
    fit: "Sample fit: lower monthly cost and nearby green space.",
    transit: true,
    tone: "mint",
  },
  {
    id: "loft",
    name: "Foundry Loft",
    neighborhood: "Illustrative · Leslieville",
    price: "CAD 2,760 / month",
    details: "1 bed · 1 bath · 16 min to transit",
    fit: "Sample fit: more open space for a flexible work-from-home setup.",
    transit: false,
    tone: "sand",
  },
];

const examplePrompts = [
  "A quiet one-bedroom near transit under CAD 2,500",
  "A flexible layout with room to work from home",
];

export function DiscoveryDemo() {
  const [style, setStyle] = useState<DemoStyle>("luxury");
  const [query, setQuery] = useState(examplePrompts[0]);
  const [submitted, setSubmitted] = useState(examplePrompts[0]);
  const [nearTransit, setNearTransit] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [message, setMessage] = useState("Sample results are ready to explore.");

  const results = useMemo(
    () => (nearTransit ? properties.filter((property) => property.transit) : properties),
    [nearTransit],
  );

  function submitQuery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextQuery = query.trim();
    if (!nextQuery) {
      setMessage("Add a few preferences to run the sample flow.");
      return;
    }
    setSubmitted(nextQuery);
    setMessage("Illustrative response updated. No AI service is connected.");
  }

  function choosePrompt(prompt: string) {
    setQuery(prompt);
    setSubmitted(prompt);
    setMessage("Illustrative response updated from sample data.");
  }

  function toggleSaved(id: string) {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <section className="demo-section" aria-labelledby="demo-title">
      <div className="section-heading section-heading--dark">
        <div>
          <p className="eyebrow">RECONSTRUCTED INTERACTIVE DEMONSTRATION</p>
          <h2 id="demo-title">One agent.<br /><em>Different front doors.</em></h2>
        </div>
        <p className="section-intro">
          The sample flow below shows how the same discovery idea could sit inside different client design systems. These interface concepts are illustrative, not historical client implementations.
        </p>
      </div>

      <div className="demo-disclosure" role="note">
        <span className="demo-disclosure__mark" aria-hidden="true">i</span>
        <p><strong>Reconstructed interactive demonstration for portfolio purposes.</strong> The original solution was deployed within client-specific websites. Sample properties and responses are simulated; no AI service or live property source is connected.</p>
      </div>

      <div className="demo-style-picker" role="group" aria-label="Choose an illustrative client interface">
        {styles.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={`demo-style-option ${style === item.id ? "is-active" : ""}`}
            aria-pressed={style === item.id}
            onClick={() => setStyle(item.id)}
          >
            <span className="demo-style-option__index">0{index + 1}</span>
            <span><strong>{item.label}</strong><small>{item.sub}</small></span>
            <span className="demo-style-option__arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      <div className={`discovery-demo demo--${style}`}>
        <div className="discovery-demo__header">
          <div className="demo-brand">
            <span className="demo-brand__mark" aria-hidden="true">○</span>
            <span>{style === "luxury" ? "FARROW & FIELD" : style === "marketplace" ? "NEST / FIND" : "CAPTAINORCA"}</span>
          </div>
          <span className="demo-status"><i /> ILLUSTRATIVE CONCEPT</span>
        </div>

        <div className="discovery-demo__body">
          <div className="demo-request">
            <p className="demo-kicker">PROPERTY DISCOVERY · SAMPLE DATA</p>
            <h3>{style === "luxury" ? "Find a place that feels like yours." : style === "marketplace" ? "A better way to find your next home." : "Tell us what home should feel like."}</h3>
            <p className="demo-subtitle">Share the details that matter. The portfolio demo turns them into an example brief.</p>
            <form className="demo-query-form" onSubmit={submitQuery}>
              <label htmlFor="property-query">Describe what you’re looking for</label>
              <div className="demo-query-field">
                <input
                  id="property-query"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-describedby="demo-response"
                />
                <button type="submit" aria-label="Run sample discovery flow"><ArrowRight /></button>
              </div>
            </form>
            <div className="demo-prompts" aria-label="Example requests">
              {examplePrompts.map((prompt) => (
                <button key={prompt} type="button" onClick={() => choosePrompt(prompt)}>{prompt}</button>
              ))}
            </div>
            <div className="demo-response" id="demo-response" aria-live="polite">
              <span className="demo-response__spark" aria-hidden="true">✳</span>
              <p><strong>Sample brief</strong><br />{submitted}</p>
              <small>{message}</small>
            </div>
          </div>

          <div className="demo-results">
            <div className="demo-results__header">
              <div><span className="demo-kicker">EXAMPLE MATCHES</span><h4>Places to explore</h4></div>
              <button
                type="button"
                className={`demo-filter ${nearTransit ? "is-on" : ""}`}
                aria-pressed={nearTransit}
                onClick={() => {
                  setNearTransit((value) => !value);
                  setMessage(nearTransit ? "Showing all sample places." : "Showing sample places near transit.");
                }}
              >
                {nearTransit ? "Near transit ✓" : "Near transit"}
              </button>
            </div>
            <div className="demo-listings">
              {results.map((property, index) => (
                <article className="demo-property" key={property.id}>
                  <div className={`demo-property__image demo-property__image--${property.tone}`} aria-hidden="true">
                    <span className="demo-property__image-mark">{String(index + 1).padStart(2, "0")}</span>
                    <span className="demo-property__image-horizon" />
                  </div>
                  <div className="demo-property__content">
                    <div className="demo-property__top">
                      <div><span className="demo-kicker">{property.neighborhood}</span><h5>{property.name}</h5></div>
                      <button
                        className={`save-property ${saved.includes(property.id) ? "is-saved" : ""}`}
                        type="button"
                        aria-pressed={saved.includes(property.id)}
                        aria-label={`${saved.includes(property.id) ? "Remove" : "Save"} ${property.name}`}
                        onClick={() => toggleSaved(property.id)}
                      >{saved.includes(property.id) ? "Saved" : "Save"}</button>
                    </div>
                    <p className="demo-property__details">{property.details}</p>
                    <div className="demo-property__fit"><span>WHY IT MAY FIT</span><p>{property.fit}</p></div>
                    <strong className="demo-property__price">{property.price}</strong>
                  </div>
                </article>
              ))}
            </div>
            <p className="demo-results__footnote">Illustrative sample listings. Names, areas, prices, and matching notes are not live property data.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
