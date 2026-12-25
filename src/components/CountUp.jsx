import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

// Counts from 0 up to a number when it scrolls into view.
export default function CountUp({ to, decimals = 0, duration = 1.8 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (value) => {
        if (ref.current) ref.current.textContent = value.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [isInView, to, decimals, duration]);

  return <span ref={ref}>{(0).toFixed(decimals)}</span>;
}
