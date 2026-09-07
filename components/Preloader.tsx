"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";

const commands = [
  { text: "qsai@infra:~$ init --cluster=production", color: "var(--text-muted)" },
  { text: "✓ Connecting to Kubernetes nodes... [READY]", color: "#10b981" },
  { text: "✓ Bootstrapping DevOps pipelines... [DONE]", color: "#10b981" },
  { text: "✓ Mounting Qsai Al-Deeb full-stack profile...", color: "var(--primary)" },
  { text: "🚀 System deployed! Launching experience...", color: "#38bdf8" },
];

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getClientSnapshot() {
  try {
    return sessionStorage.getItem("qsai_intro_seen") === "true";
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export default function Preloader() {
  const hasSeen = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [visible, setVisible] = useState(true);
  const [completedLines, setCompletedLines] = useState<number>(0);

  const handleComplete = useCallback(() => {
    try {
      sessionStorage.setItem("qsai_intro_seen", "true");
    } catch {
      // ignore
    }
    document.body.style.overflow = "auto";
    setVisible(false);
  }, []);

  useEffect(() => {
    if (hasSeen) {
      return;
    }

    // Lock scroll during intro
    document.body.style.overflow = "hidden";

    // Line sequence timing
    const timers: NodeJS.Timeout[] = [];
    timers.push(setTimeout(() => setCompletedLines(1), 200));
    timers.push(setTimeout(() => setCompletedLines(2), 650));
    timers.push(setTimeout(() => setCompletedLines(3), 1100));
    timers.push(setTimeout(() => setCompletedLines(4), 1600));
    timers.push(setTimeout(() => setCompletedLines(5), 2100));
    timers.push(setTimeout(handleComplete, 2700));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleComplete();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [hasSeen, handleComplete]);

  if (hasSeen) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-overlay"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <style>{`
            .preloader-overlay {
              position: fixed;
              inset: 0;
              z-index: 99999;
              background: #06090e;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              padding: 1.25rem;
              font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            }

            .terminal-window {
              width: 100%;
              max-width: 580px;
              background: rgba(13, 17, 23, 0.92);
              backdrop-filter: blur(16px);
              border: 1px solid rgba(56, 189, 248, 0.2);
              border-radius: 12px;
              box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(56, 189, 248, 0.12);
              overflow: hidden;
            }

            .terminal-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 0.75rem 1rem;
              background: rgba(22, 27, 34, 0.8);
              border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            }

            .terminal-dots {
              display: flex;
              gap: 0.45rem;
            }

            .terminal-dot {
              width: 10px;
              height: 10px;
              border-radius: 50%;
            }
            .dot-red { background: #ff5f56; }
            .dot-yellow { background: #ffbd2e; }
            .dot-green { background: #27c93f; }

            .terminal-title {
              font-size: 0.75rem;
              color: var(--text-muted);
              letter-spacing: 0.05em;
            }

            .terminal-body {
              padding: 1.25rem;
              min-height: 180px;
              font-size: clamp(0.8rem, 2.5vw, 0.92rem);
              line-height: 1.7;
              display: flex;
              flex-direction: column;
              gap: 0.4rem;
            }

            .terminal-line {
              display: flex;
              align-items: flex-start;
              gap: 0.5rem;
              word-break: break-word;
            }

            .cursor-blink {
              display: inline-block;
              width: 8px;
              height: 15px;
              background: var(--primary);
              margin-left: 4px;
              animation: blink 0.8s infinite;
              vertical-align: middle;
            }

            @keyframes blink {
              0%, 100% { opacity: 1; }
              50% { opacity: 0; }
            }

            .terminal-progress {
              margin-top: 1rem;
              height: 3px;
              background: rgba(255, 255, 255, 0.08);
              border-radius: 2px;
              overflow: hidden;
            }

            .terminal-progress-fill {
              height: 100%;
              background: linear-gradient(90deg, #38bdf8, #818cf8);
              box-shadow: 0 0 10px #38bdf8;
              transition: width 0.4s ease;
            }

            .skip-btn {
              position: absolute;
              bottom: 2rem;
              background: transparent;
              border: 1px solid rgba(255, 255, 255, 0.15);
              color: var(--text-muted);
              font-size: 0.75rem;
              padding: 0.4rem 0.85rem;
              border-radius: 6px;
              cursor: pointer;
              transition: all 0.2s;
              font-family: inherit;
            }
            .skip-btn:hover {
              color: #fff;
              border-color: var(--primary);
            }
          `}</style>

          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot dot-red" />
                <span className="terminal-dot dot-yellow" />
                <span className="terminal-dot dot-green" />
              </div>
              <span className="terminal-title">bash — qsai@production:~</span>
              <div style={{ width: 40 }} />
            </div>

            <div className="terminal-body">
              {commands.slice(0, completedLines).map((cmd, idx) => (
                <motion.div
                  key={idx}
                  className="terminal-line"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ color: cmd.color }}
                >
                  <span>{cmd.text}</span>
                </motion.div>
              ))}

              {completedLines < commands.length && (
                <div className="terminal-line" style={{ color: "var(--text-muted)" }}>
                  <span>&gt;</span>
                  <span className="cursor-blink" />
                </div>
              )}

              <div className="terminal-progress">
                <div
                  className="terminal-progress-fill"
                  style={{ width: `${(completedLines / commands.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <button className="skip-btn" onClick={handleComplete}>
            Skip [Esc]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
