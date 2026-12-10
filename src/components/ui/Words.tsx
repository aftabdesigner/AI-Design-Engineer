/**
 * Splits a plain-text heading into masked words that rise one after another as the
 * heading scrolls in (CSS view timeline on the heading, see .words in globals.css).
 * Anything that isn't a plain string is rendered unchanged.
 */
export function Words({ children }: { children: React.ReactNode }) {
  if (typeof children !== 'string') return <>{children}</>;
  const words = children.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="word-mask">
            <span className="word" style={{ '--i': i } as React.CSSProperties}>
              {word}
            </span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </>
  );
}
