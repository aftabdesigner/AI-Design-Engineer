/**
 * A paragraph whose words light up from faint to full ink as it scrolls through the
 * screen (CSS view timeline on the parent .lit, see globals.css). Each word gets its
 * place in the sentence (--p, 0 → 1) so they light in reading order.
 * Without scroll-timeline support, or with reduced motion, it is plain text.
 */
export function LitText({ text }: { text: string }) {
  const words = text.split(' ');
  const last = Math.max(1, words.length - 1);
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="lit-word" style={{ '--p': i / last } as React.CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </>
  );
}
