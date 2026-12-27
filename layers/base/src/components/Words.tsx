/** Brings a headline in word by word when the page opens. Reduced motion shows it at once. */
export function Words({ children }: { children: string }) {
  return children.split(" ").map((word, i) => (
    <span key={i}>{i > 0 && " "}<span className="word" style={{ animationDelay: `${i * 90}ms` }}>{word}</span></span>
  ));
}
