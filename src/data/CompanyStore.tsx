import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Company } from "../types/company";
import { MOCK_COMPANIES as INITIAL } from "./mockCompanies";

interface CompanyStoreCtx {
  companies: Company[];
  add: (c: Company) => void;
  update: (c: Company) => void;
  remove: (id: string) => void;
}

const Ctx = createContext<CompanyStoreCtx>(null!);

export function CompanyStoreProvider({ children }: { children: ReactNode }) {
  const [companies, setCompanies] = useState<Company[]>(() => [...INITIAL]);

  const add = useCallback((c: Company) => setCompanies((p) => [c, ...p]), []);
  const update = useCallback((c: Company) => setCompanies((p) => p.map((x) => (x.id === c.id ? c : x))), []);
  const remove = useCallback((id: string) => setCompanies((p) => p.filter((x) => x.id !== id)), []);

  return <Ctx.Provider value={{ companies, add, update, remove }}>{children}</Ctx.Provider>;
}

export function useCompanyStore() { return useContext(Ctx); }
