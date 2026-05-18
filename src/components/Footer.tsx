import { MapPin, Phone, Mail, Facebook, Twitter, Youtube, Instagram } from "lucide-react";
import collegeLogo from "@/assets/college-logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="navy-gradient text-gold-light/80 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={collegeLogo} alt="Logo" className="h-12 w-auto" />
              <div>
              <p className="font-bold text-gold font-sans">SPC</p>
                <p className="text-xs font-sans">Polytechnic College</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed font-sans">
              Shreenivasa Polytechnic College. Committed to excellence in technical education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-bold mb-4 text-sm uppercase tracking-wider font-sans">Quick Links</h4>
            {["About Us", "Academics", "Admissions","Placement", "Student Life"].map((l) => (
              <a key={l} href="#" className="block text-sm py-1 hover:text-gold transition-colors font-sans">{l}</a>
            ))}
          </div>
          {/* Facilities */}
         <div>
  <h4 className="text-gold font-bold mb-4 text-sm uppercase tracking-wider font-sans">
    Facilities
  </h4>

  {["Hostel", "Library", "Sports", "Transport"].map((l) => (
    <p
      key={l}
      className="block text-sm py-1 font-sans"
    >
      {l}
    </p>
  ))}
</div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-bold mb-4 text-sm uppercase tracking-wider font-sans">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm font-sans">
                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <span>B. Pallipatti (Po), Bommidi, Pappireddipatti-Tk, Dharmapuri-Dt - 635301, Tamil Nadu</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-sans">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>04346-245159 / 94425 13159</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-sans">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>shreenivasapolytechnic@gmail.com</span>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/25 transition-colors">
                  <Icon className="w-4 h-4 text-gold" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gold/20 pt-6 text-center text-xs text-gold-light/50 font-sans">
          © 2025 Shreenivasa Polytechnic College. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
