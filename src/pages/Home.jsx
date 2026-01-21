import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TerminalWindow from "@/components/TerminalWindow";
import CommandPrompt from "@/components/CommandPrompt";
import NavLinks from "@/components/NavLinks";
import AsciiProgressBar from "@/components/AsciiProgressBar";
import ScrollReveal from "@/components/ScrollReveal";
import LoadingScreen from "@/components/LoadingScreen";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const asciiArt = `
 ____       _                    _
| __ )  ___| |__  _ __ __ _  __| |
|  _ \\ / _ \\ '_ \\| '__/ _\` |/ _\` |
| |_) |  __/ | | | | | (_| | (_| |
|____/ \\___|_| |_|_|  \\__,_|\\__,_|

`;

export default function Home() {
  const hasVisited =
    typeof window !== "undefined" &&
    sessionStorage.getItem("hasVisited") === "true";

  const [showLoading, setShowLoading] = useState(!hasVisited);
  const [showContent, setShowContent] = useState(hasVisited);

  const handleLoadingComplete = () => {
    sessionStorage.setItem("hasVisited", "true");
    setShowLoading(false);
    setTimeout(() => setShowContent(true), 100);
  };

  const degreeProgress = 50;

  return (
    <>
      <AnimatePresence mode="wait">
        {showLoading && (
          <LoadingScreen key="boot" onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen p-4 md:p-8"
      >
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <TerminalWindow title="behrad@portfolio: ~" className="mb-6">
              <pre className="text-[#00ff41] text-xs md:text-sm overflow-x-auto">
                {asciiArt}
              </pre>

              <CommandPrompt
                command="whoami"
                output={
                  <div className="space-y-2">
                    <p className="text-gray-900 dark:text-[#e0e0e0]">
                      <span className="text-amber-700 dark:text-[#ffb000]">
                        Name:
                      </span>{" "}
                      Behrad Assa
                    </p>

                    <p className="text-gray-900 dark:text-[#e0e0e0]">
                      <span className="text-amber-700 dark:text-[#ffb000]">
                        Role:
                      </span>{" "}
                      Embedded Software Developer
                    </p>

                    <p className="text-gray-900 dark:text-[#e0e0e0]">
                      <span className="text-amber-700 dark:text-[#ffb000]">
                        Location:
                      </span>{" "}
                      Waterloo, ON
                    </p>

                    <p className="text-gray-900 dark:text-[#e0e0e0]">
                      <span className="text-amber-700 dark:text-[#ffb000]">
                        Education:
                      </span>{" "}
                      BASc Computer Engineering @ UWaterloo
                    </p>
                  </div>
                }
              />

              <CommandPrompt
                command="cat /proc/degree_status"
                output={
                  <div className="mt-2">
                    <AsciiProgressBar
                      progress={degreeProgress}
                      label="BASc Computer Engineering (3rd Year)"
                      width={25}
                    />
                    <div
                      className={`mt-4 text-xs font-mono "text-[#888]" dark: "text-gray-600"}`}
                    >
                      <p>Relevant Courses:</p>
                      <p
                        className={`mt-1 "text-[#5c8fff]" dark: "text-blue-600"}`}
                      >
                        Computer Architecture, DSA, Signals & Systems, Systems
                        Programming, Embedded Microprocessor Systems, Analog
                        Control Systems, RTOS
                      </p>
                    </div>
                  </div>
                }
              />

              <CommandPrompt
                command="cat about.txt"
                output={
                  <p className="text-[#888] leading-relaxed max-w-2xl">
                    Embedded and low-latency software enginner passionate about
                    low-level programming, automotive software, and building
                    things that interface with the real world. Most recently
                    worked on telemetry systems at Ford. Exploring Robotics, HFT
                    and quantitative development.
                  </p>
                }
              />
            </TerminalWindow>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <TerminalWindow title="navigation" className="mb-6">
              <p className="text-[#888] mb-4"># Available commands:</p>
              <NavLinks currentPage="Home" variant="vertical" />
            </TerminalWindow>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <TerminalWindow title="quick_stats.sh">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-[#00ff41] text-2xl md:text-3xl font-bold">
                    3+
                  </div>
                  <div className="text-[#888] text-xs">Years Experience</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-[#ffb000] text-2xl md:text-3xl font-bold">
                    Low-Latency
                  </div>
                  <div className="text-[#888] text-xs">
                    Programming Specialization
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-[#5c8fff] text-2xl md:text-3xl font-bold">
                    C++
                  </div>
                  <div className="text-[#888] text-xs">Primary Language</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-[#27ca40] text-2xl md:text-3xl font-bold">
                    3
                  </div>
                  <div className="text-[#888] text-xs">
                    Work Terms Completed
                  </div>
                </motion.div>
              </div>
            </TerminalWindow>
          </ScrollReveal>
        </div>
      </motion.div>
    </>
  );
}
