"use client";
import { useEffect, useState } from "react";

export default function TodoForm({
  initialData = {},
  onSubmit,
  submitLabel = "Save Task",
}) {
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const [tag, setTag] = useState("");

  useEffect(() => {
    if (initialData.title) setTitle(initialData.title);
    if (typeof initialData.completed === "boolean")
      setCompleted(initialData.completed);
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return alert("Title can't be empty");
    onSubmit({ title: trimmed, completed, tag });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/40 backdrop-blur-lg border border-purple-300/40 
                 p-6 rounded-2xl shadow-xl space-y-6 transition-all duration-300 
                 hover:shadow-2xl dark:bg-gray-800/40 dark:border-gray-700/40"
    >
      {/* Title Input */}
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2"
        >
          Task Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Ship the Todo project"
          className="w-full px-4 py-3 rounded-lg border border-gray-600 
                     focus:outline-none focus:ring-2 focus:ring-purple-400 
                     bg-white/70 dark:bg-gray-700 backdrop-blur 
                     placeholder-gray-400 dark:text-white"
        />
      </div>

      {/* Tag Input */}
      <div>
        <label
          htmlFor="tag"
          className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2"
        >
          Tag (optional)
        </label>
        <input
          id="tag"
          type="text"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          placeholder="e.g. Work, School, Personal"
          className="w-full px-4 py-3 rounded-lg border border-gray-600 
                     focus:outline-none focus:ring-2 focus:ring-purple-400 
                     bg-white/70 dark:bg-gray-700 backdrop-blur 
                     placeholder-gray-400 dark:text-white"
        />
      </div>

      {/* Completed Checkbox */}
      <div className="flex items-center gap-3">
        <input
          id="completed"
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
          className="w-5 h-5 accent-purple-600"
        />
        <label
          htmlFor="completed"
          className="text-sm text-gray-700 dark:text-gray-200 font-medium"
        >
          Mark as completed
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 
                   text-white py-3 rounded-lg font-semibold hover:opacity-90 
                   transition"
      >
        {submitLabel}
      </button>
    </form>
  );
}
