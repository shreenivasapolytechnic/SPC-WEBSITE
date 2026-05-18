import PageLayout from "@/components/PageLayout";

const leaders = [
  { name: "Dr. R. Shreenivasan", role: "Chairman", desc: "Visionary leader with 30+ years in education. Founded SPC in 2005." },
  { name: "Dr. S. Lakshmi", role: "Principal", desc: "PhD in Mechanical Engineering. 20+ years of academic experience." },
  { name: "Prof. K. Ramesh", role: "Vice Principal", desc: "M.Tech in Computer Science. Leading academic reforms at SPC." },
  { name: "Dr. M. Anitha", role: "Dean - Academics", desc: "PhD in Electronics. Spearheading curriculum development." },
  { name: "Mr. P. Venkatesh", role: "Dean - Student Affairs", desc: "Focused on holistic student development and welfare." },
  { name: "Dr. N. Suresh", role: "Controller of Examinations", desc: "Ensuring transparent and efficient examination processes." },
];

const Leadership = () => (
  <PageLayout title="Leadership" subtitle="Meet Our Leaders">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {leaders.map((l, i) => (
        <div key={i} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
          <div className="bg-primary h-32 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center text-accent text-2xl font-bold font-heading">
              {l.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </div>
          </div>
          <div className="p-6 text-center">
            <h3 className="text-lg font-bold text-card-foreground font-heading">{l.name}</h3>
            <p className="text-accent font-semibold text-sm font-sans mb-2">{l.role}</p>
            <p className="text-muted-foreground text-sm font-sans">{l.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </PageLayout>
);

export default Leadership;
