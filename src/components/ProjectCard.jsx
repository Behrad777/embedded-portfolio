import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectCard({
  title,
  description,
  tech = [],
  status = "completed",
  githubUrl,
  liveUrl,
}) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);

    const handleThemeChange = () => {
      setTheme(document.documentElement.getAttribute("data-theme") || "dark");
    };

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

  const statusColors = isDark
    ? {
        completed: "text-[#27ca40]",
        in_progress: "text-[#ffbd2e]",
        planned: "text-[#888]",
      }
    : {
        completed: "text-emerald-600",
        "in-progress": "text-amber-600",
        planned: "text-gray-500",
      };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={`rounded-lg p-4 md:p-6 transition-all group ${
        isDark
          ? "border border-[#333] bg-[#0d0d0d] hover:border-[#00ff41] hover:shadow-[0_0_30px_rgba(0,255,65,0.15)]"
          : "border border-gray-300 bg-white hover:border-emerald-600 hover:shadow-[0_0_30px_rgba(5,150,105,0.15)]"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={isDark ? "text-[#ffb000]" : "text-amber-600"}>
            ./
          </span>
          <h3
            className={`font-mono text-lg transition-colors ${
              isDark
                ? "text-[#e0e0e0] group-hover:text-[#00ff41]"
                : "text-gray-900 group-hover:text-emerald-600"
            }`}
          >
            {title}
          </h3>
        </div>
        <span className={`text-xs font-mono ${statusColors[status]}`}>
          [{status}]
        </span>
      </div>

      <p
        className={`font-mono text-sm mb-4 leading-relaxed ${isDark ? "text-[#888]" : "text-gray-600"}`}
      >
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t, i) => (
          <span
            key={i}
            className={`text-xs font-mono px-2 py-1 rounded border ${
              isDark
                ? "bg-[#1a1a1a] text-[#5c8fff] border-[#333]"
                : "bg-gray-100 text-blue-600 border-gray-300"
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors flex items-center gap-1 text-sm font-mono ${
              isDark
                ? "text-[#888] hover:text-[#00ff41]"
                : "text-gray-500 hover:text-emerald-600"
            }`}
          >
            <Github size={14} />
            <span>source</span>
          </a>
        )}
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors flex items-center gap-1 text-sm font-mono ${
              isDark
                ? "text-[#888] hover:text-[#00ff41]"
                : "text-gray-500 hover:text-emerald-600"
            }`}
          >
            <ExternalLink size={14} />
            <span>demo</span>
          </a>
        )}
      </div>
    </motion.div>
  );
}
