import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { useLanguage } from "../hooks/useLanguage";

const stories = [
  { image: "/images/news/air-cargo.png", title: "storyAirTitle", text: "storyAirText", alt: "Cargo loaded onto an aircraft" },
  { image: "/images/news/cargo-truck.jpeg", title: "storyTruckTitle", text: "storyTruckText", alt: "Cargo pallets transferred at night" },
  { image: "/images/news/river-cargo.jpeg", title: "storyRiverTitle", text: "storyRiverText", alt: "Workers loading goods onto a river vessel" },
  { image: "/images/news/river-barge.jpeg", title: "storyBargeTitle", text: "storyBargeText", alt: "Covered cargo barge on the river" },
  { image: "/images/news/cargo-vessel.jpeg", title: "storyVesselTitle", text: "storyVesselText", alt: "Cargo being arranged aboard a vessel" },
];

export default function News() {
  const { t } = useLanguage();
  return (
    <section className="section news" id="news" aria-labelledby="news-heading">
      <div className="inner">
        <small>{t.newsCaption}</small>
        <SectionHeading>{t.news}</SectionHeading>
        <p className="news-intro">{t.newsIntro}</p>
        <div className="news-grid">
          {stories.map((story, i) => (
            <article className={`news-card${i === 0 ? " news-featured" : ""}`} key={story.image}>
              <img src={story.image} alt={story.alt} loading="lazy" />
              <div className="news-copy">
                <span className="news-index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t[story.title]}</h3>
                <p>{t[story.text]}</p>
                <a href="#contact" aria-label={`${t.enquiry}: ${t[story.title]}`}>
                  {t.enquiry} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
