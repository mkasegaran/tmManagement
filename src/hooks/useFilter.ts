import { useState, useEffect } from "react";

export function useFilterButton<T>(items: T[], keys: (keyof T)[]) {
  const [query, setQuery] = useState<Partial<Record<keyof T, string>>>({});
  const [filtered, setFiltered] = useState<T[]>(items);

  // 🔹 وضعیت باز/بسته بودن فرم سرچ
  const [openSearch, setOpenSearch] = useState(false);

  useEffect(() => {
    setFiltered(items);
  }, [items]);

  const search = () => {
    const result = items.filter((item) =>
      keys.every((key) => {
        const value = query[key]?.trim().toLowerCase() ?? "";
        if (!value) return true;
        return String(item[key] ?? "")
          .toLowerCase()
          .includes(value);
      })
    );
    setFiltered(result);
  };

  const resetSearch = () => {
    setQuery({});
    setFiltered(items);
    setOpenSearch(false); // 🔹 فرم سرچ بسته می‌شود
  };

  return {
    filtered,
    query,
    setQuery,
    search,
    resetSearch,
    openSearch,
    setOpenSearch,
  };
}
