// Equirectangular projection, standard parallel 19 degrees north.
export const project = ({ latitude, longitude }) => [
  (longitude - 90) * 22 * Math.cos((19 * Math.PI) / 180) + 32,
  (29.5 - latitude) * 22 + 8,
];
