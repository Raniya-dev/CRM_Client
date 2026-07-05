import { useState } from "react";

import AXIOS_API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function AddCustomer() {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "Lead",
    avatarUrl: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await AXIOS_API.post(
        "/user/createcustomers",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Customer added successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        status: "Lead",
        avatarUrl: "",
        notes: "",
      });

      navigate("/dashboard");

    } catch (error) {
      console.error("Error:", error);

      console.log("Response:", error.response);
      console.log("Data:", error.response?.data);

      alert(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to add customer."
      );
    }
  }


  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-bold mb-8">
          Add Customer
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Name */}

          <div>
            <label className="font-medium">
              Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Customer Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Email */}

          <div>
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
              required
            />
          </div>

          {/* Phone */}

          <div>
            <label>Phone</label>

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
              required
            />
          </div>

          {/* Company */}

          <div>
            <label>Company</label>

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            />
          </div>

          {/* Status */}

          <div>
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            >
              <option value="Lead">Lead</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>





          {/* Notes */}

          <div>
            <label>Notes</label>

            <textarea
              rows="4"
              name="notes"
              placeholder="Customer Notes..."
              value={formData.notes}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl p-3"
            ></textarea>
          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={() =>{
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  company: "",
                  status: "Lead",
                  avatarUrl: "",
                  notes: "",
                })
                navigate("/dashboard")
              }}
              className="px-6 py-3 rounded-xl bg-gray-300 hover:bg-gray-400"
            >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
          >
            Save Customer
          </button>

      </div>

    </form>

    </div >

  </div >
);
}