import { motion } from "framer-motion";
import { NavLink, useLocation } from "react-router-dom";
import { Rocket, BookOpen, Brain, Trophy } from "lucide-react";

const links = [
  { to: "/", label: "Home", icon: Rocket },
  { to: "/learn", label: "Learn", icon: BookOpen },
  { to: "/quiz", label: "Quiz", icon: Brain },
  { to: "/progress", label: "Progress", icon: Trophy },
];

const Navbar = () => {
  const location = useLocation();
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className="sticky top-0 z-40 w-full"
    >
      <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between gap-3 rounded-full glass border border-white/60 px-4 py-2 shadow-soft md:px-6">
        <NavLink to="/" className="flex items-center gap-2 group">
          <motion.span
            whileHover={{ rotate: 20, scale: 1.1 }}
            className="grid h-10 w-10 place-items-center rounded-full bg-aurora text-white text-xl shadow-glow"
            aria-hidden
          >
            🚀
          </motion.span>
          <div className="leading-tight">
            <p className="font-display text-lg text-aurora">Alphabet</p>
            <p className="font-display text-xs -mt-1 text-muted-foreground">Adventure Universe</p>
          </div>
        </NavLink>

        <nav className="flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <NavLink key={to} to={to} className="relative">
                <motion.span
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition-colors md:px-4 ${
                    active ? "text-white" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-aurora shadow-glow"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  )}
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label}</span>
                </motion.span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
