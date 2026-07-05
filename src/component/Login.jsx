import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { useState } from "react";
import AXIOS_API from "../api/api";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await AXIOS_API.post(
        "/user/auth/login",
        formData
      );

      // Save token
      localStorage.setItem("token", response.data.token);

      // Save user
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Login Successful");

      navigate("/dashboard"); // Change to your home page
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left */}
        <div className="hidden md:flex flex-col justify-center items-center bg-blue-700 text-white p-10">
          <h1 className="text-5xl font-bold mb-5">
            CRM System
          </h1>

          <p className="text-center text-lg text-blue-100">
            Manage Customers, Leads and Business
            in one beautiful dashboard.
          </p>

          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/business-management-4480452-3721840.png"
            alt=""
            className="w-96 mt-10"
          />
        </div>

        {/* Right */}

        <div className="p-10 flex flex-col justify-center">

          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome Back 👋
          </h2>

          <p className="text-gray-500 mb-8">
            Login to continue
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>

            <div>
              <label className="font-medium text-gray-700">
                Email
              </label>

              <div className="mt-2 flex items-center border rounded-xl px-4 py-3">
                <Mail className="text-gray-400 mr-3" size={20} />

                <input
                  type="email"
                  placeholder="Enter email"
                  required
                  className="outline-none w-full"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>

              <label className="font-medium text-gray-700">
                Password
              </label>

              <div className="mt-2 flex items-center border rounded-xl px-4 py-3">
                <Lock className="text-gray-400 mr-3" size={20} />

                <input
                  type="password"
                  placeholder="Enter password"
                  required
                  className="outline-none w-full"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Login
            </button>

          </form>

          <p className="mt-6 text-center text-gray-600">
            Don't have an account?

            <Link
              to="/signup"
              className="text-blue-600 font-semibold ml-2"
            >
              Sign Up
            </Link>

          </p>

        </div>

      </div>
    </div>
  );
}