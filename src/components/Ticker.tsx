const announcements = [
  "📢 AICTE Approved Polytechnic College",
  "🎓 Committed to Excellence in Technical Education",
  "🎯 Industry-Ready Diploma Programmes",
  "📰 Nationally Recognized Institution",
  "🏅 Outstanding Placement Record",
];

const Ticker = () => {
  return (
    <div className="bg-accent overflow-hidden py-2 mt-16 md:mt-20">
      <div className="ticker-scroll flex whitespace-nowrap">
        {[...announcements, ...announcements].map((item, i) => (
          <span
            key={i}
            className="inline-block px-8 text-sm font-medium text-accent-foreground font-sans"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
