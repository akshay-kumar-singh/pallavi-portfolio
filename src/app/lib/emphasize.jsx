/* Bolds the percentages in a sentence ("by 40%") so results stand out when skimming. */
export function emphasize(text, className) {
  return text.split(/(\d+%)/g).map((part, i) =>
    /^\d+%$/.test(part) ? (
      <strong key={i} className={className}>
        {part}
      </strong>
    ) : (
      part
    )
  );
}
