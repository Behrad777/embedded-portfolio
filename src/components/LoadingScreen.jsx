import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);

  const bootLogs = [
    ":: Starting Behrad Portfolio System...",
    ":: Running early hook [udev]",
    ":: Running hook [systemd]",
    ":: Mounting '/dev/sda1' on real root",
    ":: Loading embedded systems modules",
    ":: Initializing React components",
    ":: Starting terminal interface",
    ":: Portfolio system ready",
  ];

  useEffect(() => {
    const BOOT_DURATION = 3500; // longer loading screen (ms)
    const LOG_INTERVAL = 260; // log cadence (ms)

    let logIndex = 0;
    const startTime = Date.now();
    let doneTimeout;

    const logInterval = setInterval(() => {
      if (logIndex < bootLogs.length) {
        setLogs((prev) => [...prev, bootLogs[logIndex]]);
        setProgress(((logIndex + 1) / bootLogs.length) * 100);
        logIndex++;
      } else {
        clearInterval(logInterval);

        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, BOOT_DURATION - elapsed);

        doneTimeout = setTimeout(() => {
          setProgress(100);
          onComplete();
        }, remaining);
      }
    }, LOG_INTERVAL);

    return () => {
      clearInterval(logInterval);
      clearTimeout(doneTimeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }} // 120ms cut
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
    >
      <div className="w-full max-w-3xl px-4">
        <div className="mb-6">
          <pre className="text-white text-xs md:text-sm mb-4 font-bold">
            {`                   -\`
                  .o+\`
                 \`ooo/                  Behrad Assa
                \`+oooo:                 -----------
               \`+oooooo:                OS: Arch Linux
               -+oooooo+:               Host: Basement server rack full of dust
             \`/:-:++oooo+:              Kernel: React 18
            \`/++++/+++++++:             Shell: bash
           \`/++++++++++++++:
          \`/+++ooooooooooooo/\`
         ./ooosssso++osssssso+\`
        .oossssso-\`\`\`\`/ossssss+\`
       -osssssso.      :ssssssso.
      :osssssss/        osssso+++.
     /ossssssss/        +ssssooo/-
   \`/ossssso+/:-        -:/+osssso+-
  \`+sso+:-\`                 \`.-/+oso:
 \`++:.                           \`-/+/
 .\`                                 \`/`}
          </pre>
        </div>

        <div className="font-mono text-xs md:text-sm space-y-0.5 mb-6">
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-white"
            >
              {log}
            </motion.div>
          ))}
        </div>

        <div className="w-full bg-[#333] h-1 overflow-hidden">
          <motion.div
            className="h-full bg-white"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <div className="text-left mt-3 text-[#888] text-xs font-mono">
          {progress < 100 ? `[ ${Math.round(progress)}% ]` : "[ DONE ]"}
        </div>
      </div>
    </motion.div>
  );
}
