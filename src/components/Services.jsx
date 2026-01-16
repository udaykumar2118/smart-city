import { useEffect, useRef, useState, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Lazy SVG Icons */
const WaterIcon = lazy(() => import("./icons/WaterIcon"));
const PowerIcon = lazy(() => import("./icons/PowerIcon"));
const TrafficIcon = lazy(() => import("./icons/TrafficIcon"));
const WasteIcon = lazy(() => import("./icons/WasteIcon"));
const TransportIcon = lazy(() => import("./icons/TransportIcon"));
const EmergencyIcon = lazy(() => import("./icons/EmergencyIcon"));

const services = [
  {
    title: "Water Supply Intelligence",
    desc: "Monitor consumption, detect leakages, and ensure water quality compliance.",
    details:
      "Smart meters and IoT sensors continuously track water usage, detect leaks early, and provide quality insights for sustainable water management.",
    Icon: WaterIcon,
  },
  {
    title: "Smart Energy Management",
    desc: "Optimize electricity distribution with predictive outage analytics.",
    details:
      "AI-powered grid monitoring improves load balancing, reduces outages, and increases energy efficiency across the city.",
    Icon: PowerIcon,
  },
  {
    title: "Traffic Optimization",
    desc: "Reduce congestion using AI-driven traffic flow analysis.",
    details:
      "Real-time traffic data enables adaptive signals, congestion alerts, and route optimization for faster mobility.",
    Icon: TrafficIcon,
  },
  {
    title: "Waste & Sustainability",
    desc: "Automate waste collection with smart bins and analytics.",
    details:
      "Smart bins track fill levels and optimize collection routes to reduce costs and environmental impact.",
    Icon: WasteIcon,
  },
  {
    title: "Public Transport Systems",
    desc: "Live tracking and intelligent scheduling for commuters.",
    details:
      "Real-time GPS data improves punctuality, passenger experience, and transit planning.",
    Icon: TransportIcon,
  },
  {
    title: "Emergency Response",
    desc: "Faster response through centralized alert systems.",
    details:
      "Integrated emergency dashboards enable instant dispatch and real-time incident tracking.",
    Icon: EmergencyIcon,
  },
];

function Services() {
  const containerRef = useRef(null);
  const [activeService, setActiveService] = useState(null);

  /* Scroll animation */
  useEffect(() => {
    const cards = containerRef.current.querySelectorAll(".service-card");

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  /* Hover tilt */
  const handleMouseMove = (e, card) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y / rect.height - 0.5) * 10;
    const rotateY = (x / rect.width - 0.5) * 10;

    gsap.to(card, {
      rotateX,
      rotateY,
      scale: 1.03,
      duration: 0.3,
    });
  };

  const resetTilt = (card) => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.3,
    });
  };

  return (
    <section id="services" className="py-28 bg-slate-100 dark:bg-slate-900">
      <div ref={containerRef} className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4 text-slate-900 dark:text-white">
          Smart City Services
        </h2>

        <p className="text-center max-w-3xl mx-auto mb-16 text-slate-600 dark:text-slate-300">
          A unified platform delivering intelligent, data-driven city
          operations at scale.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <div
              key={i}
              onClick={() => setActiveService(service)}
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => resetTilt(e.currentTarget)}
              className="service-card cursor-pointer
                         backdrop-blur-xl bg-white/70 dark:bg-white/5
                         border border-white/20 rounded-2xl p-8 shadow-lg
                         hover:shadow-2xl transition-transform"
            >
              <Suspense fallback={<div className="h-8" />}>
                <service.Icon />
              </Suspense>

              <h3 className="text-xl font-semibold mt-6 mb-3 text-slate-900 dark:text-white">
                {service.title}
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-300">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {activeService && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setActiveService(null)}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl p-8 max-w-lg w-full
                       shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-4">
              {activeService.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              {activeService.details}
            </p>

            <button
              onClick={() => setActiveService(null)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg
                         hover:scale-105 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Services;
