import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { baseUrl, logOutUser } from '../services/auth';


function Navbar() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    console.log(userId, 'userId');

    if (userId) {
      fetch (`${baseUrl}/users/${userId}`)
      .then((response) => response.json())
      .then((data) => setUser(data))
    }

  },[])


  const handleLogout = ()=> {
    logOutUser();
    window.location.href("/");
  }


  return (
    <header>
      <nav className="shadow-sm sticky top-0 z-50 bg-white">
        <div className="flex justify-between items-center max-w-6xl mx-auto py-5 px-4">
          
          <Link to="/" className="text-2xl font-bold">
            Real Estate
          </Link>

          <ul className="flex items-center gap-6">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>

            <li>
              <NavLink to="/properties">Properties</NavLink>
            </li>

            

            {!user && (
              <>
              
              <li>
              <NavLink to="/login">Login</NavLink>
            </li>


              <li>
              <NavLink
                to="/register"
                className="bg-blue-700 text-blue-50 px-4 py-2 rounded-sm"
              >
                Register
              </NavLink>
            </li>
              </>
            )}

            

            {user && (
              <>
                <li>
              <NavLink to="/add-properties">Add Properties</NavLink>
            </li>

                <li>
              <NavLink to="/my-properties">MyProperties</NavLink>
            </li>

                <li>
              <NavLink to="/dashboard">Dashboard</NavLink>
            </li>

            <li>
              <NavLink onClick={handleLogout} className="bg-red-700 text-blue-50 px-4 py-2 rounded-sm" to="/logout">Logout</NavLink>
            </li>
              </>
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Navbar