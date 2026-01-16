import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 2, suffix: "M+", label: "Citizens Served" },
  { value: 150, suffix: "+", label: "Smart Sensors" },
  { value: 99.9, suffix: "%", label: "System Uptime" },
  { value: 24, suffix: "/7", label: "Monitoring" },
];

function Stats() {
  const containerRef = useRef(null);
  const valueRefs = useRef([]);

  useEffect(() => {
    valueRefs.current.forEach((el, i) => {
      const stat = stats[i];

      gsap.fromTo(
        el,
        { innerText: 0 },
        {
          innerText: stat.value,
          duration: 1.5,
          ease: "power3.out",
          snap: { innerText: 0.1 },
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate: function () {
            el.innerText =
              stat.value % 1 === 0
                ? Math.floor(el.innerText) + stat.suffix
                : parseFloat(el.innerText).toFixed(1) + stat.suffix;
          },
        }
      );
    });
  }, []);

  return (
    <section className="py-24 bg-dark text-white">
      <div ref={containerRef} className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i}>
              <h3
                ref={(el) => (valueRefs.current[i] = el)}
                className="text-4xl font-bold text-blue-400"
              >
                0{s.suffix}
              </h3>
              <p className="mt-2 text-sm opacity-80">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
