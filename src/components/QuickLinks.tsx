import { Link } from "react-router-dom";
import {
  GraduationCap, Building2,
  Users, Briefcase, Lightbulb
} from "lucide-react";

const links = [
  { icon: Lightbulb, label: "Entrepreneurship Cell", href: "#" },
  { icon: Building2, label: "Departments", href: "/academics/departments" },
  { icon: GraduationCap, label: "Cut-Off Marks", href: "/admissions/cutoff" },
  { icon: Briefcase, label: "Recruiters", href: "/placement" },
  { icon: Users, label: "Institution", href: "/about/institution" },
];

const QuickLinks = () => {
  return (
    <section className="section-alt py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="group flex flex-col items-center gap-3 p-6 bg-card rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-border"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <link.icon className="w-7 h-7 text-accent" />
              </div>
              <span className="text-sm font-medium text-card-foreground text-center font-sans">
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;
