import React, { createContext, useContext, useState } from 'react';
import { initialDraft } from './data';

const LoanContext = createContext(null);

export function LoanProvider({ children }) {
  const [draft, setDraft] = useState(initialDraft);
  const updateSection = (section, patch) => setDraft(current => ({ ...current, [section]: { ...current[section], ...patch } }));
  return <LoanContext.Provider value={{ draft, updateSection }}>{children}</LoanContext.Provider>;
}

export function useLoan() {
  const context = useContext(LoanContext);
  if (!context) throw new Error('useLoan must be used inside LoanProvider');
  return context;
}
