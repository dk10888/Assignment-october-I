import React, { useState } from "react";
import Inputform from "./components/inputform";
import PasswordList from "./components/passwordlist";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  // This key will change whenever we need to refresh the password list
  const [refreshKey, setRefreshKey] = useState(0);

  // Function to refresh the password list
  const handlePasswordAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">LockByte Password Manager</h1>

      {/* Form to add new password */}
      <Inputform passwordadd={handlePasswordAdded} />

      {/* Password list */}
      <div className="w-full max-w-2xl mt-10">
        <PasswordList refreshKey={refreshKey} />
      </div>

      {/* Toast notifications */}
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} />
    </div>
  );
};

export default App;
