import PageLayout from "@/components/PageLayout";

const semesters = [
  { sem: "Semester I", subjects: ["Engineering Mathematics I", "Engineering Physics", "Engineering Chemistry", "Engineering Drawing", "Workshop Practice", "Communication Skills"] },
  { sem: "Semester II", subjects: ["Engineering Mathematics II", "Applied Physics", "Applied Chemistry", "Computer Fundamentals", "Environmental Studies", "Basic Electrical Engineering"] },
  { sem: "Semester III", subjects: ["Core Subject 1", "Core Subject 2", "Allied Subject 1", "Lab Practice I", "Seminar", "Professional Ethics"] },
  { sem: "Semester IV", subjects: ["Core Subject 3", "Core Subject 4", "Allied Subject 2", "Lab Practice II", "Mini Project", "Aptitude & Reasoning"] },
  { sem: "Semester V", subjects: ["Elective I", "Core Subject 5", "Core Subject 6", "Lab Practice III", "Industrial Training", "Project Phase I"] },
  { sem: "Semester VI", subjects: ["Elective II", "Core Subject 7", "Lab Practice IV", "Project Phase II", "Comprehensive Viva", "Internship"] },
];

const Curriculum = () => (
  <PageLayout title="Curriculum" subtitle="Academic Structure & Syllabus">
    <div className="mb-8">
      <p className="text-muted-foreground font-sans">
        The curriculum follows the State Board of Technical Education framework with regular updates incorporating industry requirements and emerging technologies. Each programme spans 6 semesters across 3 years.
      </p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {semesters.map((s) => (
        <div key={s.sem} className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="bg-primary px-4 py-3">
            <h3 className="font-bold text-primary-foreground font-heading">{s.sem}</h3>
          </div>
          <div className="p-4">
            <ul className="space-y-2">
              {s.subjects.map((sub) => (
                <li key={sub} className="text-sm text-muted-foreground font-sans flex items-start gap-2">
                  <span className="text-accent mt-1">•</span> {sub}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </PageLayout>
);

export default Curriculum;
