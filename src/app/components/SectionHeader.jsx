import Reveal from "./Reveal";

/* A mono "// label", then the title and an optional line of context. */
export default function SectionHeader({ label, title, description, center = false }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{`// ${label}`}</p>
      <h2 className="section-title">{title}</h2>
      {description && <p className="lede mt-4">{description}</p>}
    </Reveal>
  );
}
