import { useEffect, useRef, useState } from "react";

const ScrollReveal = ({ children, direction = "left" }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        show
          ? "opacity-100 translate-x-0 translate-y-0"
          : direction === "left"
          ? "opacity-0 -translate-x-24"
          : direction === "right"
          ? "opacity-0 translate-x-24"
          : direction === "up"
          ? "opacity-0 translate-y-24"
          : "opacity-0"
      }`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;