import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import TerminalWindow from '@/components/TerminalWindow';
import CommandPrompt from '@/components/CommandPrompt';
import NavLinks from '@/components/NavLinks';
import ScrollReveal from '@/components/ScrollReveal';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    company: "Ford Motor Company",
    role: "Embedded Software Developer - Telemetry Team",
    period: "Sep. 2025 – Dec. 2025",
    location: "Internship",
    highlights: [
      "Developed telemetry collection service on modem ECU for 2027 Ford EV platforms using WRLinux and C++17",
      "Migrated 50+ shell scripts into protobuf-defined execution framework with JSON configs",
      "Fixed GCC compiler misoptimizations affecting SQLite initialization in WRLinux",
      "Resolved system resource leaks using POSIX syscalls on Android & QNX",
      "Built services in QEMU, reducing iteration time by 60%",
      "Led cross-functional discussions resulting in 60+ new telemetry events"
    ],
    tech: ["C++17", "WRLinux", "Protobuf", "SQLite", "QEMU", "POSIX"]
  },
  {
    company: "Ford Motor Company",
    role: "Software Developer - Tools",
    period: "Jan. 2025 – May 2025",
    location: "Internship",
    highlights: [
      "Developed C++11 firmware for ATmega microcontrollers using CmdMessenger and I²C",
      "Controlled PCF8574 relay boards for automated CAN bus-off testing across 20+ test cases",
      "Built Python CLI tool with argparse and serial connection context managers",
      "Analyzed CAN, TCP, and DLT logs using Wireshark and DLTviewer"
    ],
    tech: ["C++11", "ATmega", "Python", "CAN", "I²C", "Wireshark"]
  },
  {
    company: "WATonomous",
    role: "Software Developer - Autonomous Vehicles",
    period: "Jan. 2026 – Present",
    location: "Student Team",
    highlights: [
      "Built ROS2 nodes for LiDAR perception and A* path planning",
      "Implemented kinematic constraints for realistic vehicle motion",
      "Simulated in Gazebo and visualized with Foxglove"
    ],
    tech: ["ROS2", "C++", "Python", "Gazebo", "Foxglove", "LiDAR"]
  },
  {
    company: "UW Formula Electric",
    role: "Firmware Developer",
    period: "Sep. 2023 – March 2024",
    location: "Student Team",
    highlights: [
      "Designed C firmware for the Battery Management Unit (BMU)",
      "Implemented temperature and cell-voltage monitoring",
      "Developed over/under-voltage protection algorithms"
    ],
    tech: ["C", "Embedded", "BMS", "CAN"]
  }
];

export default function Experience() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);

    const handleThemeChange = () => {
      setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
    };

    window.addEventListener('storage', handleThemeChange);
    const observer = new MutationObserver(handleThemeChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      window.removeEventListener('storage', handleThemeChange);
      observer.disconnect();
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 md:p-8"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <TerminalWindow title="behrad@portfolio: ~/experience" className="mb-6">
          <CommandPrompt 
            command="cat experience.log | head -50" 
            output={
              <span className={isDark ? 'text-[#888]' : 'text-gray-600'}>Displaying work experience...</span>
            }
          />
          <NavLinks currentPage="Experience" />
          </TerminalWindow>
        </ScrollReveal>

        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <ScrollReveal key={index} delay={0.1 * index}>
              <TerminalWindow title={`${exp.company.toLowerCase().replace(/\s/g, '_')}.log`}>
              <div className="mb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                  <h3 className={`text-lg font-mono ${isDark ? 'text-[#00ff41]' : 'text-emerald-700'}`}>{exp.role}</h3>
                  <span className={`text-sm font-mono ${isDark ? 'text-[#ffb000]' : 'text-amber-600'}`}>{exp.period}</span>
                </div>
                <div className={`flex flex-wrap items-center gap-4 text-sm ${isDark ? 'text-[#888]' : 'text-gray-600'}`}>
                  <span className="flex items-center gap-1">
                    <Briefcase size={14} />
                    {exp.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <p className={`text-sm mb-2 ${isDark ? 'text-[#5c8fff]' : 'text-blue-600'}`}>$ cat highlights.txt</p>
                <ul className="space-y-1">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className={`text-sm font-mono flex ${isDark ? 'text-[#e0e0e0]' : 'text-gray-900'}`}>
                      <span className={`mr-2 ${isDark ? 'text-[#00ff41]' : 'text-emerald-600'}`}>→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className={`text-sm mb-2 ${isDark ? 'text-[#5c8fff]' : 'text-blue-600'}`}>$ echo $TECH_STACK</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t, i) => (
                    <span 
                      key={i}
                      className={`text-xs font-mono px-2 py-1 rounded border ${
                        isDark 
                          ? 'bg-[#1a1a1a] text-[#ffb000] border-[#333]'
                          : 'bg-gray-100 text-amber-700 border-gray-300'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              </TerminalWindow>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </motion.div>
  );
}