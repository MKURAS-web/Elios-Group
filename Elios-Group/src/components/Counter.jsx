
import { useEffect, useRef, useState } from "react";

function Counter({ target, duration = 2200, digits = 0 }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    let animationFrame;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;

          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;

            const progress = Math.min(
              elapsed / duration,
              1
            );

            // Starts fast and slows down gradually
            const easedProgress =
              1 - Math.pow(1 - progress, 4);

            const currentCount = Math.floor(
              easedProgress * target
            );

            setCount(
              progress === 1 ? target : currentCount
            );

            if (progress < 1) {
              animationFrame =
                requestAnimationFrame(animate);
            }
          };

          animationFrame =
            requestAnimationFrame(animate);

          observer.unobserve(element);
        }
      },
      {
        threshold: 0.5
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [target, duration]);

  return (
    <span ref={counterRef}>
      {String(count).padStart(digits, "0")}
    </span>
  );
}

export default Counter;
