import React from "react";
import { motion } from "framer-motion";
import TerminalWindow from "@/components/TerminalWindow";
import CommandPrompt from "@/components/CommandPrompt";
import NavLinks from "@/components/NavLinks";
import ScrollReveal from "@/components/ScrollReveal";
import { Book, Cpu, Radio, Zap } from "lucide-react";

const currentlyReading = [
  {
    title: "Making Embedded Systems",
    author: "Elecia White",
  },
  {
    title: "The Art of Writing Efficient Programs",
    author: "Fedor G. Pikus",
  },
];
const planned_books = [
  {
    title: "Inside the Machine",
    author: "Jon Stokes",
  },
  {
    title: "C++ Concurrency in Action",
    author: "Anthony Williams",
  },
  {
    title: "Operating Systems: Three Easy Pieces",
    author: "Remzi Arpaci-Dusseau & Andrea Arpaci-Dusseau",
  },
  {
    title: "TCP/IP Illustrated, Volume 1",
    author: "W. Richard Stevens",
  },
  {
    title: "Inside the Black Box",
    author: "Rishi K. Narang",
  },
  {
    title: "C++ Software Design",
    author: "Klaus Iglberger",
  },
  {
    title: "Beautiful C++",
    author: "J. Davidson",
  },
];

const currentlyLearning = [
  {
    topic: "Robotics Programming",
    icon: Cpu,
    description:
      "Pathfinding Algorithms, Overtaking algorithms for micro autonomy f1tenth racing",
  },
  {
    topic: "HFT Fundamentals",
    icon: Radio,
    description: "Reading books reccomended by Quant developers",
  },
];

const interests = [
  "Control Systems",
  "RTOS Internals",
  "Automotive Protocols (CAN, UDS)",
  "RF Communication",
  "FPGA Design",
  "Autonomous Systems",
];

export default function Learning() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen p-4 md:p-8"
    >
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <TerminalWindow title="behrad@portfolio: ~/learning" className="mb-6">
            <CommandPrompt
              command="tail -f learning.md"
              output={
                <span className="text-[#888]">
                  Streaming current learning activities...
                </span>
              }
            />
            <NavLinks currentPage="Learning" />
          </TerminalWindow>
        </ScrollReveal>

        {/* Currently Reading */}
        <ScrollReveal delay={0.1}>
          <TerminalWindow title="books/currently_reading.md" className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Book className="text-[#ffb000]" size={18} />
              <h2 className="text-gray-900 font-mono dark:text-[#e0e0e0]">
                Currently Reading
              </h2>
            </div>

            <div className="space-y-6">
              {currentlyReading.map((book, index) => (
                <div key={index} className="border-l-2 border-[#333] pl-4">
                  <h3 className="text-[#00ff41] font-mono">{book.title}</h3>
                  <p className="text-[#888] text-sm mb-2">by {book.author}</p>
                </div>
              ))}
            </div>
          </TerminalWindow>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <TerminalWindow title="books/planned.log" className="mb-6">
            <CommandPrompt command="wc -l planned_books.txt" />
            <ul className="space-y-1 mt-2">
              {planned_books.map((book, index) => (
                <li
                  key={index}
                  className="text-[#888] font-mono text-sm flex items-center gap-2"
                >
                  <span className="text-[#27ca40]">
                    {index}
                    {"."}
                  </span>
                  <span className="text-[#00ff41]">{book.title}</span>
                  <span className="text-[#555]">— {book.author}</span>
                </li>
              ))}
            </ul>
            <p className="text-[#555] text-xs mt-4 italic"></p>
          </TerminalWindow>
        </ScrollReveal>

        {/* Currently Learning */}
        <ScrollReveal delay={0.3}>
          <TerminalWindow title="learning/in_progress/" className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentlyLearning.map((item, index) => (
                <div
                  key={index}
                  className="border border-[#333] rounded-lg p-4 hover:border-[#00ff41] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <item.icon className="text-[#5c8fff]" size={18} />
                    <h3 className="text-gray-900 font-mono dark:text-[#e0e0e0]">
                      {item.topic}
                    </h3>
                  </div>
                  <p className="text-[#888] text-sm mb-3">{item.description}</p>
                </div>
              ))}
            </div>
          </TerminalWindow>
        </ScrollReveal>

        {/* Interests */}
        <ScrollReveal delay={0.4}>
          <TerminalWindow title="interests.conf">
            <CommandPrompt command="cat interests.conf" />
            <div className="flex flex-wrap gap-2 mt-2">
              {interests.map((interest, index) => (
                <span
                  key={index}
                  className="text-sm font-mono px-3 py-1 bg-[#1a1a1a] text-[#00ff41] rounded-full border border-[#333]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </TerminalWindow>
        </ScrollReveal>
      </div>
    </motion.div>
  );
}
