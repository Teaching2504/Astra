import { useTranslation } from "react-i18next";
import tranDuyenDuyen from "../../assets/about/tran-duyen-duyen.webp";
import huynhNhuYenNhi from "../../assets/about/huynh-nhu-yen-nhi.webp";
import nguyenXuanTruc from "../../assets/about/nguyen-xuan-truc.webp";
import leHoangPhuongThe from "../../assets/about/le-hoang-phuong-the.webp";

const TEAM = [
  { name: "Trần Duyên Duyên", role: "ceo", photo: tranDuyenDuyen },
  { name: "Huỳnh Như Yến Nhi", role: "academic", photo: huynhNhuYenNhi },
  { name: "Nguyễn Xuân Trúc", role: "training", photo: nguyenXuanTruc },
  { name: "Lê Hoàng Phương Thể", role: "it", photo: leHoangPhuongThe },
  { name: "Ms. Elina", role: "english", initial: "E" },
];

export default function AboutTeam() {
  const { t } = useTranslation();

  return (
    <section className="about-section about-team" aria-labelledby="about-team-title">
      <div className="about-container">
        <header className="about-heading" data-reveal>
          <p className="about-eyebrow">{t("aboutPage.team.eyebrow")}</p>
          <h2 id="about-team-title">{t("aboutPage.team.title")}</h2>
        </header>

        <ul className="about-team-grid">
          {TEAM.map((member, index) => (
            <li key={member.name} className="about-member" data-reveal style={{ "--delay": `${index * 90}ms` }}>
              {member.photo ? (
                <img src={member.photo} alt={member.name} loading="lazy" />
              ) : (
                <span className="avatar bg-lavender" aria-hidden="true">
                  {member.initial}
                </span>
              )}
              <b>{member.name}</b>
              <span>{t(`aboutPage.team.roles.${member.role}`)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
