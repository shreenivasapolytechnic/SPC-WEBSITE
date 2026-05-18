import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 15000, suffix: "+", label: "Students Placed" },
  { value: 300, suffix: "+", label: "Professors" },
  { value: 25, suffix: "", label: "Programmes" },
  { value: 20000, suffix: "+", label: "Graduates" },
  { value: 350, suffix: "+", label: "Patents" },
  { value: 2000, suffix: "+", label: "Publications" },
];

const useCountUp = (end: number, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);
  return count;
};

const StatItem = ({ value, suffix, label, inView }: { value: number; suffix: string; label: string; inView: boolean }) => {
  const count = useCountUp(value, 2000, inView);
  return (
    <div className="text-center px-4">
      <div className="stat-counter">
        {count.toLocaleString()}{suffix}
      </div>
      <p className="mt-2 text-sm text-gold-light/70 font-sans tracking-wide">{label}</p>
    </div>
  );
};

const StatsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="navy-gradient py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
