import React, { useState } from "react";
import useForm from "./useForm";

export default function RegistrationForm() {
  const { values, handleChange, resetForm } = useForm({
    username: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user already exists
    const userExists = users.some(
      (u) => u.email === values.email || u.username === values.username
    );

    if (userExists) {
      setMessage("❌ User already registered!");
      return;
    }

    // Save new user
    users.push(values);
    localStorage.setItem("users", JSON.stringify(users));

    setMessage("✅ Registration successful!");
    resetForm();
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow-xl rounded-xl mt-6">
      <h2 className="text-2xl font-bold text-center mb-4 text-green-600">
        Create Account
      </h2>

      {message && (
        <p className="text-center mb-3 font-semibold">
          {message}
        </p>
      )}

      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          value={values.username}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
          required
        />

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

        <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition">
          Register
        </button>
      </form>
    </div>
  );
}
