import { project } from "../../utils/mapProjection";
import { useLanguage } from "../../hooks/useLanguage";
// Split callouts horizontally so adjacent border cities remain independently selectable.
export default function LocationMarker({ location, active, onSelect }) {
  const { lang, t } = useLanguage(),
    [x, y] = project(location),
    left = [1, 4].includes(location.number),
    offset = left ? -68 : 68;
  return (
    <g
      role="button"
      tabIndex="0"
      aria-pressed={active}
      aria-label={location.name[lang] + " " + t.office}
      className="marker"
      transform={`translate(${x} ${y})`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if ([" ", "Enter"].includes(e.key)) {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <path d={`M0 0h${offset}`} stroke="#d6ad60" />
      <circle r="3" fill="#ffe8b2" />
      <g transform={`translate(${offset} 0)`}>
        <rect
          x="-44"
          y="-15"
          width="88"
          height="30"
          rx="5"
          fill={active ? "#f3d9a5" : "#102a43"}
          stroke="#d6ad60"
        />
        <text textAnchor="middle" y="4" fill={active ? "#102a43" : "white"}>
          {active ? "✓ " : ""}
          {location.name[lang]}
        </text>
      </g>
    </g>
  );
}
