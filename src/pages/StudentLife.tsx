import PageLayout from "@/components/PageLayout";
import { Users, Trophy, Music, Dumbbell, Home, Bus } from "lucide-react";

const StudentLife = () => (
  <PageLayout title="Student Life" subtitle="Life at SPC Campus">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      {[
        { icon: Users, title: "Student Clubs", desc: "15+ active clubs including Coding Club, Robotics Club, Literary Society, and Photography Club." },
        { icon: Trophy, title: "Sports", desc: "Cricket, Football, Basketball, Volleyball, Badminton, Table Tennis, and Athletics facilities." },
        { icon: Music, title: "Cultural Events", desc: "Annual cultural fest PRAGATI, inter-departmental competitions, and talent shows." },
        { icon: Home, title: "Hostel", desc: "Separate hostel facilities for boys and girls with 500+ capacity." },
        { icon: Bus, title: "Transport", desc: "College bus service covering 20+ routes across the city and suburbs." },
      ].map(({ icon: Icon, title, desc }) => (
        <div key={title} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
          <Icon className="w-10 h-10 text-accent mb-4" />
          <h3 className="text-lg font-bold text-card-foreground font-heading mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground font-sans">{desc}</p>
        </div>
      ))}
    </div>
  </PageLayout>
);

export default StudentLife;
