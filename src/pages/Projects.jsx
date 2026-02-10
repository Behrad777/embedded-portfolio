import React from "react";
import { motion } from "framer-motion";
import TerminalWindow from "@/components/TerminalWindow";
import CommandPrompt from "@/components/CommandPrompt";
import ProjectCard from "@/components/ProjectCard";
import NavLinks from "@/components/NavLinks";
import ScrollReveal from "@/components/ScrollReveal";

const projects = [
  {
    title: "STRIX",
    description:
      "Stabilized Rocket Information Exchange - Custom half-duplex transport protocol for nRF radios on stabilized model rockets with attitude estimation. Features AES-128 encryption with cipher block chaining for secure telemetry.",
    tech: ["C++11", "ESP32", "nRF24", "Control Theory", "AES-128"],
    status: "completed",
    githubUrl: "https://github.com/Behrad777/STRIX",
  },
  {
    title: "AISLE",
    description:
      "Real-time shopping cart location tracking system using BLE RSSI-based trilateration. AWS Lambda functions process MQTT streams to compute positions and store time-series data in DynamoDB.",
    tech: ["ESP32", "C++11", "Python", "MQTT", "AWS IoT", "Lambda"],
    status: "completed",
    githubUrl: "https://github.com/Behrad777/Aisle",
  },
  {
    title: " Multi-Carlo",
    description:
      "CUDA-accelerated Monte Carlo simulator that estimates the fair value of European options using a geometric Brownian motion model",
    tech: [
      "CUDA",
      "C++17",
      "RTX 2080 Ti",
      "HPC",
    ],
    status: "completed",
    githubUrl: "https://github.com/Behrad777/CUDA",

  },
  {
    title: "[Redacted]",
    description: "Stay tuned to find out",
    tech: ["ROS2", "C++17", "Linux", "RTOS"],
    status: "planned",
  },
];

export default function Projects() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 md:p-8"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <TerminalWindow title="behrad@portfolio: ~/projects" className="mb-6">
            <CommandPrompt
              command="ls -la projects/"
              output={
                <pre className="text-[#888] text-xs md:text-sm">
                  {`total 4
drwxr-xr-x  2 behrad behrad 4096 Jan 15 10:30 .
drwxr-xr-x 10 behrad behrad 4096 Jan 15 10:30 ..
-rwxr-xr-x  1 behrad behrad 4096 Apr 2025   STRIX/
-rwxr-xr-x  1 behrad behrad 4096 May 2025   AISLE/
-rw-r--r--  1 behrad behrad 4096 Dec 2025   Multi-Carlo/
-rw-r--r--  1 behrad behrad 4096 --- 2026   [Redacted]/`}
                </pre>
              }
            />
            <NavLinks currentPage="Projects" />
          </TerminalWindow>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={0.1 * index}>
              <ProjectCard {...project} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <TerminalWindow title="note" className="mt-6">
            <p className="text-[#888] text-sm">
              <span className="text-[#ffb000]"># </span>
              More projects available on{" "}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00ff41] hover:underline"
              >
                GitHub
              </a>
              . These are highlighted personal/team projects.
            </p>
          </TerminalWindow>
        </ScrollReveal>
      </div>
    </motion.div>
  );
}
