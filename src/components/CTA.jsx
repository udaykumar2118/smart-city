import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";

gsap.registerPlugin(ScrollTrigger);

function CTA() {
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const pulseTween = useRef(null);

  useEffect(() => {
    const items = containerRef.current.querySelectorAll(".cta-item");

    // Reveal animation
    gsap.fromTo(
      items,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    // Background parallax
    gsap.to(containerRef.current, {
      backgroundPosition: "50% 100%",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    // Button pulse
    pulseTween.current = gsap.to(buttonRef.current, {
      scale: 1.06,
      boxShadow: "0 0 30px rgba(255,255,255,0.6)",
      repeat: -1,
      yoyo: true,
      duration: 1.4,
      ease: "power1.inOut",
      delay: 1,
    });

    // Pause pulse on hover
    const btn = buttonRef.current;
    btn.addEventListener("mouseenter", () => pulseTween.current.pause());
    btn.addEventListener("mouseleave", () => pulseTween.current.resume());
  }, []);

  // Click handler
  const handleClick = () => {
    // Confetti (subtle)
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#2563eb", "#60a5fa", "#ffffff"],
    });

    // Smooth scroll to contact
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="py-28 text-white text-center
                 bg-gradient-to-r from-blue-600 to-indigo-600
                 dark:from-slate-800 dark:to-slate-900
                 bg-[length:120%_120%]"
    >
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="cta-item text-4xl font-bold mb-6">
          Ready to Build a Smarter City?
        </h2>

        <p className="cta-item mb-10 opacity-90">
          Join thousands of cities using SmartCity solutions to improve
          efficiency, safety, and sustainability.
        </p>

        <button
          ref={buttonRef}
          onClick={handleClick}
          className="cta-item group bg-white text-slate-900
                     px-10 py-4 rounded-lg font-semibold
                     flex items-center gap-3 mx-auto
                     hover:scale-110 transition
                     shadow-xl"
        >
          Get Started
          <span className="transform group-hover:translate-x-2 transition">
            →
          </span>
        </button>
      </div>
    </section>
  );
}

export default CTA;
