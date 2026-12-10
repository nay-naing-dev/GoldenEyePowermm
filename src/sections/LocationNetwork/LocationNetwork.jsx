import { useState } from "react";
import MyanmarMap from "./MyanmarMap";
import LocationCard from "./LocationCard";
import LocationDetails from "./LocationDetails";
import { locations } from "../../data/locations";
import { useLanguage } from "../../hooks/useLanguage";
import SectionHeading from "../../components/SectionHeading";
export default function LocationNetwork() {
  const { t } = useLanguage(),
    [selected, setSelected] = useState(locations[0].id);
  return (
    <section id="locations" className="network">
      <div className="inner section">
        <small>{t.atlas}</small>
        <SectionHeading>{t.network}</SectionHeading>
        <p>{t.note}</p>
        <div className="atlas">
          <MyanmarMap selected={selected} setSelected={setSelected} />
          <div>
            {locations.map((l) => (
              <LocationCard
                key={l.id}
                location={l}
                active={selected === l.id}
                onSelect={() => setSelected(l.id)}
              />
            ))}
            <LocationDetails
              location={locations.find((l) => l.id === selected)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
