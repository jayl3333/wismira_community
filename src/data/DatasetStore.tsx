import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Dataset } from "../types/dataset";
import { MOCK_DATASETS as INITIAL } from "./mockDatasets";

interface DatasetStoreCtx {
  datasets: Dataset[];
  add: (d: Dataset) => void;
  update: (d: Dataset) => void;
  remove: (id: string) => void;
  /** Get datasets belonging to a specific supplier */
  bySupplier: (supplierId: string) => Dataset[];
}

const Ctx = createContext<DatasetStoreCtx>(null!);

export function DatasetStoreProvider({ children }: { children: ReactNode }) {
  const [datasets, setDatasets] = useState<Dataset[]>(() => [...INITIAL]);

  const add = useCallback((d: Dataset) => setDatasets((p) => [d, ...p]), []);
  const update = useCallback((d: Dataset) => setDatasets((p) => p.map((x) => (x.id === d.id ? d : x))), []);
  const remove = useCallback((id: string) => setDatasets((p) => p.filter((x) => x.id !== id)), []);
  const bySupplier = useCallback((sid: string) => datasets.filter((d) => d.supplierId === sid), [datasets]);

  return <Ctx.Provider value={{ datasets, add, update, remove, bySupplier }}>{children}</Ctx.Provider>;
}

export function useDatasetStore() { return useContext(Ctx); }
