import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Uday Kumar",
    role: "City Administrator",
    text: "SmartCity transformed how we manage city operations by enabling real-time monitoring and faster decision-making.",
  },
  {
    name: "Ravi Sharma",
    role: "Citizen",
    text: "Real-time alerts help me plan my daily commute better and avoid traffic delays.",
  },
];

function Testimonials() {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll(".testimonial-card");

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      className="py-28
                 bg-gradient-to-b from-slate-100 to-white
                 dark:from-slate-900 dark:to-slate-950"
    >
      <div ref={containerRef} className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900 dark:text-white">
          What People Say
        </h2>

        <p className="text-center max-w-2xl mx-auto mb-16
                      text-slate-600 dark:text-slate-400">
          Trusted by city leaders and citizens to build smarter, safer,
          and more connected cities.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="testimonial-card
                         bg-white/90 dark:bg-slate-800/80
                         backdrop-blur
                         p-8 rounded-2xl
                         shadow-lg dark:shadow-black/30
                         border border-slate-200 dark:border-slate-700
                         hover:-translate-y-3 hover:shadow-2xl
                         transition"
            >
              {/* Quote */}
              <p className="italic mb-6
                            text-slate-700 dark:text-slate-200">
                “{r.text}”
              </p>

              {/* Divider */}
              <div className="w-12 h-1 bg-blue-500 mb-6 rounded" />

              {/* User */}
              <h4 className="font-semibold text-slate-900 dark:text-white">
                {r.name}
              </h4>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {r.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
