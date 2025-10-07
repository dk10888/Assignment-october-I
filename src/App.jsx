import React, { useState } from "react";
import Inputform from "./components/inputform";
import PasswordList from "./components/passwordlist";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [editData, setEditData] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const handlePasswordAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

 const toggleDarkMode = () => {
  setDarkMode(prev => !prev);
  if (!darkMode) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
};


  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 transition-colors duration-300 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 relative">
      
      {/* Dark mode button in top-right corner */}
      <button
        onClick={toggleDarkMode}
        className="absolute top-4 right-4 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-4 py-2 rounded-lg shadow-md transition"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      {/* Title centered above form */}
      <h1 className="text-3xl font-bold text-center mb-6">
        LockByte Password Manager
      </h1>

      <Inputform
        passwordadd={handlePasswordAdded}
        editData={editData}
        setEditData={setEditData}
      />

      <div className="w-full max-w-2xl mt-10">
        <PasswordList refreshKey={refreshKey} setEditData={setEditData} />
      </div>

      <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} />
    </div>
  );
};

export default App;
