import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";


const sections = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "why", label: "Why Us" },
  { id: "alerts", label: "Alerts" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [active, setActive] = useState("home");

  // Smooth scroll
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Active section tracking
  useEffect(() => {
    const onScroll = () => {
      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (!el) return;

        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(sec.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-dark/90 dark:bg-slate-900 text-white backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">
        <h2 className="text-xl font-bold cursor-pointer"
            onClick={() => handleScroll("home")}>
          SmartCity
        </h2>

        <ul className="hidden md:flex gap-8 font-medium">
          {sections.map((sec) => (
            <li
              key={sec.id}
              onClick={() => handleScroll(sec.id)}
              className={`cursor-pointer transition ${
                active === sec.id
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "hover:text-blue-300"
              }`}
            >
              {sec.label}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
  <button className="bg-primary px-5 py-2 rounded-lg hover:scale-105 transition">
    Get Started
  </button>
  <ThemeToggle />
</div>

      </div>
    </nav>
  );
}

export default Navbar;
