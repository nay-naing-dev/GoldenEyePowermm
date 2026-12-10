import { useRef } from "react";
import { useReducedMotion, useInView } from "motion/react";
import { locations } from "../../data/locations";
import { useLanguage } from "../../hooks/useLanguage";
import TradeRoutes from "./TradeRoutes";
import LocationMarker from "./LocationMarker";
export default function MyanmarMap({ selected, setSelected }) {
  const { t } = useLanguage(),
    ref = useRef(null),
    visible = useInView(ref),
    reduce = useReducedMotion();
  return (
    <div className="map" ref={ref}>
      <svg viewBox="0 0 380 470" aria-label={t.atlas}>
        <image href="/maps/myanmar.svg" width="380" height="470" />
        <text className="geo" textAnchor="middle" x="176" y="170">
          {t.myanmar}
        </text>
        <text className="sea" x="40" y="365">
          {t.sea}
        </text>
        <TradeRoutes selected={selected} animate={visible && !reduce} />
        {locations.map((l) => (
          <LocationMarker
            key={l.id}
            location={l}
            active={selected === l.id}
            onSelect={() => setSelected(l.id)}
          />
        ))}
      </svg>
    </div>
  );
}
