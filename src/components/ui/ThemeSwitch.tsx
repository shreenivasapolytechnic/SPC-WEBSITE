import { useMemo } from "react";

type ThemeOption = {
  key: string;
  label: string;
};

const OPTIONS: ThemeOption[] = [
  { key: "default", label: "Default" },
  { key: "warm-sand", label: "Warm Sand" },
  { key: "minimal-indigo", label: "Minimal Indigo" },
];

export function ThemeSwitch({
  value,
  onChange,
}: {
  value: string;
  onChange: (key: string) => void;
}) {
  const activeKey = useMemo(() => {
    if (value === "warm-sand" || value === "minimal-indigo" || value === "default") return value;
    return "default";
  }, [value]);

  return (
    <div className="flex items-center gap-2">
      {OPTIONS.map((opt) => {
        const active = opt.key === activeKey;
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChange(opt.key)}
            className={`text-xs md:text-sm px-2 py-1 rounded-md border font-sans transition-colors ${
              active
                ? "border-gold/60 bg-gold/15 text-primary-foreground"
                : "border-gold/20 bg-transparent text-primary-foreground/70 hover:text-primary-foreground hover:bg-navy-light"
            }`}
            aria-pressed={active}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

