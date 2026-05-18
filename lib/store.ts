"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { ChatSession, Message } from "./types";
import { generateId } from "./utils";

interface ChatStore {
  sessions: ChatSession[];
  activeChatId: string | null;

  createSession: () => string;
  deleteSession: (id: string) => void;
  setActiveChat: (id: string) => void;
  addMessage: (chatId: string, message: Omit<Message, "id" | "timestamp">) => string;
  updateMessage: (chatId: string, messageId: string, updates: Partial<Message>) => void;
  getActiveSession: () => ChatSession | null;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      sessions: [],
      activeChatId: null,

      createSession: () => {
        const id = generateId();
        const newSession: ChatSession = {
          id,
          title: "New Analysis",
          messages: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({
          sessions: [newSession, ...state.sessions],
          activeChatId: id,
        }));
        return id;
      },

      deleteSession: (id: string) => {
        set((state) => {
          const remaining = state.sessions.filter((s) => s.id !== id);
          const newActiveId =
            state.activeChatId === id
              ? remaining.length > 0
                ? remaining[0].id
                : null
              : state.activeChatId;
          return { sessions: remaining, activeChatId: newActiveId };
        });
      },

      setActiveChat: (id: string) => {
        set({ activeChatId: id });
      },

      addMessage: (chatId: string, message: Omit<Message, "id" | "timestamp">) => {
        const msgId = generateId();
        const fullMessage: Message = {
          ...message,
          id: msgId,
          timestamp: Date.now(),
        };
        set((state) => ({
          sessions: state.sessions.map((s) => {
            if (s.id !== chatId) return s;
            const updatedMessages = [...s.messages, fullMessage];
            const firstUserMsg = updatedMessages.find((m) => m.role === "user");
            const title = firstUserMsg?.authorName
              ? `Analysis: ${firstUserMsg.authorName}`
              : "New Analysis";
            return {
              ...s,
              messages: updatedMessages,
              title,
              updatedAt: Date.now(),
            };
          }),
        }));
        return msgId;
      },

      updateMessage: (chatId: string, messageId: string, updates: Partial<Message>) => {
        set((state) => ({
          sessions: state.sessions.map((s) => {
            if (s.id !== chatId) return s;
            return {
              ...s,
              messages: s.messages.map((m) =>
                m.id === messageId ? { ...m, ...updates } : m
              ),
              updatedAt: Date.now(),
            };
          }),
        }));
      },

      getActiveSession: () => {
        const { sessions, activeChatId } = get();
        if (!activeChatId) return null;
        return sessions.find((s) => s.id === activeChatId) ?? null;
      },
    }),
    {
      name: "bias-detector-chats",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
