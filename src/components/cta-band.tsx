import { SiteImage } from "@/components/site-image";

const stories = [
  {
    quote:
      "YoFo Homes has been a great partner in property rental, providing quality tenants and streamlining the process. They also helped set up my apartment with essentials like beds and AC, saving me time. Their dedicated team and single point of contact are always available via WhatsApp.",
    name: "Ajit Sen",
    role: "Business Owner · Property Owner, Whitefield",
    img: "/media/avatar-1.jpg",
  },
  {
    quote:
      "YoFo Homes makes renting effortless, providing fully furnished homes, professional housekeeping, and a great community. Their efficient team handles everything, ensuring happy tenants and peace of mind for owners.",
    name: "Nishanth & Swathi",
    role: "IT Professionals · Property Owners, Thanisandra",
    img: "/media/avatar-2.jpg",
  },
  {
    quote:
      "The 3-month upfront deposit hit my account on signing day itself. Rent has arrived on schedule every month since, and the deposit earnings through BHuME Pay are a genuine bonus I never expected from a rental.",
    name: "Dr. Meera Rao",
    role: "Doctor · Property Owner, Whitefield",
    img: "/media/avatar-3.jpg",
  },
  {
    quote:
      "As a tenant, the deposit financing plan let me move into a home I loved without draining my savings. Maintenance requests get resolved fast, and everything is documented clearly.",
    name: "Karthik V.",
    role: "Software Engineer · Tenant, Rajajinagar",
    img: "/media/avatar-4.jpg",
  },
  {
    quote:
      "I manage my Bengaluru property entirely from Dubai. The dashboard shows rent, earnings and inspections in one place, and the assured rental structure means a vacant month is not my problem anymore.",
    name: "Rohan Deshpande",
    role: "NRI Investor · Property Owner, Hennur",
    img: "/media/avatar-5.jpg",
  },
  {
    quote:
      "Moving cities for work was stressful enough. YoFo matched me to a verified, furnished home in days, the agreement was clean, and the support team actually answers. It felt like a hotel, not a hunt.",
    name: "Ananya Sharma",
    role: "Marketing Lead · Tenant, Indiranagar",
    img: "/media/avatar-6.jpg",
  },
];

export function CtaBand() {
  return (
    <section className="v2-sec" id="stories">
      <div className="v2-wrap">
        <div className="v2-head center rv">
          <p className="eyebrow">Owners &amp; Tenants, In Their Words</p>
          <h2>
            Trusted with homes. <em>Proven in words.</em>
          </h2>
        </div>
        <div className="v2-stories rv">
          {stories.map((story) => (
            <figure key={story.name} className="v2-story-card">
              <span className="q" aria-hidden="true">
                “
              </span>
              <blockquote>{story.quote}</blockquote>
              <figcaption>
                <SiteImage className="av" src={story.img} alt={story.name} sizes="104px" />
                <div>
                  <b>{story.name}</b>
                  <span>{story.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
