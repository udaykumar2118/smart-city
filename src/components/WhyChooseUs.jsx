import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "Real-time Monitoring",
    desc: "24/7 monitoring of city infrastructure and services",
    icon: "📡",
  },
  {
    title: "AI-powered Insights",
    desc: "Predictive analytics for smarter decisions",
    icon: "🤖",
  },
  {
    title: "Citizen-Centric Design",
    desc: "Services designed for better citizen experience",
    icon: "🏙️",
  },
  {
    title: "Secure & Reliable",
    desc: "Enterprise-grade security & high availability",
    icon: "🔒",
  },
];

function WhyChooseUs() {
  useEffect(() => {
    gsap.fromTo(
      ".why-card",
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#why",
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section id="why" className="py-28 bg-white dark:bg-slate-800 dark:text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* ✅ SECTION HEADING */}
        <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
          Why Choose SmartCity?
        </h2>

        {/* ✅ CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="why-card bg-white p-8 rounded-2xl shadow-lg
                         hover:-translate-y-3 hover:shadow-2xl transition"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-slate-900">
                {f.title}
              </h3>
              <p className="text-slate-600 text-sm">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
