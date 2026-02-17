"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function BookmarkList({ bookmarks, onRefresh }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editUrl, setEditUrl] = useState("");
  const [loadingId, setLoadingId] = useState(null);

 const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this bookmark?"
  );

  if (!confirmDelete) return;

  setLoadingId(id);

  await supabase
    .from("bookmarks")
    .delete()
    .eq("id", id);

  setLoadingId(null);
  onRefresh();
};

  const handleUpdate = async (id) => {
    setLoadingId(id);

    await supabase
      .from("bookmarks")
      .update({ title: editTitle, url: editUrl })
      .eq("id", id);

    setEditingId(null);
    setLoadingId(null);
    onRefresh();
  };

  if (!bookmarks.length) {
    return <p>No bookmarks found.</p>;
  }

  return (
    <ul className="space-y-3">
      {bookmarks.map((bookmark) => (
        <li
          key={bookmark.id}
          className="border p-4 rounded shadow flex justify-between items-center"
        >
          {editingId === bookmark.id ? (
            <div className="flex flex-col gap-2 w-full mr-4">
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="border p-1 rounded"
              />
              <input
                value={editUrl}
                onChange={(e) => setEditUrl(e.target.value)}
                className="border p-1 rounded"
              />
              <button
                onClick={() => handleUpdate(bookmark.id)}
                disabled={loadingId === bookmark.id}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                {loadingId === bookmark.id ? "Saving..." : "Save"}
              </button>
            </div>
          ) : (
            <>
              <div>
                <h3 className="font-semibold">{bookmark.title}</h3>
                <a
                  href={bookmark.url}
                  target="_blank"
                  className="text-blue-500 underline"
                >
                  {bookmark.url}
                </a>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setEditingId(bookmark.id);
                    setEditTitle(bookmark.title);
                    setEditUrl(bookmark.url);
                  }}
                  className="text-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(bookmark.id)}
                  disabled={loadingId === bookmark.id}
                  className="text-red-600"
                >
                  {loadingId === bookmark.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
