import { Link } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AXIOS_API from "../api/api"


export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false
  });


  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  if (!formData.termsAccepted) {
    alert("Please accept the Terms & Conditions");
    return;
  }

  try {
    const { name, email, password } = formData;

    await AXIOS_API.post("/user/auth/signup", {
      name,
      email,
      password,
    });

    alert("Account created successfully!");
    navigate("/");
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "Something went wrong."
    );
  }
};

  return (
    <div className="min-h-screen  flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center items-center bg-blue-700 text-white p-10">
          <h1 className="text-5xl font-bold mb-4">
            CRM System
          </h1>

          <p className="text-center text-blue-100 text-lg">
            Create an account and start managing your customers
            efficiently.
          </p>

         
        </div>

        {/* Right Section */}
        <div className="p-10 flex flex-col justify-center">

          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Create Account
          </h2>

          <p className="text-gray-500 mb-8">
            Fill in the details below to register.
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>

            {/* Name */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>

              <div className="flex items-center border rounded-xl px-4 py-3 focus-within:border-blue-500">
                <User size={20} className="text-gray-400 mr-3" />
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full outline-none"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>

              <div className="flex items-center border rounded-xl px-4 py-3 focus-within:border-blue-500">
                <Mail size={20} className="text-gray-400 mr-3" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full outline-none"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>

              <div className="flex items-center border rounded-xl px-4 py-3 focus-within:border-blue-500">
                <Lock size={20} className="text-gray-400 mr-3" />
                <input
                  type="password"
                  name="password"
                  required
                  placeholder="Create a password"
                  className="w-full outline-none"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Confirm Password
              </label>

              <div className="flex items-center border rounded-xl px-4 py-3 focus-within:border-blue-500">
                <Lock size={20} className="text-gray-400 mr-3" />
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  placeholder="Confirm your password"
                  className="w-full outline-none"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">

            {/* Terms */}
            <input
              type="checkbox"
              name="termsAccepted"
              className="accent-blue-600"
              checked={formData.termsAccepted}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  termsAccepted: e.target.checked,
                }))
              }
            />

            <span className="text-sm text-gray-600">
              I agree to the Terms & Conditions
            </span>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-300"
        >
          Create Account
        </button>
      </form>


      <p className="mt-6 text-center text-gray-600">
        Already have an account?

        <Link
          to="/"
          className="text-blue-600 font-semibold ml-2 hover:underline"
        >
          Login
        </Link>
      </p>

    </div>

      </div >
    </div >
  );
}