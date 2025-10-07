import React, { useEffect, useState } from "react";

const PasswordList = ({ refreshKey, setEditData }) => {
  const [plist, setPlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (password, id) => {
    navigator.clipboard.writeText(password);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const fetchPasswords = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/api/password/all");
      const data = await res.json();
      setPlist(data);
    } catch (error) {
      console.error("Failed to fetch password history:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      const res = await fetch(`http://localhost:3000/api/password/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete password");
      setPlist((prev) => prev.filter((item) => item._id !== id));
      alert("Password deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error deleting password");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    fetchPasswords();
  }, [refreshKey]);

  if (loading) return <div className="text-center py-10 text-gray-500 animate-pulse">Loading...</div>;

  if (plist.length === 0)
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 transition-colors">
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-100 mb-2">No passwords saved yet</h3>
        <p className="text-gray-500 dark:text-gray-300 text-sm text-center max-w-xs">
          Your saved passwords will appear here. Add a new password using the form above to get started.
        </p>
      </div>
    );

  return (
    <div className="mt-6 max-h-96 overflow-y-auto space-y-4">
      {plist.map((item) => (
        <div
          key={item._id}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-4 flex justify-between items-center transition hover:shadow-xl hover:scale-[1.02]"
        >
          <div>
            <h4 className="text-gray-900 dark:text-gray-100 font-semibold text-lg">{item.name}</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">{item.email}</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-mono truncate">{item.password}</p>
            {item.title && <p className="text-gray-500 dark:text-gray-400 text-sm">Title: {item.title}</p>}
            {item.url && <p className="text-gray-500 dark:text-gray-400 text-sm truncate">URL: {item.url}</p>}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                if (setEditData) setEditData(item);
                handleDelete(item._id);
              }}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-3 py-1.5 rounded-lg shadow transition active:scale-95"
            >
              Edit
            </button>

            <button
              onClick={() => handleCopy(item.password, item._id)}
              disabled={copiedId === item._id}
              className={`${
                copiedId === item._id ? "bg-green-500 cursor-default" : "bg-blue-700 hover:bg-blue-900"
              } text-white font-medium px-3 py-1.5 rounded-lg shadow transition active:scale-95`}
            >
              {copiedId === item._id ? "Copied!" : "Copy"}
            </button>

            <button
              onClick={() => handleDelete(item._id)}
              disabled={deletingId === item._id}
              className={`${
                deletingId === item._id ? "bg-red-400 cursor-not-allowed" : "bg-red-700 hover:bg-red-900"
              } text-white font-medium px-3 py-1.5 rounded-lg shadow transition active:scale-95`}
            >
              {deletingId === item._id ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PasswordList;
