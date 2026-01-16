import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    // Entrance animations
    gsap.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    gsap.fromTo(
      subtitleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.3 }
    );

    gsap.fromTo(
      buttonsRef.current.children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.15,
        delay: 0.6,
        ease: "power3.out",
      }
    );

    gsap.fromTo(
      featuresRef.current.children,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.15,
        delay: 0.9,
        duration: 0.6,
      }
    );

    // Parallax background
    gsap.to(".hero-bg", {
      backgroundPosition: "50% 100%",
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-bg",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      id="home"
      className="hero-bg h-screen flex flex-col justify-center items-center text-center text-white
      bg-[linear-gradient(rgba(10,37,64,0.85),rgba(10,37,64,0.85)),url('https://wallpaperbat.com/img/53458551-a-tale-of-two-smart-cities.jpg')]
      bg-cover bg-center px-6"
    >
      {/* Headline */}
      <h1
        ref={titleRef}
        className="text-5xl md:text-6xl font-extrabold leading-tight"
      >
        Building a <span className="text-blue-400">Smarter City</span>
      </h1>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="mt-6 max-w-2xl text-lg md:text-xl text-slate-200"
      >
        A unified digital platform enabling real-time monitoring,
        AI-driven insights, and intelligent urban decision-making.
      </p>

      {/* Buttons */}
      <div
        ref={buttonsRef}
        className="mt-10 flex flex-col sm:flex-row gap-6"
      >
        <button className="bg-blue-600 px-8 py-3 rounded-lg font-semibold
                           hover:scale-110 transition shadow-lg">
          Explore Services
        </button>

        <button className="border border-white/40 px-8 py-3 rounded-lg
                           hover:bg-white hover:text-slate-900 transition">
          View Dashboard
        </button>
      </div>

      {/* Feature Highlights */}
      <div
        ref={featuresRef}
        className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6
                   text-sm text-slate-200 max-w-4xl"
      >
        <div className="bg-white/10 backdrop-blur-md rounded-xl px-5 py-4">
          ⚡ Real-time City Monitoring
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-xl px-5 py-4">
          🤖 AI-Powered Urban Intelligence
        </div>
        <div className="bg-white/10 backdrop-blur-md rounded-xl px-5 py-4">
          🔐 Secure & Scalable Infrastructure
        </div>
      </div>
    </section>
  );
}

export default Hero;
