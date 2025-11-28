import React from "react";
import LoginForm from "./components/LoginForm";
import RegistrationForm from "./components/RegistrationForm";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl text-center font-bold mb-6 text-purple-700">
        User Authentication System
      </h1>

      <RegistrationForm />
      <LoginForm />
    </div>
  );
}
