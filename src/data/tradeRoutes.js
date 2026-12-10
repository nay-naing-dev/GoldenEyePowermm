import { locations } from "./locations";
export const networkConfig = {
  mode: "hub-and-spoke",
  hub: "location-1",
  pairs: [],
};
export function routePairs(config = networkConfig) {
  const ids = locations.map((l) => l.id);
  if (config.mode === "custom") return config.pairs;
  if (config.mode === "all-to-all")
    return ids.flatMap((id, i) => ids.slice(i + 1).map((other) => [id, other]));
  return ids.filter((id) => id !== config.hub).map((id) => [config.hub, id]);
}
