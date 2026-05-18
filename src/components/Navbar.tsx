import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import collegeLogo from "@/assets/college-logo.png";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";

const THEME_KEY = "spc-theme";
const applyTheme = (t: string) => {
  const root = document.documentElement;
  root.classList.remove("theme-warm-sand", "theme-minimal-indigo");
  if (t === "warm-sand") root.classList.add("theme-warm-sand");
  if (t === "minimal-indigo") root.classList.add("theme-minimal-indigo");
};

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about/institution",
    children: [
      { label: "Institution", href: "/about/institution" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "Achievements", href: "/about/achievements" },
      { label: "Leadership", href: "/about/leadership" },
    ],
  },
  {
    label: "Academics",
    href: "/academics/departments",
    children: [
      { label: "Departments", href: "/academics/departments" },
      { label: "Programmes", href: "/academics/programmes" },
      { label: "Curriculum", href: "/academics/curriculum" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions/ug",
    children: [
      { label: "UG Admissions", href: "/admissions/ug" },
      { label: "PG Admissions", href: "/admissions/pg" },
    ],
  },
  { label: "Placement", href: "/placement" },
  { label: "Student Life", href: "/student-life" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [theme, setTheme] = useState<string>("default");

  useEffect(() => {
    const saved = window.localStorage.getItem(THEME_KEY);
    const next =
      saved === "warm-sand" || saved === "minimal-indigo" ? saved : "default";
    setTheme(next);
    applyTheme(next);
  }, []);

  const onSelectTheme = (next: string) => {
    const t = next === "warm-sand" || next === "minimal-indigo" ? next : "default";
    setTheme(t);
    applyTheme(t);
    window.localStorage.setItem(THEME_KEY, t);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-gold/20">

      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        <Link to="/" className="flex items-center gap-3">

          <div className="hidden sm:block">
            <img src={collegeLogo} alt="SPC Logo" className="h-10 md:h-14 w-auto" />
          </div>
          <div className="sm:hidden">
            <img src={collegeLogo} alt="SPC Logo" className="h-9 w-auto" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm md:text-base font-semibold text-primary-foreground leading-tight font-sans">
              Shreenivasa
            </p>
            <p className="text-sm md:text-base font-semibold text-primary-foreground leading-tight font-sans">
              Polytechnic College
            </p>
            <p className="text-[10px] text-gold-light font-sans">
              Committed to Excellence in Technical Education
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">

          {navItems.map((item) => {
            const isActiveParent = item.children?.some((child) => location.pathname === child.href) ?? false;
            const isActiveSelf = location.pathname === item.href;
            const active = isActiveSelf || isActiveParent;

            return (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.href}
                  aria-haspopup={item.children ? "menu" : undefined}
                  aria-expanded={item.children ? openDropdown === item.label : undefined}
                  className={`flex items-center gap-1 px-3 py-2 text-sm transition-colors font-sans ${
                    active
                      ? "text-primary-foreground"
                      : "text-primary-foreground/80 hover:text-primary-foreground"
                  }`}
                  onFocus={() => item.children && setOpenDropdown(item.label)}
                  onBlur={(e) => {
                    if (!item.children) return;
                    const next = e.relatedTarget as HTMLElement | null;
                    if (!next) setOpenDropdown(null);
                  }}
                  onKeyDown={(e) => {
                    if (!item.children) return;
                    if (e.key === "Escape") setOpenDropdown(null);
                  }}
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3" />}
                </Link>

                {item.children && openDropdown === item.label && (
                  <div
                    role="menu"
                    aria-label={`${item.label} submenu`}
                    tabIndex={-1}
                    className="absolute top-full left-0 bg-primary border border-gold/20 rounded-md shadow-xl min-w-[200px] py-2"
                  >
                    {item.children.map((child) => {
                      const childActive = location.pathname === child.href;
                      return (
                        <Link
                          key={child.label}
                          to={child.href}
                          role="menuitem"
                          className={`block px-4 py-2 text-sm transition-colors font-sans ${
                            childActive
                              ? "text-primary-foreground bg-navy-light"
                              : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-navy-light"
                          }`}
                          onFocus={() => setOpenDropdown(item.label)}
                          onKeyDown={(e) => {
                            if (e.key === "Escape") setOpenDropdown(null);
                          }}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>


        <div className="hidden md:flex items-center">
          <ThemeSwitch value={theme} onChange={onSelectTheme} />
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-primary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>


      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-primary border-t border-gold/20 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.label}>
              <Link
                to={item.href}
                className="block px-6 py-3 text-sm text-primary-foreground/80 hover:text-primary-foreground border-b border-gold/10 font-sans"
                onClick={() => !item.children && setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {item.children && item.children.map((child) => (
                <Link
                  key={child.label}
                  to={child.href}
                  className="block px-10 py-2 text-xs text-primary-foreground/60 hover:text-primary-foreground border-b border-gold/5 font-sans"
                  onClick={() => setMobileOpen(false)}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
