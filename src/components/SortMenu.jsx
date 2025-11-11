import React, { useState, useRef, useEffect } from "react";

function SortMenu({ sortConfig, onSortChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSortSelect = (field, order) => {
    onSortChange({ field, order });
    setIsOpen(false);
  };

  const getSortLabel = () => {
    if (!sortConfig.field) return "Sort by";
    const fieldLabel = sortConfig.field === "createdAt" ? "Date" : "Name";
    const orderLabel = sortConfig.order === "asc" ? "↑" : "↓";
    return `${fieldLabel} ${orderLabel}`;
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800/80 bg-neutral-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-300 transition hover:border-blue-500 hover:text-white"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 4h18l-8 8v6l-4 4v-8z"
          ></path>
        </svg>
        {getSortLabel()}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl shadow-black/40 z-10">
          <div className="p-2">
            <div className="mb-2 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Sort by
            </div>

            <button
              type="button"
              onClick={() => handleSortSelect("name", "asc")}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                sortConfig.field === "name" && sortConfig.order === "asc"
                  ? "bg-blue-600 text-white"
                  : "text-neutral-300 hover:bg-neutral-800"
              }`}
            >
              Name (A → Z)
            </button>

            <button
              type="button"
              onClick={() => handleSortSelect("name", "desc")}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                sortConfig.field === "name" && sortConfig.order === "desc"
                  ? "bg-blue-600 text-white"
                  : "text-neutral-300 hover:bg-neutral-800"
              }`}
            >
              Name (Z → A)
            </button>

            <div className="my-2 border-t border-neutral-800"></div>

            <button
              type="button"
              onClick={() => handleSortSelect("createdAt", "desc")}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                sortConfig.field === "createdAt" && sortConfig.order === "desc"
                  ? "bg-blue-600 text-white"
                  : "text-neutral-300 hover:bg-neutral-800"
              }`}
            >
              Date (Newest first)
            </button>

            <button
              type="button"
              onClick={() => handleSortSelect("createdAt", "asc")}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                sortConfig.field === "createdAt" && sortConfig.order === "asc"
                  ? "bg-blue-600 text-white"
                  : "text-neutral-300 hover:bg-neutral-800"
              }`}
            >
              Date (Oldest first)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SortMenu;
