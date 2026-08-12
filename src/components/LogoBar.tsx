const LOGOS = ["Mokobara", "YourBasil", "HealthFab"];

export default function LogoBar() {
  return (
    <div className="v4-sec--strip v4-logostrip">
      <span className="eyebrow">Scaling with Reparo</span>
      {LOGOS.map((l) => (
        <span key={l} style={{ fontSize: 18, fontWeight: 500, letterSpacing: -0.3, opacity: 0.6 }}>
          {l}
        </span>
      ))}
    </div>
  );
}
