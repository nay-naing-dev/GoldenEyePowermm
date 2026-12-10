export default function TradeParticle({ path, index }) {
  return (
    <circle r="2.4" fill="#fff0b5">
      <animateMotion
        path={path}
        dur={5 + index * 0.4 + "s"}
        begin={-index * 1.7 + "s"}
        repeatCount="indefinite"
      />
    </circle>
  );
}
