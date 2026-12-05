
const items = [
  { accent: "20+", text: "Professional Mentors" },
  { accent: "150K+", text: "Students Worldwide" },
  { accent: "Learn.", text: "Build. Earn Online." },
];

export default function StatsMarquee() {
  return (
    <section className="stats-strip">
      <div className="stats-strip-track">
        {[...items, ...items].map((item, index) => (
          <div className="stats-strip-item" key={index}>
            <p>
              <span>{item.accent}</span> {item.text}
            </p>
            <span className="stats-strip-separator">•</span>
          </div>
        ))}
      </div>
    </section>
  );
}
