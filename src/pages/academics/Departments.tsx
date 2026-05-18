import PageLayout from "@/components/PageLayout";
import { Link } from "react-router-dom";
import { Cpu, Wrench, Zap, Monitor, Cog, ArrowRight } from "lucide-react";

const departments = [
  { name: "Diploma in Mechanical Engineering", icon: Cog, code: "MECH", intake: 60, hod: "Prof. K.S. Suresh Kumar", link: "/academics/departments/mech" },
  { name: "Diploma in Automobile Engineering", icon: Wrench, code: "AUTO", intake: 60, hod: "Prof. A. Selvam", link: "/academics/departments/auto" },
  { name: "Diploma in Electrical and Electronics Engineering", icon: Zap, code: "EEE", intake: 60, hod: "Prof. V. Rajan", link: "/academics/departments/eee" },
  { name: "Diploma in Electronics and Communication Engineering", icon: Cpu, code: "ECE", intake: 60, hod: "Dr. S. Meena", link: "/academics/departments/ece" },
  { name: "Diploma in Computer Science and Engineering", icon: Monitor, code: "CSE", intake: 60, hod: "Dr. K. Priya", link: "/academics/departments/cse" },
  { name: "Diploma in Artificial Intelligance and Machine Learning", icon: Monitor, code: "AIML", intake: 60, hod: "Dr. K. Priya", link: "#" },
];

const Departments = () => (
  <PageLayout title="Departments" subtitle="Academic Departments at SPC">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {departments.map((d, i) => (
        <div key={i} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg hover:border-accent/30 transition-all group flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <d.icon className="w-10 h-10 text-accent group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-1 rounded font-sans">{d.code}</span>
          </div>
          <h3 className="font-bold text-card-foreground font-heading mb-3 leading-snug">{d.name}</h3>
          <div className="space-y-1 text-sm text-muted-foreground font-sans mb-4">
            <p>HOD: {d.hod}</p>
            <p>Intake: {d.intake} seats</p>
          </div>
          {d.link !== "#" ? (
            <Link to={d.link} className="mt-auto inline-flex items-center gap-1 text-accent text-sm font-semibold font-sans hover:gap-2 transition-all">
              View Department <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <span className="mt-auto text-xs text-muted-foreground font-sans italic">Details coming soon</span>
          )}
        </div>
      ))}
    </div>
  </PageLayout>
);

export default Departments;
