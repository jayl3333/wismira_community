import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Supplier, AuditStatus } from "../types/supplier";
import { MOCK_SUPPLIERS as INITIAL } from "./mockSuppliers";

// ═══════════════════════════════════════════════════════
// Shared mutable supplier store
// All pages read/write from this single source of truth.
// ═══════════════════════════════════════════════════════

interface SupplierStoreCtx {
  suppliers: Supplier[];
  /** Approve a pending supplier */
  approve: (id: string) => void;
  /** Reject a pending supplier */
  reject: (id: string) => void;
  /** Delete a supplier */
  remove: (id: string) => void;
  /** Add a new supplier */
  add: (s: Supplier) => void;
  /** Full update (edit) a supplier */
  update: (s: Supplier) => void;
  /** Update a supplier's audit status */
  setStatus: (id: string, status: AuditStatus) => void;
}

const SupplierStoreContext = createContext<SupplierStoreCtx>(null!);

export function SupplierStoreProvider({ children }: { children: ReactNode }) {
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => [...INITIAL]);

  const approve = useCallback((id: string) => {
    setSuppliers((prev) => prev.map((s) => (s.id === id ? { ...s, auditStatus: "approved" as AuditStatus } : s)));
  }, []);

  const reject = useCallback((id: string) => {
    setSuppliers((prev) => prev.map((s) => (s.id === id ? { ...s, auditStatus: "rejected" as AuditStatus } : s)));
  }, []);

  const setStatus = useCallback((id: string, status: AuditStatus) => {
    setSuppliers((prev) => prev.map((s) => (s.id === id ? { ...s, auditStatus: status } : s)));
  }, []);

  const remove = useCallback((id: string) => {
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const add = useCallback((s: Supplier) => {
    setSuppliers((prev) => [...prev, s]);
  }, []);

  const update = useCallback((s: Supplier) => {
    setSuppliers((prev) => prev.map((x) => (x.id === s.id ? s : x)));
  }, []);

  return (
    <SupplierStoreContext.Provider value={{ suppliers, approve, reject, remove, add, update, setStatus }}>
      {children}
    </SupplierStoreContext.Provider>
  );
}

export function useSupplierStore() {
  return useContext(SupplierStoreContext);
}

/** Convenience: get only approved suppliers */
export function useApprovedSuppliers(): Supplier[] {
  const { suppliers } = useSupplierStore();
  return suppliers.filter((s) => s.auditStatus === "approved");
}
