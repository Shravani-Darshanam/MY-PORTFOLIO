import { useReveal } from "../hooks.js";
export default function Reveal({ children, delay = 0, className = "" }) {
  const ref = useReveal();
  return <div ref={ref} className={`rv ${className}`} style={{ "--d": `${delay}ms` }}>{children}</div>;
}
