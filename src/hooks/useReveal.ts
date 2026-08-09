import { useInView } from "react-intersection-observer";

export function useReveal(threshold = 0.1) {
  const { ref, inView } = useInView({ threshold, triggerOnce: true });
  return { ref, inView };
}

// Returns inline style for a staggered reveal item
export function revealStyle(inView: boolean, delay = 0): React.CSSProperties {
  return {
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  };
}
