import { motion, AnimatePresence } from "framer-motion";

interface ToastProps {
  show: boolean;
  message: string;
}

export default function Toast({ show, message }: ToastProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 50, x: "-50%" }}
          style={{
            position: "fixed",
            bottom: "2rem",
            left: "50%",
            background: "var(--primary)",
            color: "#000",
            padding: "0.75rem 1.5rem",
            borderRadius: "0.5rem",
            fontWeight: "bold",
            zIndex: 100,
            boxShadow: "0 10px 30px rgba(0,240,255,0.3)"
          }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
