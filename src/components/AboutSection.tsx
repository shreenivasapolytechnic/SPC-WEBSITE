import campusTour from "@/assets/campus-tour.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-accent font-semibold uppercase tracking-widest text-sm mb-2 font-sans">
              Welcome to
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              SPC
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 font-sans">
              Shreenivasa Polytechnic College is one of the premier technical institutions
              dedicated to providing quality diploma education. Since its establishment,
              the Institution has marched towards excellence through its remarkable
              achievements in the field of Technical Education.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 font-sans">
              The college offers a range of diploma programmes with industry-aligned
              curriculum, state-of-the-art laboratories, and experienced faculty members.
              SPC is committed to nurturing skilled professionals who are ready to
              contribute to the industry and society.
            </p>
          </div>
          <div className="relative">
            {/* <img
              src={campusTour}
              alt="Campus Library"
              className="rounded-lg shadow-2xl w-full"
              loading="lazy"
              width={1280}
              height={720}
            /> */}
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-xl hidden md:block">
              <p className="stat-counter text-3xl">25+</p>
              <p className="text-sm text-gold-light/70 font-sans">Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
