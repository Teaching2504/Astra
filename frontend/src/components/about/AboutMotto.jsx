export default function AboutMotto() {
  return (
    <div className="about-motto" role="note" aria-label="Unlocks your future">
      <div className="about-motto-track animate-marquee" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <span key={index}>
            “Unlocks your future” <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
