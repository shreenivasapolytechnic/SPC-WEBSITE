import PageLayout from "@/components/PageLayout";
import { CheckCircle, FileText, GraduationCap, Layers } from "lucide-react";

const PGAdmissions = () => {
  return (
    <PageLayout title="PG Admissions" subtitle="Lateral Entry & Advanced Programmes">
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4 font-heading">
            Lateral Entry Admissions
          </h2>

          <p className="text-muted-foreground font-sans mb-6">
            SPC offers lateral entry admission directly into the second year (3rd
            semester) of diploma programmes for ITI certificate holders and 12th
            pass students with science subjects.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="rounded-lg border border-gold/20 bg-primary/30 p-4">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-foreground">Direct entry</p>
                  <p className="text-sm text-muted-foreground font-sans">
                    Into 2nd year (3rd semester)
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-gold/20 bg-primary/30 p-4">
              <div className="flex items-start gap-3">
                <Layers className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-foreground">Multiple pathways</p>
                  <p className="text-sm text-muted-foreground font-sans">
                    ITI &amp; 12th (Science)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-lg font-bold text-foreground mb-3 font-heading">
            Eligibility
          </h3>
          <ul className="space-y-3 text-muted-foreground font-sans">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              ITI Certificate (2-year) in relevant trade
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              12th Pass with Physics, Chemistry &amp; Mathematics
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              Minimum 45% aggregate marks
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold text-foreground mb-3 font-heading">
            Required Documents
          </h3>
          <ul className="space-y-3 text-muted-foreground font-sans mb-6">
            <li className="flex items-start gap-2">
              <FileText className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              ITI / 12th Mark Sheets (as applicable) &amp; Transfer Certificate
            </li>
            <li className="flex items-start gap-2">
              <FileText className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              Community Certificate (if applicable)
            </li>
            <li className="flex items-start gap-2">
              <FileText className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              Passport size photographs (4 copies)
            </li>
            <li className="flex items-start gap-2">
              <FileText className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              Aadhaar Card copy
            </li>
          </ul>

          <h3 className="text-lg font-bold text-foreground mb-3 font-heading">
            Available Programmes
          </h3>
          <ul className="space-y-3 text-muted-foreground font-sans">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              Diploma in Mechanical Engineering
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              Diploma in Computer Science &amp; Engineering
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              Diploma in Electrical &amp; Electronics Engineering
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
              Diploma in AutoMobile Engineering
            </li>
          </ul>
        </div>
      </div>
    </PageLayout>
  );
};

export default PGAdmissions;

