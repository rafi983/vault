import React, { useMemo } from "react";
import PasswordCard from "./PasswordCard";

function PasswordCardList({ bookmarks, searchQuery, sortConfig }) {
  const filteredAndSortedBookmarks = useMemo(() => {
    let filtered = [...bookmarks];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (bookmark) =>
          bookmark.name.toLowerCase().includes(query) ||
          bookmark.url.toLowerCase().includes(query)
      );
    }

    // Sort bookmarks
    if (sortConfig.field) {
      filtered.sort((a, b) => {
        let aValue, bValue;

        if (sortConfig.field === "name") {
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
        } else if (sortConfig.field === "createdAt") {
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
        }

        if (sortConfig.order === "asc") {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    }

    return filtered;
  }, [bookmarks, searchQuery, sortConfig]);

  if (filteredAndSortedBookmarks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="rounded-full bg-neutral-800/50 p-6 mb-6">
          <svg
            className="h-16 w-16 text-neutral-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-semibold text-neutral-300 mb-2">
          No bookmarks found
        </h3>
        <p className="text-sm text-neutral-500">
          {searchQuery
            ? "Try adjusting your search terms"
            : "Add your first bookmark to get started"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {filteredAndSortedBookmarks.map((bookmark) => (
        <PasswordCard
          key={bookmark.id}
          name={bookmark.name}
          url={bookmark.url}
          category={bookmark.category}
          username={bookmark.username}
          password={bookmark.password}
          color={bookmark.color}
        />
      ))}
    </div>
  );
}

export default PasswordCardList;

