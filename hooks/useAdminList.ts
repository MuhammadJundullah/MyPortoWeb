import { useCallback, useDeferredValue, useEffect, useRef, useState } from "react";
import useKeyboardShortcut from "./useKeyboardShortcut";
import { useToast } from "./use-toast";

export function useAdminList<T>(resource: string, label: string, fields: (keyof T)[]) {
  const { toast, showToast } = useToast();
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setRefreshing] = useState(false);
  const [isRevalidating, setRevalidating] = useState(false);
  const [error, setError] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  useKeyboardShortcut(searchInputRef);
  const keyword = useDeferredValue(searchKeyword).toLowerCase();
  const filtered = keyword ? items.filter(item =>
    fields.some(field => String(item[field] ?? "").toLowerCase().includes(keyword))
  ) : items;

  const load = useCallback(async (signal?: AbortSignal) => {
    setError("");
    setIsLoading(true);
    setRefreshing(!signal);
    try {
      const response = await fetch(`/api/${resource}`, { signal });
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (!Array.isArray(result.data)) throw new Error();
      if (!signal?.aborted) setItems(result.data);
    } catch {
      if (!signal?.aborted) {
        const message = `Gagal memuat data ${label}.`;
        setError(message);
        showToast(message, "error");
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
        setRefreshing(false);
      }
    }
  }, [resource, label, showToast]);

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  async function handleRevalidate() {
    setRevalidating(true);
    try {
      const response = await fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paths: ["/"], tags: [resource] }),
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      showToast(`Data ${label} berhasil diperbarui.`, "success");
    } catch {
      showToast(`Gagal memperbarui data ${label}.`, "error");
    } finally {
      setRevalidating(false);
    }
  }

  return { toast, showToast, filtered, setItems, searchKeyword, setSearchKeyword,
    searchInputRef, isLoading, setIsLoading, error, isRefreshing,
    handleRefresh: () => load(), isRevalidating, handleRevalidate };
}
