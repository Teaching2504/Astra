import { useTranslation } from "react-i18next";
import HopText from "../common/HopText";
import logo from "../../assets/astra-logo.svg";
import tranDuyenDuyen from "../../assets/about/tran-duyen-duyen.webp";
import huynhNhuYenNhi from "../../assets/about/huynh-nhu-yen-nhi.webp";
import nguyenXuanTruc from "../../assets/about/nguyen-xuan-truc.webp";
import leHoangPhuongThe from "../../assets/about/le-hoang-phuong-the.webp";

const TEAM = [
  { name: "Trần Duyên Duyên", role: "ceo", photo: tranDuyenDuyen, tone: "#FFF1B8" },
  { name: "Huỳnh Như Yến Nhi", role: "academic", photo: huynhNhuYenNhi, tone: "#D9E6FA" },
  { name: "Nguyễn Xuân Trúc", role: "training", photo: nguyenXuanTruc, tone: "#D6F5EA" },
  { name: "Lê Hoàng Phương Thể", role: "it", photo: leHoangPhuongThe, tone: "#F9DCE6" },
  { name: "Ms. Elina", role: "english", initial: "E", tone: "#E6DEF8" },
];

function NameBadge({ member, index }) {
  const { t } = useTranslation();

  return (
    <li className="badge-slot" data-reveal style={{ "--delay": `${index * 110}ms`, "--sway": `${3.2 + (index % 3) * 0.6}s`, "--tone": member.tone }}>
      <div className="badge-hang">
        <span className="badge-strap" aria-hidden="true" />
        <span className="badge-clip" aria-hidden="true" />
        <article className="badge-card">
          <span className="badge-hole" aria-hidden="true" />
          <header className="badge-head">
            <img src={logo} alt="" aria-hidden="true" />
            <span>TEAM</span>
          </header>
          <div className="badge-photo">{member.photo ? <img src={member.photo} alt={member.name} loading="lazy" /> : <span aria-hidden="true">{member.initial}</span>}</div>
          <h3>{member.name}</h3>
          <p>{t(`aboutPage.team.roles.${member.role}`)}</p>
          <footer className="badge-foot" aria-hidden="true">
            <i>★</i> Unlocks your future
          </footer>
        </article>
      </div>
    </li>
  );
}

export default function AboutTeam() {
  const { t } = useTranslation();

  return (
    <section className="about-team" aria-labelledby="about-team-title">
      <div className="about-container">
        <header className="about-heading" data-reveal>
          <p className="about-eyebrow">{t("aboutPage.team.eyebrow")}</p>
          <h2 id="about-team-title">
            <HopText text={t("aboutPage.team.title")} />
          </h2>
        </header>

        <ul className="badge-grid">
          {TEAM.map((member, index) => (
            <NameBadge key={member.name} member={member} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
