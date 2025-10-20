import { Link,Navigate,useLocation ,useNavigate } from "react-router";
import React, { useContext } from 'react'
import AuthContext from "../context/AuthContext";
const Login = () => {


  const { userSignIn, setUser, setError } = useContext(AuthContext);

  const location = useLocation();
  const navigate = useNavigate()
    

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value
    const password = e.target.password.value
    userSignIn(email, password).then(result => {
      setUser(result.user)
      alert("log in successful")
      navigate(`${location.state ? location.state : "/"}`)
     
    }).then(error => {
      setError(error)
    })
    };
  
  
  return (
    <div className=" flex items-center justify-center mt-20">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-sm border border-pink-100">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Welcome Back 👋
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Email
            </label>
            <input
              name="email"
              required
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>

          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>

          <button
            
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg shadow-md transition duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-5">
          Don’t have an account?{" "}
          <Link
            to="/auth/register"
            className="text-pink-500 font-semibold hover:underline hover:text-pink-600"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
