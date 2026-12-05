
const team = [
  { name: "Awais Sarfraz", role: "Founder & Lead E-Commerce Consultant" },
  { name: "Talha", role: "Senior E-Commerce Mentor" },
  { name: "Fakhir", role: "Assistant E-Commerce Mentor" },
  { name: "Moaz", role: "Amazon Marketplace Expert" },
  { name: "Noor", role: "eBay Marketplace Expert" },
  { name: "Aqib", role: "eBay Marketplace Expert" },
  { name: "Huzaifa", role: "Client Communications Manager" },
  { name: "Syed Ubaid", role: "Social Media Manager" },
  { name: "Maher Nasir", role: "Multi-Platform E-Commerce Expert" },
];

function TeamItem({ name, role }: { name: string; role: string }) {
  return (
    <div className="team-marquee-item">
      <span className="team-marquee-name">{name}</span>
      <span className="team-marquee-role">{role}</span>
      <span className="team-marquee-dot">✳</span>
    </div>
  );
}

export default function Team() {
  const firstRow = [...team, ...team];
  const secondRow = [...team].reverse();
  const secondLoop = [...secondRow, ...secondRow];

  return (
    <section id="team" className="team-section">
      <div className="team-heading">
        <span className="team-eyebrow">EWA / THE PEOPLE</span>
        <h2>
          Meet the people
          <br />
          <span>behind the progress.</span>
        </h2>
        <p>
          A team of passionate minds helping businesses build,
          grow and succeed in the e-commerce world.
        </p>
      </div>

      <div className="team-marquee-wrap">
        <div className="team-marquee-track team-marquee-left">
          {firstRow.map((member, index) => (
            <TeamItem
              key={`first-${index}`}
              name={member.name}
              role={member.role}
            />
          ))}
        </div>
      </div>

      <div className="team-marquee-wrap team-marquee-second">
        <div className="team-marquee-track team-marquee-right">
          {secondLoop.map((member, index) => (
            <TeamItem
              key={`second-${index}`}
              name={member.name}
              role={member.role}
            />
          ))}
        </div>
      </div>

      <div className="team-bottom">
        <span>ONE TEAM. ONE VISION.</span>
        <span>BUILT TO MAKE AN IMPACT ↗</span>
      </div>
    </section>
  );
}
