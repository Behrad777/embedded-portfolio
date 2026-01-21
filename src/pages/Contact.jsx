import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import TerminalWindow from "@/components/TerminalWindow";
import CommandPrompt from "@/components/CommandPrompt";
import NavLinks from "@/components/NavLinks";
import AsciiProgressBar from "@/components/AsciiProgressBar";
import ScrollReveal from "@/components/ScrollReveal";
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";

const contactInfo = [
  {
    label: "EMAIL",
    value: "bassa@uwaterloo.ca",
    href: "mailto:bassa@uwaterloo.ca",
    icon: Mail,
  },
  {
    label: "PHONE",
    value: "416-527-2927",
    href: "tel:416-527-2927",
    icon: Phone,
  },
  {
    label: "LINKEDIN",
    value: "www.linkedin.com/in/behradassa",
    href: "www.linkedin.com/in/behradassa",
    icon: Linkedin,
  },
  {
    label: "GITHUB",
    value: "github.com/Behrad777",
    href: "https://github.com/Behrad777",
    icon: Github,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(null);
  const [theme, setTheme] = useState("dark");

  // Degree progress calculation
  const degreeProgress = 40;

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

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 md:p-8"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <TerminalWindow title="behrad@portfolio: ~/contact" className="mb-6">
            <CommandPrompt
              command="cat contact.log"
              output={
                <span className={isDark ? "text-[#888]" : "text-gray-600"}>
                  Initializing contact interface...
                </span>
              }
            />
            <NavLinks currentPage="Contact" />
          </TerminalWindow>
        </ScrollReveal>

        {/* Contact Info */}
        <ScrollReveal delay={0.1}>
          <TerminalWindow title="contact_info.env" className="mb-6">
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row md:items-center gap-2 md:gap-4 p-3 border rounded-lg transition-colors group cursor-pointer ${
                    isDark
                      ? "border-[#333] hover:border-[#00ff41]"
                      : "border-gray-300 hover:border-blue-600"
                  }`}
                  onClick={() => copyToClipboard(item.value, item.label)}
                >
                  <div className="flex items-center gap-3">
                    <item.icon
                      className={isDark ? "text-[#ffb000]" : "text-amber-600"}
                      size={18}
                    />
                    <span
                      className={`font-mono text-sm w-20 ${isDark ? "text-[#5c8fff]" : "text-blue-600"}`}
                    >
                      {item.label}=
                    </span>
                  </div>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={`font-mono hover:underline ${isDark ? "text-[#00ff41]" : "text-emerald-700"}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    "{item.value}"
                  </a>
                  <span
                    className={`text-xs ml-auto opacity-0 group-hover:opacity-100 transition-opacity ${isDark ? "text-[#888]" : "text-gray-600"}`}
                  >
                    {copied === item.label ? "Copied!" : "Click to copy"}
                  </span>
                </div>
              ))}
            </div>
          </TerminalWindow>
        </ScrollReveal>
        {/* ASCII Signature */}
        <ScrollReveal delay={0.3}>
          <div
            className={`text-center mt-8 font-mono text-xs ${isDark ? "text-[#333]" : "text-gray-300"}`}
          >
            <p className={isDark ? "text-[#555]" : "text-gray-400"}>
              Thanks for visiting!
            </p>
          </div>
        </ScrollReveal>
      </div>
    </motion.div>
  );
}
