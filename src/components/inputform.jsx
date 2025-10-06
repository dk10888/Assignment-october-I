import React, { useState } from "react";
import { toast } from "react-toastify";

const Inputform = ({ passwordadd }) => {
  const [form, setform] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      toast.success("Password submitted successfully");
      setform({ name: "", email: "", password: "" });
      if (passwordadd) passwordadd();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-50 py-10">
      <form
        onSubmit={handlesubmit}
        className="mt-10 p-6 w-80 sm:w-96 md:w-[28rem] bg-white rounded-2xl shadow-xl flex flex-col gap-4 border border-gray-100"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
          Add New Password
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handlechange}
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handlechange}
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handlechange}
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg shadow-md transition self-center"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Inputform;
