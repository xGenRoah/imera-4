'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

/**
 * Generic modal/dialog state, decoupled from any specific modal's content.
 * Consumers call `openModal(<SomeComponent />)` and the provider renders
 * whatever was passed via a portal at the root of the tree (wired up in
 * app/layout.tsx). This keeps modal *content* (built later — e.g. a project
 * detail lightbox) fully decoupled from modal *plumbing*.
 */
interface ModalContextValue {
  content: ReactNode | null;
  isOpen: boolean;
  openModal: (content: ReactNode) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ReactNode | null>(null);

  const openModal = useCallback((node: ReactNode) => setContent(node), []);
  const closeModal = useCallback(() => setContent(null), []);

  const value = useMemo<ModalContextValue>(
    () => ({ content, isOpen: content !== null, openModal, closeModal }),
    [content, openModal, closeModal],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal(): ModalContextValue {
  const context = useContext(ModalContext);
  if (!context) throw new Error('useModal must be used within a ModalProvider');
  return context;
}
