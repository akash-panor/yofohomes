import { SiteImage } from "@/components/site-image";

const interiorShots = [
  { img: "/media/interior-living.jpg", label: "Living room, styled by YoFo" },
  { img: "/media/interior-bedroom.jpg", label: "Bedroom, move-in ready" },
  { img: "/media/interior-kitchen.jpg", label: "Kitchen, fully fitted" },
];

export function HowItWorks() {
  return (
    <section className="v2-sec" id="interiors">
      <div className="v2-wrap">
        <div className="v2-head rv">
          <p className="eyebrow">Premium Interiors &amp; Styling</p>
          <h2>
            Styled to earn <em>a better rent.</em>
          </h2>
          <p className="sec-sub" style={{ maxWidth: "56ch" }}>
            Furnished, styled homes attract better tenants and justify better rent. A look at
            YoFo-managed interiors.
          </p>
        </div>
        <div className="v2-shots rv">
          {interiorShots.map((shot) => (
            <figure key={shot.img}>
              <SiteImage src={shot.img} alt={shot.label} sizes="(max-width: 900px) 100vw, 33vw" />
              <figcaption>{shot.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
