import { useCallback, useDeferredValue, useEffect, useRef, useState } from "react";
import useKeyboardShortcut from "./useKeyboardShortcut";
import { useToast } from "./use-toast";

const pageSize = 15;

export function useAdminList<T>(resource: string, label: string, fields?: (keyof T)[]) {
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
  // Existing callers with search fields filter a complete list locally.
  const paginated = !fields;
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [query, setQuery] = useState("");
  const request = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!paginated || searchKeyword.trim() === query) return;
    const timer = setTimeout(() => {
      setPage(1);
      setQuery(searchKeyword.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [paginated, searchKeyword, query]);

  const filtered = fields && keyword ? items.filter(item =>
    fields.some(field => String(item[field] ?? "").toLowerCase().includes(keyword))
  ) : items;

  const load = useCallback(async (refresh = false) => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    const { signal } = controller;
    setError("");
    setIsLoading(true);
    setRefreshing(refresh);
    try {
      // Fetch one extra row to detect the next page without a COUNT query.
      const params = new URLSearchParams({
        resource, q: query, skip: String((page - 1) * pageSize), take: String(pageSize + 1),
      });
      const url = paginated ? `/api/admin/list?${params}` : `/api/${resource}`;
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (!Array.isArray(result.data)) throw new Error();
      if (signal.aborted) return;
      if (page > 1 && !result.data.length) {
        setPage(page - 1);
        return;
      }
      setHasNext(paginated && result.data.length > pageSize);
      setItems(paginated ? result.data.slice(0, pageSize) : result.data);
    } catch {
      if (!signal.aborted) {
        const message = `Gagal memuat data ${label}.`;
        setError(message);
        showToast(message, "error");
      }
    } finally {
      if (!signal.aborted) {
        setIsLoading(false);
        setRefreshing(false);
      }
    }
  }, [resource, label, showToast, paginated, page, query]);

  useEffect(() => {
    void load();
    return () => request.current?.abort();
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
    page, setPage, hasNext, handleRefresh: () => load(true), isRevalidating, handleRevalidate };
}
