import { motion as Motion, useReducedMotion } from "framer-motion";

export default function AnimatedSection({ children, id, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <Motion.section id={id} initial={false}
      whileInView={reduceMotion ? undefined : { y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.25 }}
      className={"scroll-mt-28 " + className}>
      {children}
    </Motion.section>
  );
}
