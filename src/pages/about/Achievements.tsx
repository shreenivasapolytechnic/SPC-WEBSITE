import PageLayout from "@/components/PageLayout";
import { Trophy, Award, Medal } from "lucide-react";

const achievements = [
  { year: "2024", title: "Best Polytechnic Award", desc: "Awarded by State Technical Education Board for academic excellence." },
  { year: "2023", title: "NBA Accreditation", desc: "Three departments received NBA accreditation for 3 years." },
  { year: "2023", title: "Smart India Hackathon Winners", desc: "Student team won first prize at SIH Grand Finale." },
  { year: "2022", title: "100% Placement Record", desc: "Mechanical Engineering department achieved 100% placement." },
  { year: "2022", title: "Research Grant", desc: "₹25 Lakhs research grant from DST for renewable energy project." },
  { year: "2021", title: "International Conference", desc: "Successfully hosted international conference with 500+ participants." },
];

const Achievements = () => (
  <PageLayout title="Achievements" subtitle="Our Milestones & Accomplishments">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      {[
        { icon: Trophy, label: "Awards Won", value: "50+" },
        { icon: Award, label: "Patents Filed", value: "12" },
        { icon: Medal, label: "Competition Wins", value: "200+" },
      ].map(({ icon: Icon, label, value }) => (
        <div key={label} className="bg-primary text-primary-foreground rounded-lg p-6 text-center">
          <Icon className="w-10 h-10 mx-auto mb-3 text-accent" />
          <p className="text-3xl font-bold font-heading">{value}</p>
          <p className="text-primary-foreground/70 font-sans">{label}</p>
        </div>
      ))}
    </div>
    <h2 className="text-2xl font-bold text-foreground mb-6 font-heading">Recent Achievements</h2>
    <div className="space-y-4">
      {achievements.map((a, i) => (
        <div key={i} className="bg-card border border-border rounded-lg p-6 flex gap-4">
          <div className="bg-accent/10 text-accent font-bold rounded-md px-3 py-1 h-fit font-sans">{a.year}</div>
          <div>
            <h3 className="font-bold text-card-foreground font-heading">{a.title}</h3>
            <p className="text-muted-foreground text-sm font-sans">{a.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </PageLayout>
);

export default Achievements;
