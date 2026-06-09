"use client";

import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { Chat, Message, MessageStatus } from "@/types";
import { CURRENT_USER, INITIAL_CHATS } from "@/data/mock-data";
import { useLocalStorage } from "@/hooks/use-local-storage";

const STORAGE_KEY = "whatsapp-ui-chats-v3";

interface ChatContextValue {
  chats: Chat[];
  activeChatId: string | null;
  activeChat: Chat | undefined;
  currentUser: typeof CURRENT_USER;
  searchQuery: string;
  isTyping: boolean;
  isHydrated: boolean;
  setActiveChatId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  sendMessage: (text: string) => void;
  setIsTyping: (typing: boolean) => void;
  filteredChats: Chat[];
}

const ChatContext = createContext<ChatContextValue | null>(null);

function generateId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function advanceMessageStatus(
  chats: Chat[],
  chatId: string,
  messageId: string,
  status: MessageStatus
): Chat[] {
  return chats.map((chat) => {
    if (chat.id !== chatId) return chat;
    return {
      ...chat,
      messages: chat.messages.map((msg) =>
        msg.id === messageId ? { ...msg, status } : msg
      ),
    };
  });
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [chats, setChats, isHydrated] = useLocalStorage<Chat[]>(
    STORAGE_KEY,
    INITIAL_CHATS
  );
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId),
    [chats, activeChatId]
  );

  const filteredChats = useMemo(() => {
    if (!searchQuery.trim()) return chats;
    const query = searchQuery.toLowerCase();
    return chats.filter(
      (chat) =>
        chat.contact.name.toLowerCase().includes(query) ||
        chat.lastMessage?.toLowerCase().includes(query)
    );
  }, [chats, searchQuery]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!activeChatId || !text.trim()) return;

      const messageId = generateId();
      const timestamp = Date.now();

      const newMessage: Message = {
        id: messageId,
        chatId: activeChatId,
        text: text.trim(),
        timestamp,
        senderId: CURRENT_USER.id,
        status: "sent",
      };

      setChats((prev) =>
        prev.map((chat) => {
          if (chat.id !== activeChatId) return chat;
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: text.trim(),
            lastMessageTime: timestamp,
          };
        })
      );

      setTimeout(() => {
        setChats((prev) =>
          advanceMessageStatus(prev, activeChatId, messageId, "delivered")
        );
      }, 800);

      setTimeout(() => {
        setChats((prev) =>
          advanceMessageStatus(prev, activeChatId, messageId, "read")
        );
      }, 2000);
    },
    [activeChatId, setChats]
  );

  useEffect(() => {
    if (!activeChatId) return;
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId ? { ...chat, unreadCount: 0 } : chat
      )
    );
  }, [activeChatId, setChats]);

  const value: ChatContextValue = {
    chats,
    activeChatId,
    activeChat,
    currentUser: CURRENT_USER,
    searchQuery,
    isTyping,
    isHydrated,
    setActiveChatId,
    setSearchQuery,
    sendMessage,
    setIsTyping,
    filteredChats,
  };

  return (
    <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
}
