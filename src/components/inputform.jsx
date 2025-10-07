import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

const Inputform = ({ passwordadd, editData, setEditData }) => {
  const [form, setform] = useState({
    title: "",
    url: "",
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (editData) {
      setform(editData);
    }
  }, [editData]);

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const generatePassword = (length = 12) => {
    const charset =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);
    return Array.from(array, (x) => charset[x % charset.length]).join("");
  };

  const handleGenerate = () => {
    const newPassword = generatePassword();
    setform({ ...form, password: newPassword });
    toast.success("Password generated successfully!");
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (!form.password) {
      toast.error("Please generate a password first!");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");

      toast.success("Password saved successfully!");
      setform({ title: "", url: "", name: "", email: "", password: "" });
      if (passwordadd) passwordadd();
      if (setEditData) setEditData(null);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="flex justify-center items-start min-h-screen py-10 px-4">
      <form
        onSubmit={handlesubmit}
        className="mt-10 p-6 w-80 sm:w-96 md:w-[28rem] bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex flex-col gap-4 border border-gray-100 dark:border-gray-700 transition-colors"
      >
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 text-center mb-4">
          {editData ? "Edit Password" : "Add New Password"}
        </h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handlechange}
          className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-lg focus:ring-2 focus:ring-blue-400 transition-colors"
          required
        />

        <input
          type="url"
          name="url"
          placeholder="Website URL"
          value={form.url}
          onChange={handlechange}
          className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-lg focus:ring-2 focus:ring-blue-400 transition-colors"
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Username"
          value={form.name}
          onChange={handlechange}
          className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-lg focus:ring-2 focus:ring-blue-400 transition-colors"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handlechange}
          className="border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-lg focus:ring-2 focus:ring-blue-400 transition-colors"
          required
        />

        {form.password && (
          <div className="border border-gray-300 dark:border-gray-600 p-3 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100">
            <strong>Generated Password:</strong> {form.password}
          </div>
        )}

        <div className="flex justify-between">
          <button
            type="button"
            onClick={handleGenerate}
            className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg shadow-md transition"
          >
            Generate Password
          </button>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg shadow-md transition"
          >
            {editData ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Inputform;
