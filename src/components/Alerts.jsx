import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const alerts = [
  { text: "Road maintenance on Outer Ring Road", type: "warning" },
  { text: "Heavy rainfall expected today", type: "info" },
  { text: "Power shutdown from 2:00 PM – 4:00 PM", type: "danger" },
];

const colors = {
  warning:
    "border-yellow-400 bg-yellow-50 text-yellow-900 dark:bg-yellow-900/30 dark:text-yellow-200",
  info:
    "border-blue-400 bg-blue-50 text-blue-900 dark:bg-blue-900/30 dark:text-blue-200",
  danger:
    "border-red-400 bg-red-50 text-red-900 dark:bg-red-900/30 dark:text-red-200",
};

function Alerts() {
  useEffect(() => {
    gsap.from(".alert-card", {
      scrollTrigger: {
        trigger: "#alerts",
        start: "top 80%",
        once: true,
      },
      x: -80,
      opacity: 0,
      stagger: 0.2,
      duration: 0.6,
      ease: "power3.out",
    });
  }, []);

  return (
    <section id="alerts" className="py-28 bg-slate-100 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-slate-900 dark:text-white">
          Smart Alerts
        </h2>

        <div className="space-y-6">
          {alerts.map((alert, i) => (
            <div
              key={i}
              className={`alert-card border-l-4 p-6 rounded-xl shadow
                          flex items-center gap-3
                          ${colors[alert.type]}`}
            >
              <span className="text-xl">⚠️</span>
              <span>{alert.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Alerts;
