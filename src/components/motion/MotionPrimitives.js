import React from "react";
import { motion } from "framer-motion";

export const MotionCard = ({ children, className = "", onClick }) => (
  <motion.div
    className={className}
    onClick={onClick}
    whileHover={{ scale: 1.05, y: -4 }}
    whileTap={{ scale: 0.97 }}
    transition={{ type: "spring", stiffness: 320, damping: 24 }}
  >
    {children}
  </motion.div>
);

export const StaggerSection = ({ children, className = "" }) => (
  <motion.section
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.section>
);
