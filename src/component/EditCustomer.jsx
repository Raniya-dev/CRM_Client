import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AXIOS_API from "../api/api";
// import axios from "../api/axios";

export default function EditCustomer() {
  const { id } = useParams();
 

  const navigate = useNavigate();



  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "lead",
    avatarUrl: "",
    notes: "",
  });

 useEffect(() => {
  const fetchCustomer = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await AXIOS_API.get(`/user/getcustomer/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFormData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  fetchCustomer();
}, [id]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

const updateCustomer = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    await AXIOS_API.put(
      `/user/updatecustomer/${id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Customer Updated Successfully");

    navigate("/dashboard");
  } catch (error) {
    console.error(error);
    alert("Update failed");
  }
};

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        <h1 className="text-3xl font-bold mb-8">
          Edit Customer
        </h1>

        <form
          onSubmit={updateCustomer}
          className="space-y-5"
        >

          <input
            type="text"
            name="name"
            placeholder="Customer Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <input
            type="text"
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          >
            <option value="active">Active</option>
            <option value="lead">Lead</option>
            <option value="inactive">Inactive</option>
          </select>

          <input
            type="text"
            name="avatarUrl"
            placeholder="Avatar URL"
            value={formData.avatarUrl}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <textarea
            rows="4"
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
            className="w-full border rounded-xl p-3"
          />

          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-3 bg-gray-300 rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
            >
              Update Customer
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}