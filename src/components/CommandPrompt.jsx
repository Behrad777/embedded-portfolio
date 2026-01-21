import React, { useEffect, useState } from "react";

export default function CommandPrompt({ command, output, showCursor = false }) {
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

  return (
    <div className="mb-4">
      <div className="flex items-center gap-2">
        <span className={isDark ? "text-[#00ff41]" : "text-emerald-700"}>
          behrad@portfolio
        </span>
        <span className={isDark ? "text-[#888]" : "text-gray-700"}>:</span>
        <span className={isDark ? "text-[#5c8fff]" : "text-blue-700"}>~</span>
        <span className={isDark ? "text-[#888]" : "text-gray-700"}>$</span>
        <span className={`ml-1 ${isDark ? "text-[#e0e0e0]" : "text-gray-900"}`}>
          {command}
        </span>
        {showCursor && (
          <span
            className={`animate-pulse ${isDark ? "text-[#00ff41]" : "text-emerald-700"}`}
          >
            ▊
          </span>
        )}
      </div>

      {output && (
        <div
          className={`mt-2 whitespace-pre-wrap ${isDark ? "text-[#e0e0e0]" : "text-gray-900"}`}
        >
          {output}
        </div>
      )}
    </div>
  );
}
