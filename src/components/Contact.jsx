import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const containerRef = useRef(null);

  useEffect(() => {
    const items = containerRef.current.querySelectorAll(".contact-item");

    gsap.fromTo(
      items,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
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
      id="contact"
      className="py-28 bg-slate-100 dark:bg-slate-900"
    >
      <div
        ref={containerRef}
        className="max-w-4xl mx-auto px-6 text-center"
      >
        <h2
          className="contact-item text-4xl font-bold mb-6
                     text-slate-900 dark:text-white"
        >
          Contact Us
        </h2>

        <p
          className="contact-item mb-8
                     text-slate-600 dark:text-slate-300"
        >
          Have questions? Reach out to our SmartCity team.
        </p>

        <form className="grid grid-cols-1 gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="contact-item p-4 rounded-lg border
                       bg-white dark:bg-slate-800
                       text-slate-900 dark:text-white
                       border-slate-300 dark:border-slate-600
                       focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="contact-item p-4 rounded-lg border
                       bg-white dark:bg-slate-800
                       text-slate-900 dark:text-white
                       border-slate-300 dark:border-slate-600
                       focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="contact-item p-4 rounded-lg border
                       bg-white dark:bg-slate-800
                       text-slate-900 dark:text-white
                       border-slate-300 dark:border-slate-600
                       focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <button
            type="submit"
            className="contact-item bg-primary text-white py-3 rounded-lg
                       hover:scale-105 transition
                       shadow-md hover:shadow-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
