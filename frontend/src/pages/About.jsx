import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { useLeadModal } from "../contexts/LeadModalContext";
import teamPhoto from "../assets/about/team-photo.webp";
import visionImage from "../assets/about/vision.webp";
import missionImage from "../assets/about/mission.webp";
import smartClass from "../assets/about/smart-class.webp";
import physical from "../assets/about/physical.webp";
import reading from "../assets/about/reading.webp";
import moonAstronaut from "../assets/about/moon-astronaut.webp";
import planet from "../assets/about/planet.webp";
import iconVision from "../assets/about/icon-vision.svg";
import iconMission from "../assets/about/icon-mission.svg";
import tranDuyenDuyen from "../assets/about/tran-duyen-duyen.webp";
import huynhNhuYenNhi from "../assets/about/huynh-nhu-yen-nhi.webp";
import nguyenXuanTruc from "../assets/about/nguyen-xuan-truc.webp";
import leHoangPhuongThe from "../assets/about/le-hoang-phuong-the.webp";

const STATS = ["books", "screen", "field"];

const FACILITIES = [
  { key: "smart", image: smartClass, tone: "bg-sky" },
  { key: "physical", image: physical, tone: "bg-mint" },
  { key: "reading", image: reading, tone: "bg-lemon" },
];

const TEAM = [
  { name: "Trần Duyên Duyên", role: "ceo", photo: tranDuyenDuyen },
  { name: "Huỳnh Như Yến Nhi", role: "academic", photo: huynhNhuYenNhi },
  { name: "Nguyễn Xuân Trúc", role: "training", photo: nguyenXuanTruc },
  { name: "Lê Hoàng Phương Thể", role: "it", photo: leHoangPhuongThe },
  { name: "Ms. Elina", role: "english", tone: "bg-lavender" },
];

const initials = (name) =>
  name
    .replace(/^Ms\.\s*/, "")
    .split(" ")
    .slice(-1)[0]
    .charAt(0);

export default function About() {
  const { t } = useTranslation();
  const openLead = useLeadModal();

  return (
    <div className="about-page">
      <section className="about-hero">
        <img src={planet} alt="" aria-hidden="true" className="about-float left-[3%] top-[58%] w-24 lg:w-36" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_1.05fr] lg:py-24">
          <div>
            <p className="m-0 text-[clamp(18px,2vw,26px)] font-semibold text-navy dark:text-white">{t("aboutPage.welcome")}</p>
            <h1 className="mt-1 text-[clamp(56px,9vw,120px)] font-extrabold leading-none tracking-tight !text-navy dark:!text-yellow">ASTRA</h1>
            <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.16em] text-[#d99d00] dark:text-yellow">{t("aboutPage.subtitle")}</p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed">{t("aboutPage.intro")}</p>
            <p className="about-sign">— {t("aboutPage.sign")}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {STATS.map((key) => (
                <li key={key} className="about-stat">
                  <b>{t(`aboutPage.stats.${key}.value`)}</b>
                  <span>{t(`aboutPage.stats.${key}.label`)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-photo">
            <span className="blob" aria-hidden="true" />
            <img src={teamPhoto} alt={t("aboutPage.photoAlt")} className="pic" />
            <img src={moonAstronaut} alt="" aria-hidden="true" className="moon" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-6 px-6 py-20 lg:grid-cols-2">
        <article className="about-pillar bg-sky">
          <div>
            <img src={iconVision} alt="" aria-hidden="true" className="h-14 w-14" />
            <h2>{t("aboutPage.vision.title")}</h2>
            <p>{t("aboutPage.vision.text")}</p>
          </div>
          <img src={visionImage} alt="" aria-hidden="true" className="cutout" />
        </article>
        <article className="about-pillar bg-rose">
          <div>
            <img src={iconMission} alt="" aria-hidden="true" className="h-14 w-14" />
            <h2>{t("aboutPage.mission.title")}</h2>
            <p>{t("aboutPage.mission.text")}</p>
            <p>{t("aboutPage.mission.more")}</p>
          </div>
          <img src={missionImage} alt="" aria-hidden="true" className="cutout" />
        </article>
      </section>

      <div className="about-motto" aria-label="Unlocks your future">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={index}>
              “Unlocks your future” <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-[1280px] px-6 py-20">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#d99d00] dark:text-yellow">{t("aboutPage.campus.eyebrow")}</p>
          <h2 className="text-[clamp(24px,3vw,38px)] font-bold">{t("aboutPage.campus.title")}</h2>
        </div>
        <div className="grid gap-20">
          {FACILITIES.map((item, index) => (
            <article key={item.key} className={`about-facility ${index % 2 ? "flip" : ""}`}>
              <div>
                <span className="num">0{index + 1}</span>
                <h3>{t(`aboutPage.campus.${item.key}.title`)}</h3>
                <p>{t(`aboutPage.campus.${item.key}.text`)}</p>
              </div>
              <div className="shot">
                <span className={`bg ${item.tone}`} aria-hidden="true" />
                <img src={item.image} alt={t(`aboutPage.campus.${item.key}.alt`)} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-night-surface">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#d99d00] dark:text-yellow">{t("aboutPage.team.eyebrow")}</p>
            <h2 className="text-[clamp(24px,3vw,38px)] font-bold">{t("aboutPage.team.title")}</h2>
          </div>
          <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
            {TEAM.map((member) => (
              <li key={member.name} className="about-member">
                {member.photo ? (
                  <img src={member.photo} alt={member.name} loading="lazy" />
                ) : (
                  <span className={`avatar ${member.tone}`} aria-hidden="true">
                    {initials(member.name)}
                  </span>
                )}
                <b>{member.name}</b>
                <span>{t(`aboutPage.team.roles.${member.role}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-20">
        <div className="about-cta">
          <img src={planet} alt="" aria-hidden="true" className="absolute -right-6 -top-10 w-36 opacity-90" />
          <p className="m-0 text-[clamp(18px,2.2vw,26px)] font-semibold text-white">{t("aboutPage.cta.lead")}</p>
          <h2 className="mt-1 text-[clamp(36px,5vw,64px)] font-extrabold !text-yellow">ASTRA</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn" onClick={() => openLead()}>
              {t("aboutPage.cta.consult")}
            </button>
            <Link to="/khoa-hoc" className="btn line !border-white !text-white">
              {t("aboutPage.cta.courses")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
