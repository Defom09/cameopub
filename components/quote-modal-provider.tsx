'use client'

import { createContext, useContext, useState } from 'react'
import { QuoteModal } from './quote-modal'

const QuoteModalContext = createContext<{ openQuoteModal: () => void } | null>(null)

export function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <QuoteModalContext.Provider value={{ openQuoteModal: () => setIsOpen(true) }}>
      {children}
      <QuoteModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </QuoteModalContext.Provider>
  )
}

export function useQuoteModal() {
  const context = useContext(QuoteModalContext)
  if (!context) {
    throw new Error('useQuoteModal must be used within QuoteModalProvider')
  }
  return context
}
