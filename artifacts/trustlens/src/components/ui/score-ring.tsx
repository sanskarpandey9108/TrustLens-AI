import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export function ScoreRing({ score, size = 120, strokeWidth = 8 }: ScoreRingProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  // Color mapping based on score
  // High score (70-100) = Green/Cyan, Medium (40-69) = Amber, Low (0-39) = Red
  let colorClass = "text-primary";
  let dropShadowColor = "rgba(0, 255, 255, 0.5)";
  
  if (score < 40) {
    colorClass = "text-destructive";
    dropShadowColor = "rgba(239, 68, 68, 0.5)";
  } else if (score < 70) {
    colorClass = "text-amber-500";
    dropShadowColor = "rgba(245, 158, 11, 0.5)";
  } else {
    colorClass = "text-emerald-500";
    dropShadowColor = "rgba(16, 185, 129, 0.5)";
  }

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Background track */}
      <svg className="absolute transform -rotate-90" width={size} height={size}>
        <circle
          className="text-muted/30"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        
        {/* Progress indicator */}
        <motion.circle
          className={colorClass}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{ filter: `drop-shadow(0 0 6px ${dropShadowColor})` }}
        />
      </svg>
      
      {/* Inner score text */}
      <div className="absolute flex flex-col items-center justify-center">
        <motion.span 
          className="text-3xl font-bold font-mono tracking-tighter"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {animatedScore}
        </motion.span>
        <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Score</span>
      </div>
    </div>
  );
}
