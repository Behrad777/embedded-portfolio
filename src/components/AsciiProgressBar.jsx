import React from 'react';

export default function AsciiProgressBar({ 
  progress, 
  label, 
  width = 30,
  showPercentage = true 
}) {
  const filled = Math.round((progress / 100) * width);
  const empty = width - filled;
  
  const bar = '[' + '█'.repeat(filled) + '░'.repeat(empty) + ']';
  
  return (
    <div className="font-mono">
      {label && <div className="text-[#ffb000] mb-1">{label}</div>}
      <div className="flex items-center gap-3">
        <span className="text-[#00ff41]">{bar}</span>
        {showPercentage && (
          <span className="text-[#888]">{progress}%</span>
        )}
      </div>
    </div>
  );
}