import { useRef } from "react";
import gsap from "gsap";

const faqs = [
  {
    q: "What is SmartCity?",
    a: "SmartCity is a digital platform that helps cities manage services like water, traffic, power, and safety using real-time data and AI."
  },
  {
    q: "Is SmartCity data secure?",
    a: "Yes. We use enterprise-grade security standards, encryption, and role-based access control to protect all data."
  },
  {
    q: "Who can use SmartCity?",
    a: "City administrators, government officials, and citizens can all use SmartCity services based on access permissions."
  },
  {
    q: "Does SmartCity work in real time?",
    a: "Yes. SmartCity processes real-time data from sensors, IoT devices, and city systems for instant insights."
  },
];

function FAQ() {
  const contentRefs = useRef([]);

  const toggleFAQ = (index) => {
    const el = contentRefs.current[index];

    if (el.dataset.open === "true") {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
      el.dataset.open = "false";
    } else {
      gsap.to(el, {
        height: "auto",
        opacity: 1,
        duration: 0.4,
        ease: "power2.inOut",
      });
      el.dataset.open = "true";
    }
  };

  return (
    <section className="py-28 bg-slate-100 dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16
                       text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div
              key={i}
              onClick={() => toggleFAQ(i)}
              className="bg-white dark:bg-slate-800
                         rounded-xl shadow-md
                         p-6 cursor-pointer
                         transition hover:shadow-lg"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg
                               text-slate-900 dark:text-white">
                  {faq.q}
                </h3>
                <span className="text-2xl text-blue-500">+</span>
              </div>

              <div
                ref={(el) => (contentRefs.current[i] = el)}
                data-open="false"
                className="overflow-hidden h-0 opacity-0"
              >
                <p className="mt-4 text-sm
                              text-slate-600 dark:text-slate-300">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
