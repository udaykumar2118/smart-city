import { useEffect } from "react";
import gsap from "gsap";

function PageLoader({ onComplete }) {
  useEffect(() => {
    const tl = gsap.timeline({
      onComplete,
    });

    tl.fromTo(
      ".loader-text",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
      .to(".loader", {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut",
        delay: 0.5,
      });
  }, [onComplete]);

  return (
    <div className="loader fixed inset-0 z-[9999] bg-dark flex items-center justify-center">
      <h1 className="loader-text text-4xl font-bold text-white">
        SmartCity
      </h1>
    </div>
  );
}

export default PageLoader;
