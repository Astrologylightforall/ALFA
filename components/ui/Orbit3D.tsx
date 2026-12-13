/** Decorative 3D gyroscope: three tilted rings spin around a glowing core. Pure CSS 3D, no images, no JS. */
export default function Orbit3D({ className = "" }: { className?: string }) {
  return (
    <div className={`orbit3d ${className}`} aria-hidden="true">
      <div className="orbit3d-scene">
        <span className="orbit3d-ring r1" />
        <span className="orbit3d-ring r2" />
        <span className="orbit3d-ring r3" />
        <span className="orbit3d-core" />
        <span className="orbit3d-planet p1" />
        <span className="orbit3d-planet p2" />
      </div>
    </div>
  );
}
