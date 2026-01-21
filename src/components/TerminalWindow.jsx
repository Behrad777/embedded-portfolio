import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function TerminalWindow({
  title = "bash",
  children,
  className = "",
}) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const readTheme = () =>
      document.documentElement.getAttribute("data-theme") || "dark";

    setTheme(localStorage.getItem("theme") || readTheme());

    const handleThemeChange = () => setTheme(readTheme());

    window.addEventListener("storage", handleThemeChange);
    const observer = new MutationObserver(handleThemeChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      window.removeEventListener("storage", handleThemeChange);
      observer.disconnect();
    };
  }, []);

  const isDark = theme === "dark";

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={`rounded-lg overflow-hidden shadow-2xl transition-all ${className} ${
        isDark
          ? "bg-[#0d0d0d] border border-[#333] hover:border-[#00ff41] hover:shadow-[0_0_20px_rgba(0,255,65,0.1)]"
          : "bg-white border border-gray-300 hover:border-emerald-600 hover:shadow-[0_0_20px_rgba(5,150,105,0.15)]"
      }`}
    >
      <div
        className={`px-4 py-2 flex items-center gap-2 border-b ${
          isDark ? "bg-[#1a1a1a] border-[#333]" : "bg-gray-100 border-gray-300"
        }`}
      >
        <span
          className={`text-sm font-mono ${isDark ? "text-white" : "text-gray-900"}`}
        >
          [ {title} ]
        </span>
      </div>

      <div
        className={`p-4 md:p-6 font-mono text-sm md:text-base leading-relaxed ${
          isDark ? "text-[#e0e0e0]" : "text-gray-900"
        }`}
      >
        {/* Provide theme tokens via CSS variables */}
        <div
          style={{
            ["--term-fg"]: isDark ? "#e5e7eb" : "#111827", // gray-200 / gray-900
            ["--term-muted"]: isDark ? "#9ca3af" : "#4b5563", // gray-400 / gray-600
            ["--term-green"]: isDark ? "#00ff41" : "#047857", // neon / emerald-700
            ["--term-amber"]: isDark ? "#fbbf24" : "#b45309", // amber-400 / amber-700
          }}
        >
          {children}
        </div>
      </div>
    </motion.div>
  );
}
