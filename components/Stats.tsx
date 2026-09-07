"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ from, to, duration = 2, suffix = "" }: { from: number; to: number; duration?: number; suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          setValue(Math.round(value));
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, inView]);

  return <span ref={nodeRef}>{value}{suffix}</span>;
}

export default function Stats() {
  const stats = [
    { label: "Years Experience", value: 4, suffix: "+" },
    { label: "Projects Completed", value: 30, suffix: "+" },
    { label: "Happy Clients", value: 15, suffix: "+" },
    { label: "Cups of Coffee", value: 999, suffix: "+" },
  ];

  return (
    <section className="container stats-section">
      <style>{`
        .stats-section {
          padding: 2rem 1.25rem 5rem 1.25rem;
        }

        @media (min-width: 640px) {
          .stats-section {
            padding: 2rem 2rem 6rem 2rem;
          }
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          text-align: center;
        }

        @media (min-width: 640px) {
          .stats-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 3rem;
          }
        }

        .stat-value {
          font-size: clamp(2rem, 8vw, 3.5rem);
          font-weight: bold;
          color: var(--primary);
          text-shadow: 0 0 20px var(--primary-glow);
          font-family: var(--font-outfit);
          line-height: 1;
        }

        .stat-label {
          color: var(--text-muted);
          font-size: clamp(0.8rem, 2vw, 1.1rem);
          font-weight: 500;
          margin-top: 0.5rem;
        }
      `}</style>

      <motion.div
        className="glass-panel stats-grid"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {stats.map((stat, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "0.5rem 0" }}>
            <div className="stat-value">
              <Counter from={0} to={stat.value} duration={2.5} suffix={stat.suffix} />
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
