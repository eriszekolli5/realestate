import React, { useState } from 'react'
import { loginUser } from '../services/auth';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit =(e) => {
    e.preventDefault();
    setError("");
    loginUser(email, password)
    .then(() => {
      window.location.href = "/";
    }).catch((error) => {
      setError(error);
    })
  }

  return (
     <main className='px-4 py-12'>
      <div className='max-w-md mx-auto'>
        <h1 className="text-3xl font-bold mb-6 text-center">Sign In</h1>
        <form onSubmit={handleSubmit} className=" p-5 rounded-xl shadow-2xl border border-gray-300 space-y-5 p-6">


           <label>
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
              type="text"
              className="w-full rounded-lg border border-gray-300 py-2 px-3"
            />
           </label>

           <label>
             <span className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </span>

            <input
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              required
              type="password"
              className="w-full rounded-lg border border-gray-300 py-2 px-3"
            />
           </label>

           <button
            className="bg-blue-600 rounded hover:bg-blue-500 text-white w-full py-2 mt-5"
            type="submit"
          >
            Login
          </button>
        </form>

      </div>

     </main>
  )
}

export default Login