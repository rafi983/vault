import React, { useState } from "react";
import Header from "./components/Header";
import BookmarkForm from "./components/BookmarkForm";
import SearchBar from "./components/SearchBar";
import PasswordCardList from "./components/PasswordCardList";
import Footer from "./components/Footer";

function App() {
  const [bookmarks, setBookmarks] = useState([
    {
      id: 1,
      name: "Facebook",
      url: "facebook.com",
      category: "Social",
      username: "john.doe@email.com",
      password: "password123",
      color: "#3b82f6",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: 2,
      name: "YouTube",
      url: "youtube.com",
      category: "Video",
      username: "myaccount",
      password: "password123",
      color: "#ef4444",
      createdAt: new Date("2024-02-20"),
    },
    {
      id: 3,
      name: "Dribbble",
      url: "dribbble.com",
      category: "Design",
      username: "designer_pro",
      password: "password123",
      color: "#ec4899",
      createdAt: new Date("2024-03-10"),
    },
    {
      id: 4,
      name: "Twitch",
      url: "twitch.tv",
      category: "Streaming",
      username: "streamer_123",
      password: "password123",
      color: "#a855f7",
      createdAt: new Date("2024-04-05"),
    },
    {
      id: 5,
      name: "GitHub",
      url: "github.com",
      category: "Productivity",
      username: "devuser",
      password: "password123",
      color: "#737373",
      createdAt: new Date("2024-05-12"),
    },
    {
      id: 6,
      name: "Netflix",
      url: "netflix.com",
      category: "Entertainment",
      username: "user@email.com",
      password: "password123",
      color: "#dc2626",
      createdAt: new Date("2024-06-18"),
    },
    {
      id: 7,
      name: "Amazon",
      url: "amazon.com",
      category: "Shopping",
      username: "shopper@email.com",
      password: "password123",
      color: "#eab308",
      createdAt: new Date("2024-07-22"),
    },
    {
      id: 8,
      name: "Spotify",
      url: "spotify.com",
      category: "Music",
      username: "musiclover",
      password: "password123",
      color: "#22c55e",
      createdAt: new Date("2024-08-30"),
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ field: null, order: null });

  const handleAddBookmark = (newBookmark) => {
    setBookmarks([...bookmarks, { ...newBookmark, id: Date.now(), createdAt: new Date() }]);
  };

  return (
    <div className="bg-neutral-900 text-white min-h-screen">
      <Header />

      <BookmarkForm onAddBookmark={handleAddBookmark} />

      {/* Main Content */}
      <main className="p-8">
        <div className="max-w-7xl mx-auto space-y-10 px-4">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortConfig={sortConfig}
            onSortChange={setSortConfig}
          />

          <PasswordCardList
            bookmarks={bookmarks}
            searchQuery={searchQuery}
            sortConfig={sortConfig}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
