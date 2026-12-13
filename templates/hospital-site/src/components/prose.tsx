/** Plain-text body with blank lines as paragraph breaks. */
export function Prose({ text }: { text: string }) {
  return (
    <div className="max-w-2xl space-y-4 text-base leading-7">
      {text
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
    </div>
  )
}
