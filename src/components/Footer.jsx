import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      footerRef.current.children,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          once: true,
        },
      }
    );
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative backdrop-blur-xl
                 bg-white/80 dark:bg-slate-900/80
                 border-t border-slate-200 dark:border-slate-700
                 pt-16 pb-8"
    >
      <div className="max-w-6xl mx-auto px-6
                      grid grid-cols-1 md:grid-cols-4 gap-10
                      text-center md:text-left">

        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
            SmartCity
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Building smarter, safer, and more connected cities using
            real-time data and intelligent systems.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold mb-4 text-slate-900 dark:text-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li onClick={() => scrollTo("home")} className="cursor-pointer hover:text-blue-500">Home</li>
            <li onClick={() => scrollTo("services")} className="cursor-pointer hover:text-blue-500">Services</li>
            <li onClick={() => scrollTo("why")} className="cursor-pointer hover:text-blue-500">Why Us</li>
            <li onClick={() => scrollTo("alerts")} className="cursor-pointer hover:text-blue-500">Alerts</li>
            <li onClick={() => scrollTo("contact")} className="cursor-pointer hover:text-blue-500">Contact</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-semibold mb-4 text-slate-900 dark:text-white">
            Newsletter
          </h4>
          <p className="text-sm mb-4 text-slate-600 dark:text-slate-400">
            Get updates on smart city innovations.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 rounded-l-lg
                         bg-white dark:bg-slate-800
                         border border-slate-300 dark:border-slate-600
                         text-slate-900 dark:text-white
                         outline-none"
            />
            <button
              className="px-4 py-2 rounded-r-lg
                         bg-blue-600 text-white
                         hover:bg-blue-700 transition"
            >
              →
            </button>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold mb-4 text-slate-900 dark:text-white">
            Connect
          </h4>

          <div className="flex justify-center md:justify-start gap-4">
            {/* Website */}
            <svg className="w-6 h-6 cursor-pointer text-slate-600 dark:text-slate-400 hover:text-blue-500 transition"
                 fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm7.93 9h-3.11a15.1 15.1 0 00-1.33-5.1A8.03 8.03 0 0119.93 11zM12 4.07c.83 1.2 1.48 2.8 1.86 4.93h-3.72C10.52 6.87 11.17 5.27 12 4.07zM4.07 13h3.11a15.1 15.1 0 001.33 5.1A8.03 8.03 0 014.07 13z"/>
            </svg>

            {/* Twitter */}
            <svg className="w-6 h-6 cursor-pointer text-slate-600 dark:text-slate-400 hover:text-blue-500 transition"
                 fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0016 3a4.48 4.48 0 00-4.47 4.47c0 .35.04.7.11 1.03A12.94 12.94 0 013 4s-4 9 5 13a13.07 13.07 0 01-8 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
            </svg>

            {/* LinkedIn */}
            <svg className="w-6 h-6 cursor-pointer text-slate-600 dark:text-slate-400 hover:text-blue-500 transition"
                 fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.1c.7-1.3 2.4-2.7 5-2.7 5.3 0 6.3 3.5 6.3 8V24h-5v-7.8c0-1.9 0-4.4-2.7-4.4-2.7 0-3.1 2.1-3.1 4.3V24h-5V8z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 pt-6 text-center text-sm
                      border-t border-slate-200 dark:border-slate-700
                      text-slate-500 dark:text-slate-400">
        © 2026 SmartCity. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
