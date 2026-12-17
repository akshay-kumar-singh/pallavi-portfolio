import Reveal from "./Reveal";
import Sparkle from "./Sparkle";

/* A small pill label, then the title with its last words in the italic serif accent. */
export default function SectionHeader({ label, title, accent, description, center = false }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="pill">
        <Sparkle className="h-3 w-3" />
        {label}
      </span>
      <h2 className="section-title">
        {title} {accent && <span className="accent-serif">{accent}</span>}
      </h2>
      {description && <p className="lede mt-4">{description}</p>}
    </Reveal>
  );
}
