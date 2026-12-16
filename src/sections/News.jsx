import { useLanguage } from "../hooks/useLanguage";

const stories = [
  { image: "/images/news/air-cargo.jpg", alt: "Cargo loaded onto an aircraft" },
  { image: "/images/news/cargo-truck.jpg", alt: "Cargo pallets transferred at night" },
  { image: "/images/news/river-cargo.jpg", alt: "Workers loading goods onto a river vessel" },
  { image: "/images/news/river-barge.jpg", alt: "Covered cargo barge on the river" },
  { image: "/images/news/cargo-vessel.jpg", alt: "Cargo being arranged aboard a vessel" },
];

export default function News() {
  const { t } = useLanguage();
  return (
    <section className="section news" id="news" aria-labelledby="news-heading">
      <div className="inner">
        <h2 id="news-heading">{t.news}</h2>
        <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {stories.map(({ image, alt }, index) => (
            <div key={image} className={index === 0 ? "col-span-2 overflow-hidden rounded-xl lg:row-span-2" : "overflow-hidden rounded-xl"}>
              <img
                src={image}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
