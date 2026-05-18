"use client";

import { BiasAnalysis } from "@/lib/types";

interface BiasScoreGaugeProps {
  score: number;
  level: BiasAnalysis["biasLevel"];
}

const levelColors: Record<BiasAnalysis["biasLevel"], string> = {
  Low: "text-emerald-400",
  Moderate: "text-yellow-400",
  High: "text-orange-400",
  "Very High": "text-red-400",
};

const levelBg: Record<BiasAnalysis["biasLevel"], string> = {
  Low: "bg-emerald-500",
  Moderate: "bg-yellow-500",
  High: "bg-orange-500",
  "Very High": "bg-red-500",
};

const levelRing: Record<BiasAnalysis["biasLevel"], string> = {
  Low: "ring-emerald-500/30",
  Moderate: "ring-yellow-500/30",
  High: "ring-orange-500/30",
  "Very High": "ring-red-500/30",
};

export default function BiasScoreGauge({ score, level }: BiasScoreGaugeProps) {
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (score / 100) * circumference;

  const strokeColor: Record<BiasAnalysis["biasLevel"], string> = {
    Low: "#10b981",
    Moderate: "#eab308",
    High: "#f97316",
    "Very High": "#ef4444",
  };

  return (
    <div className={`flex items-center gap-5 rounded-xl bg-zinc-800/60 p-5 ring-1 ${levelRing[level]}`}>
      <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 80 80">
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="hsl(216 34% 17%)"
            strokeWidth="6"
          />
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke={strokeColor[level]}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="relative z-10 text-center">
          <span className={`text-xl font-bold ${levelColors[level]}`}>{score}%</span>
        </div>
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-zinc-500">Bias Score</p>
        <p className={`mt-1 text-2xl font-bold ${levelColors[level]}`}>{level}</p>
        <div className="mt-2 flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${levelBg[level]}`} />
          <p className="text-xs text-zinc-400">
            {score < 25
              ? "Minimal bias detected"
              : score < 50
              ? "Some bias patterns present"
              : score < 75
              ? "Notable bias identified"
              : "Strong bias indicators found"}
          </p>
        </div>
      </div>
    </div>
  );
}
