import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { InquiryMessage } from "../types/knowledge";
import { MOCK_MESSAGES as INITIAL } from "./mockMessages";

interface MessageStoreCtx {
  messages: InquiryMessage[];
  add: (m: InquiryMessage) => void;
  markRead: (id: string) => void;
  markAllRead: (supplierId?: string) => void;
  unreadCount: (supplierId?: string) => number;
}

const Ctx = createContext<MessageStoreCtx>(null!);

/** 消息共享 Store — 咨询表单提交后实时同步到消息中心 */
export function MessageStoreProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<InquiryMessage[]>([...INITIAL]);

  const add = useCallback((m: InquiryMessage) => setMessages((p) => [m, ...p]), []);

  const markRead = useCallback((id: string) => setMessages((p) => p.map((m) => (m.id === id ? { ...m, read: true } : m))), []);

  const markAllRead = useCallback((supplierId?: string) => {
    setMessages((p) => p.map((m) => (!supplierId || m.supplierId === supplierId ? { ...m, read: true } : m)));
  }, []);

  const unreadCount = useCallback((supplierId?: string) => {
    return messages.filter((m) => !m.read && (!supplierId || m.supplierId === supplierId)).length;
  }, [messages]);

  return <Ctx.Provider value={{ messages, add, markRead, markAllRead, unreadCount }}>{children}</Ctx.Provider>;
}

export function useMessageStore() { return useContext(Ctx); }
