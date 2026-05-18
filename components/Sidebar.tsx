"use client";

import { useChatStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import {
  MessageSquare,
  Plus,
  Trash2,
  ShieldAlert,
  ChevronRight,
} from "lucide-react";

export default function Sidebar() {
  const { sessions, activeChatId, createSession, deleteSession, setActiveChat } =
    useChatStore();

  const handleNewChat = () => {
    createSession();
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteSession(id);
  };

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-zinc-800 bg-zinc-900">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-zinc-800 px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
          <ShieldAlert className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-100">Bias Detector</p>
          <p className="text-xs text-zinc-500">AI-Powered Analysis</p>
        </div>
      </div>

      {/* New Analysis button */}
      <div className="p-3">
        <button
          onClick={handleNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-500 hover:bg-violet-600/10 hover:text-violet-300"
        >
          <Plus className="h-4 w-4" />
          New Analysis
        </button>
      </div>

      {/* Sessions list */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-2 pb-4">
        {sessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
            <MessageSquare className="h-8 w-8 text-zinc-700" />
            <p className="text-xs text-zinc-600">No analyses yet</p>
            <p className="text-xs text-zinc-700">Start a new analysis above</p>
          </div>
        ) : (
          <div className="space-y-0.5">
            {sessions.map((session) => {
              const isActive = session.id === activeChatId;
              return (
                <div
                  key={session.id}
                  onClick={() => setActiveChat(session.id)}
                  className={`group flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 transition-colors ${
                    isActive
                      ? "bg-violet-600/20 text-violet-300"
                      : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                  }`}
                >
                  <MessageSquare
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isActive ? "text-violet-400" : "text-zinc-600"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium leading-tight">
                      {session.title}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-600">
                      {formatDate(session.updatedAt)}
                    </p>
                  </div>
                  {isActive && (
                    <ChevronRight className="h-3 w-3 shrink-0 text-violet-500" />
                  )}
                  <button
                    onClick={(e) => handleDelete(e, session.id)}
                    className={`shrink-0 rounded p-0.5 transition-colors ${
                      isActive
                        ? "text-violet-400 opacity-0 hover:bg-violet-600/30 hover:text-violet-200 group-hover:opacity-100"
                        : "text-zinc-600 opacity-0 hover:bg-zinc-700 hover:text-red-400 group-hover:opacity-100"
                    }`}
                    title="Delete session"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-zinc-800 px-4 py-3">
        <p className="text-xs text-zinc-600">
          {sessions.length} {sessions.length === 1 ? "analysis" : "analyses"} saved
        </p>
      </div>
    </aside>
  );
}
