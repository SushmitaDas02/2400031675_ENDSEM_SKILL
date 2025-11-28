import React, { useState } from "react";
import useForm from "./useForm";

export default function LoginForm() {
  const { values, handleChange, resetForm } = useForm({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (u) => u.email === values.email && u.password === values.password
    );

    if (found) {
      setMessage(`✅ Login successful! Welcome, ${found.username} 👋`);
      resetForm();
    } else {
      setMessage("❌ Invalid email or password! (Register first)");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow-xl rounded-xl mt-6">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">
        Login
      </h2>

      {message && (
        <p className="text-center font-semibold mb-3">
          {message}
        </p>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={values.email}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={values.password}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
          required
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
          Login
        </button>
      </form>
    </div>
  );
}
