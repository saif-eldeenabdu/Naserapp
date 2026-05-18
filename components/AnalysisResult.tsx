"use client";

import { BiasAnalysis } from "@/lib/types";
import BiasScoreGauge from "./BiasScoreGauge";
import {
  Building2,
  Clock,
  Globe,
  FileText,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

interface AnalysisResultProps {
  analysis: BiasAnalysis;
  authorName: string;
}

interface DetailCardProps {
  icon: React.ReactNode;
  title: string;
  content: string;
}

function DetailCard({ icon, title, content }: DetailCardProps) {
  return (
    <div className="rounded-xl bg-zinc-800/40 p-4 ring-1 ring-zinc-700/50">
      <div className="mb-2.5 flex items-center gap-2">
        <div className="text-violet-400">{icon}</div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
          {title}
        </h4>
      </div>
      <p className="text-sm leading-relaxed text-zinc-300">{content}</p>
    </div>
  );
}

export default function AnalysisResult({ analysis, authorName }: AnalysisResultProps) {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <CheckCircle className="h-4 w-4 text-violet-400" />
        <p className="text-sm font-medium text-zinc-300">
          Analysis complete for{" "}
          <span className="font-semibold text-violet-300">{authorName}</span>
        </p>
        <span className="ml-auto text-xs text-zinc-600">
          {new Date(analysis.analyzedAt).toLocaleTimeString()}
        </span>
      </div>

      {/* Bias Score Gauge */}
      <BiasScoreGauge score={analysis.biasScore} level={analysis.biasLevel} />

      {/* Summary */}
      <div className="rounded-xl bg-zinc-800/40 p-4 ring-1 ring-zinc-700/50">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Summary
        </p>
        <p className="text-sm leading-relaxed text-zinc-200">{analysis.summary}</p>
      </div>

      {/* Affiliations */}
      <div className="rounded-xl bg-zinc-800/40 p-4 ring-1 ring-zinc-700/50">
        <div className="mb-3 flex items-center gap-2">
          <Building2 className="h-4 w-4 text-violet-400" />
          <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Identified Affiliations
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {analysis.affiliations.map((affiliation, i) => (
            <span
              key={i}
              className="rounded-full bg-violet-600/15 px-3 py-1 text-xs font-medium text-violet-300 ring-1 ring-violet-500/30"
            >
              {affiliation}
            </span>
          ))}
        </div>
      </div>

      {/* Historical Context */}
      <DetailCard
        icon={<Clock className="h-4 w-4" />}
        title="Historical Context"
        content={analysis.historicalContext}
      />

      {/* Detailed Analysis */}
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Detailed Breakdown
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <DetailCard
            icon={<Globe className="h-4 w-4" />}
            title="Political Bias"
            content={analysis.detailedAnalysis.politicalBias}
          />
          <DetailCard
            icon={<CheckCircle className="h-4 w-4" />}
            title="Source Credibility"
            content={analysis.detailedAnalysis.sourceCredibility}
          />
          <DetailCard
            icon={<MessageCircle className="h-4 w-4" />}
            title="Language Analysis"
            content={analysis.detailedAnalysis.languageAnalysis}
          />
          <DetailCard
            icon={<FileText className="h-4 w-4" />}
            title="Factual Accuracy"
            content={analysis.detailedAnalysis.factualAccuracy}
          />
        </div>
      </div>
    </div>
  );
}
