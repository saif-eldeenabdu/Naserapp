"use client";

import { useEffect } from "react";
import { useChatStore } from "@/lib/store";
import Sidebar from "@/components/Sidebar";
import ChatInterface from "@/components/ChatInterface";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function Home() {
  const { activeChatId, sessions, createSession } = useChatStore();

  // Create an initial session on first load if none exist
  useEffect(() => {
    if (sessions.length === 0) {
      createSession();
    }
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950">
      <Sidebar />

      <main className="flex flex-1 flex-col overflow-hidden">
        {activeChatId ? (
          <ChatInterface key={activeChatId} sessionId={activeChatId} />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-800 ring-1 ring-zinc-700">
              <ShieldAlert className="h-8 w-8 text-zinc-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-zinc-400">
                No Analysis Selected
              </h2>
              <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-zinc-600">
                <ArrowLeft className="h-3.5 w-3.5" />
                Select or create an analysis from the sidebar
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
