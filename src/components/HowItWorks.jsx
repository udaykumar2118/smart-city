import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    step: "01",
    title: "Data Collection",
    desc: "Sensors & IoT devices collect city data",
  },
  {
    step: "02",
    title: "AI Processing",
    desc: "AI analyzes patterns and predicts issues",
  },
  {
    step: "03",
    title: "Smart Actions",
    desc: "Authorities take data-driven actions",
  },
];

function HowItWorks() {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll(".step-card");
    const stepsNum = containerRef.current.querySelectorAll(".step-num");
    const line = containerRef.current.querySelector(".timeline-line");

    // Cards animation
    gsap.fromTo(
      cards,
      { y: 70, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    // Step number glow
    gsap.fromTo(
      stepsNum,
      { boxShadow: "0 0 0 rgba(59,130,246,0)" },
      {
        boxShadow: "0 0 25px rgba(59,130,246,0.7)",
        stagger: 0.3,
        duration: 0.6,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      }
    );

    // Timeline line grow
    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top",
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section className="py-28 bg-slate-100 dark:bg-slate-900">
      <div
        ref={containerRef}
        className="relative max-w-6xl mx-auto px-6"
      >
        <h2 className="text-4xl font-bold text-center mb-20 text-slate-900 dark:text-white">
          How SmartCity Works
        </h2>

        {/* Timeline Line */}
        <div className="hidden md:block timeline-line absolute left-1/2 top-36 w-1 h-[60%]
                        bg-blue-500/40 dark:bg-blue-400/40" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {steps.map((s, i) => (
            <div
              key={i}
              className="step-card bg-white dark:bg-slate-800
                         p-8 rounded-xl shadow
                         hover:-translate-y-3 hover:shadow-xl transition
                         text-center relative z-10"
            >
              <div
                className="step-num w-14 h-14 mx-auto mb-6 rounded-full
                           bg-blue-600 text-white
                           flex items-center justify-center
                           text-xl font-bold"
              >
                {s.step}
              </div>

              <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
                {s.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-300">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
