import StardustPhoto from "./StardustPhoto";

export default function Composition({ photo, active, hint, badge, badgeAt = "tl", chips = [] }) {
  return (
    <div className="ph" aria-hidden="true">
      <span className="blob" />
      <span className="ring" />
      <span className="sparkle" />
      <StardustPhoto src={photo} active={active} hint={hint} />
      {badge && <img src={badge} alt="" className={`badge ${badgeAt}`} />}
      {chips[0] && (
        <span className="chip c1">
          <i>★</i>
          <span className="chip-text">{chips[0]}</span>
        </span>
      )}
      {chips[1] && (
        <span className="chip c2">
          <i>★</i>
          <span className="chip-text">{chips[1]}</span>
        </span>
      )}
    </div>
  );
}
