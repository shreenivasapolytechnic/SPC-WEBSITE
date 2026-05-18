import PageLayout from "@/components/PageLayout";
import { Briefcase, TrendingUp, Building, Users } from "lucide-react";

const recruiters = ["TCS", "Infosys", "Wipro", "HCL", "L&T", "Ashok Leyland", "TVS Motors", "Hyundai", "Saint-Gobain", "Schneider Electric", "Bosch", "Titan"];

const Placement = () => (
  <PageLayout title="Placement" subtitle="Training & Placement Cell">
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {[
        { icon: Users, label: "Students Placed (2024)", value: "450+" },
        { icon: Briefcase, label: "Companies Visited", value: "80+" },
        { icon: TrendingUp, label: "Highest Package", value: "₹6.5 LPA" },
        { icon: Building, label: "Average Package", value: "₹3.2 LPA" },
      ].map(({ icon: Icon, label, value }) => (
        <div key={label} className="bg-card border border-border rounded-lg p-6 text-center">
          <Icon className="w-8 h-8 mx-auto mb-2 text-accent" />
          <p className="text-2xl font-bold text-foreground font-heading">{value}</p>
          <p className="text-muted-foreground text-sm font-sans">{label}</p>
        </div>
      ))}
    </div>
    <h2 className="text-2xl font-bold text-foreground mb-6 font-heading">Our Recruiters</h2>
    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4 mb-12">
      {recruiters.map((r) => (
        <div key={r} className="bg-card border border-border rounded-lg p-4 flex items-center justify-center h-20 hover:border-accent/30 transition-colors">
          <span className="font-semibold text-foreground font-sans text-sm text-center">{r}</span>
        </div>
      ))}
    </div>
  </PageLayout>
);

export default Placement;
