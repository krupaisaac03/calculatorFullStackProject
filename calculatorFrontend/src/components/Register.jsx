import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from "react-router-dom";

/**
 * This component renders the user registration form.
 * It collects the user's name, email, and password,
 * sends the registration request to the backend API,
 * and redirects the user to the login page after
 * successful registration.
 *
 * Features:
 * - Controlled form inputs using React state
 * - API communication using Axios
 * - Error handling for failed registrations
 * - Navigation using React Router
 */

const Register = () => {
  const [input, setInput] = useState({
    name: '',
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:8000/api/auth/register",
        input,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true
        }
      );
      console.log(response.data);
      navigate("/login");
    }
    
    catch (error) {
      console.error('Error registering user:', error);
      alert('Error registering user / User Already Exists. Please try again.');
    }

  }



  return (
    <div className="flex flex-col md:flex-row items-center justify-center bg-gray-900 min-h-screen px-4">

      {/* Form Card */}
      <div className="bg-gray-800 text-white w-full md:w-[45%] h-auto ml-0 md:ml-20 mt-10 mb-10 rounded-2xl shadow-2xl flex items-center justify-center p-8">

        <form className="flex flex-col gap-5 w-full max-w-sm" onSubmit={handleSubmit}>
          <h1 className="text-3xl font-bold text-center mb-2">Register</h1>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-300">Username</label>
            <input
              type="text"
              value={input.name}
              onChange={(e) => setInput({ ...input, name: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              value={input.email}
              onChange={(e) => setInput({ ...input, email: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-300">Password</label>
            <input
              type="password"
              value={input.password}
              onChange={(e) => setInput({ ...input, password: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-all duration-300 font-semibold"
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="w-full mt-2 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-all duration-300 font-semibold"
          >
            Existing User? Login
          </button>
        </form>
      </div>

      {/* Image */}
      <div className="w-full md:w-[45%] flex justify-center mb-10 md:mb-0">
        <img
          className="w-full max-w-md h-auto rounded-2xl shadow-2xl object-cover"
          src="https://media.istockphoto.com/id/185257540/photo/calculator.jpg?b=1&s=612x612&w=0&k=20&c=eKIeqL_gRWNpwLcwog3k7w5AG0fKBeAkhJGIoBT-bLM="
          alt="calculator"
        />
      </div>

    </div>
  )
}

export default Register