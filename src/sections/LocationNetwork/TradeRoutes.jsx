import { locations } from "../../data/locations";
import { routePairs } from "../../data/tradeRoutes";
import { project } from "../../utils/mapProjection";
import TradeParticle from "./TradeParticle";
export default function TradeRoutes({ selected, animate }) {
  return routePairs().map(([a, b], i) => {
    const first = locations.find((l) => l.id === a),
      last = locations.find((l) => l.id === b);
    if (!first || !last) return null;
    const [x, y] = project(first),
      [u, v] = project(last),
      bend = (i % 2 ? 1 : -1) * 0.3,
      path = `M${x},${y} Q${(x + u) / 2 + (v - y) * bend},${(y + v) / 2 - (u - x) * bend} ${u},${v}`;
    return (
      <g key={a + b}>
        <path
          className={animate ? "route moving" : "route"}
          d={path}
          fill="none"
          stroke={[a, b].includes(selected) ? "#ecc67e" : "#76adcc"}
        />
        {animate && <TradeParticle path={path} index={i} />}
      </g>
    );
  });
}
