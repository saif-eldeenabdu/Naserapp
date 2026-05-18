"use client";

import { useState, useRef, useEffect } from "react";
import { useChatStore } from "@/lib/store";
import { BiasAnalysis } from "@/lib/types";
import AnalysisResult from "./AnalysisResult";
import AnalysisSkeleton from "./AnalysisSkeleton";
import { Send, User, Bot, ShieldAlert, FileText, AlertCircle } from "lucide-react";

interface ChatInterfaceProps {
  sessionId: string;
}

export default function ChatInterface({ sessionId }: ChatInterfaceProps) {
  const { sessions, addMessage, updateMessage } = useChatStore();
  const session = sessions.find((s) => s.id === sessionId);

  const [sourceMaterial, setSourceMaterial] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [session?.messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceMaterial.trim() || !authorName.trim() || isLoading) return;

    setError(null);
    const userMsgId = addMessage(sessionId, {
      role: "user",
      content: `Analyze bias for author: **${authorName}**`,
      sourceMaterial: sourceMaterial.trim(),
      authorName: authorName.trim(),
    });

    const assistantMsgId = addMessage(sessionId, {
      role: "assistant",
      content: "loading",
    });

    setIsLoading(true);
    const capturedSource = sourceMaterial.trim();
    const capturedAuthor = authorName.trim();
    setSourceMaterial("");
    setAuthorName("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceMaterial: capturedSource,
          authorName: capturedAuthor,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Analysis failed");
      }

      const data = await res.json() as { analysis: BiasAnalysis };
      updateMessage(sessionId, assistantMsgId, {
        content: "complete",
        analysis: data.analysis,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setError(msg);
      updateMessage(sessionId, assistantMsgId, {
        content: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const isSubmitDisabled =
    !sourceMaterial.trim() || !authorName.trim() || isLoading;

  if (!session) return null;

  return (
    <div className="flex h-full flex-col">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
        {session.messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/20 ring-1 ring-violet-500/30">
              <ShieldAlert className="h-8 w-8 text-violet-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-zinc-200">
                AI Bias Detector
              </h2>
              <p className="mt-1.5 max-w-sm text-sm text-zinc-500">
                Submit source material and an author name below. The AI will
                analyze the content for potential biases based on historical
                context and writing patterns.
              </p>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              {[
                "Political bias detection",
                "Affiliation mapping",
                "Language analysis",
                "Credibility scoring",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-500 ring-1 ring-zinc-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6">
            {session.messages.map((msg) => (
              <div key={msg.id}>
                {msg.role === "user" ? (
                  <div className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-700 ring-1 ring-zinc-600">
                      <User className="h-3.5 w-3.5 text-zinc-400" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="rounded-xl bg-zinc-800/60 p-4 ring-1 ring-zinc-700/50">
                        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                          Author
                        </p>
                        <p className="mt-1 text-sm font-medium text-zinc-200">
                          {msg.authorName}
                        </p>
                        {msg.sourceMaterial && (
                          <>
                            <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                              Source Material
                            </p>
                            <p className="mt-1 line-clamp-3 text-sm text-zinc-400">
                              {msg.sourceMaterial}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600/30 ring-1 ring-violet-500/40">
                      <Bot className="h-3.5 w-3.5 text-violet-400" />
                    </div>
                    <div className="flex-1">
                      {msg.content === "loading" ? (
                        <AnalysisSkeleton />
                      ) : msg.content === "error" ? (
                        <div className="flex items-center gap-2 rounded-xl bg-red-900/20 p-4 ring-1 ring-red-500/30">
                          <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                          <p className="text-sm text-red-300">
                            Analysis failed. Please try again.
                          </p>
                        </div>
                      ) : msg.analysis ? (
                        <AnalysisResult
                          analysis={msg.analysis}
                          authorName={msg.authorName ?? "Unknown Author"}
                        />
                      ) : null}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Error banner */}
      {error && (
        <div className="mx-6 mb-2 flex items-center gap-2 rounded-lg bg-red-900/20 px-4 py-2.5 ring-1 ring-red-500/30">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
          <p className="flex-1 text-sm text-red-300">{error}</p>
          <button
            onClick={() => setError(null)}
            className="text-xs text-red-400 hover:text-red-200"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Input form */}
      <div className="border-t border-zinc-800 bg-zinc-900/80 px-6 py-4 backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Author Name */}
            <div className="sm:col-span-1">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                <User className="h-3 w-3" />
                Author Name
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. John Smith"
                disabled={isLoading}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2.5 text-sm text-zinc-200 placeholder-zinc-600 outline-none transition-colors focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            {/* Source Material */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                <FileText className="h-3 w-3" />
                Source Material
              </label>
              <div className="relative">
                <textarea
                  value={sourceMaterial}
                  onChange={(e) => setSourceMaterial(e.target.value)}
                  placeholder="Paste article text or URL here..."
                  disabled={isLoading}
                  rows={3}
                  className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2.5 pr-12 text-sm text-zinc-200 placeholder-zinc-600 outline-none transition-colors focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isSubmitDisabled}
                  className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white transition-colors hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-500"
                  title="Run Analysis"
                >
                  {isLoading ? (
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-zinc-700">
            Analysis is AI-generated and for informational purposes only. Results may not reflect actual author bias.
          </p>
        </form>
      </div>
    </div>
  );
}
