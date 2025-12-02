import { useEffect, useRef } from "react";

export default function useScrollAnimation(offset = 0.2) {
  const ref = useRef();

  useEffect(() => {
    const element = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("animate-fade-in-up");
        }
      },
      { threshold: offset }
    );

    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return ref;
}
