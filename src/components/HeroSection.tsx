import heroBg from "@/assets/hero-campus.jpg";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center">
      {/* <img
        src={heroBg}
        alt="SPC Campus"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      /> */}
      <div className="hero-gradient absolute inset-0" />

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <p className="text-gold font-semibold tracking-widest uppercase text-sm mb-4 animate-fade-in-up font-sans">
            25 Years of Excellence
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gold mb-4 animate-fade-in-up leading-tight">
            SPC
          </h1>
          <p className="text-2xl md:text-4xl font-light text-gold-light/90 mb-8 animate-fade-in-up-delay">
            Technology Education
            <br />
            for a Better Future
          </p>

          <div className="flex flex-wrap gap-4 mb-10 animate-fade-in-up-delay-2">
            <div className="flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-2">
              <Award className="w-5 h-5 text-gold" />
              <span className="text-sm text-gold-light font-sans">AICTE Approved</span>
            </div>
            <div className="flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-2">
              <BookOpen className="w-5 h-5 text-gold" />
              <span className="text-sm text-gold-light font-sans">Diploma Programmes</span>
            </div>
            <div className="flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-2">
              <GraduationCap className="w-5 h-5 text-gold" />
              <span className="text-sm text-gold-light font-sans">Nationally Recognized</span>
            </div>
          </div>

          <p className="text-gold/70 text-sm tracking-wider font-sans">Shreenivasa Polytechnic College</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
