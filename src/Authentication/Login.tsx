

import React, { useState } from "react";
import type { FormEvent } from "react";
import { useUser } from "../context/userContext";
import { Link } from "react-router-dom";

// Define the shape for the local state (input values)
interface LoginFormData {
  email: string;
  password: string;
}

// 🎯 SPECIFIED DEMO CREDENTIALS
const DEMO_EMAIL = "demo@gmail.com";
const DEMO_PASSWORD = "1234";

const Login: React.FC = () => {
  const { login, loading } = useUser();

  // 🛠️ MODIFICATION: Initialize the state with demo credentials
  const [formData, setFormData] = useState<LoginFormData>({
    email: DEMO_EMAIL, // Pre-filled email
    password: DEMO_PASSWORD, // Pre-filled password
  });
  
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null); // Clear previous errors on input change
  };

  // Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill in both email and password.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // The login function is exposed by the context
      await login(formData);
      // Success is handled by the context (navigation to '/')
    } catch (err: any) {
      // Handle API errors
      // Note: If you're using Axios, err.response?.data?.message is the correct way
      const errorMessage = err.response?.data?.message || "Login failed. Please check your credentials.";
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-center text-indigo-600">
          Sign In
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address (Demo: {DEMO_EMAIL})
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password (Demo: {DEMO_PASSWORD})
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 text-sm text-red-700 bg-red-100 border border-red-400 rounded-md" role="alert">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting || loading}
              className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                isSubmitting || loading
                  ? "bg-indigo-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              }`}
            >
              {isSubmitting || loading ? "Logging In..." : "Login"}
            </button>
          </div>
        </form>

        {/* Signup Link - Added back for completeness */}
        <div className="text-sm text-center">
            Don't have an account? 
            <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
              Sign up
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;