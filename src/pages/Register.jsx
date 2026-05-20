import React, { useState } from 'react'
import { registerUser } from '../services/auth';

import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName) {
      setError("Please fill all the fields");
      return
    }

    if (!email) {
      setError("Please fill all the fields");
      return
    }

    if (!password) {
      setError("Please fill all the fields");
      return
    }

    if (!confirmPassword) {
      setError("Please fill all the fields");
      return
    }

    registerUser({ fullName, email, password, confirmPassword }).then((result) => {
      console.log(result);
      navigate('/login');
    });
  };

  return (
    <main className="py-12 px-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Create an Account
        </h1>

        <form
          onSubmit={handleSubmit}
          className=" p-5 rounded-xl shadow-2xl border border-gray-300 space-y-5 p-6"
        >
          {error && (
            <p className="rounded-lg bg-red-300 text-red-700 p-3">
              {error}
            </p>
          )}

          <label>
            <span className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </span>

            <input
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setError("");
              }}
              minLength={3}
              required
              type="text"
              className="w-full rounded-lg border border-gray-300 py-2 px-3"
            />

            <span className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </span>

            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              required
              type="email"
              className="w-full rounded-lg border border-gray-300 py-2 px-3 "
            />


            <span className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </span>

            <input
              type='password'
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              minLength={6}
              required
              type="password"
              className="w-full rounded-lg border border-gray-300 py-2 px-3 "
            />


            <span className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </span>

            <input
              type='password'
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError("");
              }}
              minLength={6}
              required
              type="password"
              className="w-full rounded-lg border border-gray-300 py-2 px-3 "
            />
          </label>

          <button
            className="bg-blue-600 rounded hover:bg-blue-500 text-white w-full py-2 mt-5"
            type="submit"
          >
            Register
          </button>

          {confirmPassword && password !== confirmPassword && (
            <p className="text-red-500 text-sm mt-2">
              Passwords do not match
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

export default Register