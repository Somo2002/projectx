import { motion } from "motion/react";
import { Youtube } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-10 py-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tighter uppercase font-display">Project X</span>
        </div>
      </div>
    </motion.nav>
  );
}
