export default function SectionHead({ title, text }) {
  return (
    <div>
      <h2 className="mb-3.5 text-[clamp(22px,2.6vw,34px)] font-bold">{title}</h2>
      {text && <p className="lede">{text}</p>}
    </div>
  );
}
