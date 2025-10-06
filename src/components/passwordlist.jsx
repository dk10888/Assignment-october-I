import React, { useEffect, useState } from "react";

const PasswordList = ({ refreshKey }) => {
  const [plist, setPlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

const handleCopy = (password, id) => {
  navigator.clipboard.writeText(password);
  setCopiedId(id);

  setTimeout(() => setCopiedId(null), 2000); // Reset after 2s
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

  // 🔹 Delete password by ID
  const handleDelete = async (id) => {
    try {
      setDeletingId(id);

      const res = await fetch(`http://localhost:3000/api/password/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete password");
      }

      // Update list instantly without full refetch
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

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500 animate-pulse">
        Loading password history...
      </div>
    );
  }

  if (plist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-xl shadow-md border border-gray-200">
        <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mb-4">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>

        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          No passwords saved yet
        </h3>
        <p className="text-gray-500 text-sm text-center max-w-xs">
          Your saved passwords will appear here. Add a new password using the form above to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 max-h-96 overflow-y-auto space-y-4">
      {plist.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 flex justify-between items-center transition hover:shadow-xl hover:scale-[1.02]"
        >
          <div>
            <h4 className="text-gray-900 font-semibold text-lg">{item.name}</h4>
            <p className="text-gray-600 text-sm">{item.email}</p>
            <p className="text-gray-500 text-sm font-mono truncate">{item.password}</p>
          </div>

          <div className="flex gap-2">
           <button
  onClick={() => handleCopy(item.password, item._id)}
  disabled={copiedId === item._id}
  className={`${
    copiedId === item._id
      ? "bg-green-500 cursor-default"
      : "bg-blue-700 hover:bg-blue-900"
  } text-white font-medium px-3 py-1.5 rounded-lg shadow transition active:scale-95`}
>
  {copiedId === item._id ? "Copied!" : "Copy"}
</button>


            <button
              onClick={() => handleDelete(item._id)}
              disabled={deletingId === item._id}
              className={`${
                deletingId === item._id
                  ? "bg-red-400 cursor-not-allowed"
                  : "bg-red-700 hover:bg-red-900"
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
