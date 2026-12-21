const segmenter = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("vi", { granularity: "grapheme" }) : null;

const letters = (word) => (segmenter ? Array.from(segmenter.segment(word), (part) => part.segment) : Array.from(word));

export default function HopText({ text }) {
  const words = String(text ?? "")
    .normalize("NFC")
    .split(" ");

  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="letter-hop" aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="hop-word">
            {letters(word).map((letter, index) => (
              <span key={index} className="hop-letter">
                {letter}
              </span>
            ))}
            {wordIndex < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </>
  );
}
