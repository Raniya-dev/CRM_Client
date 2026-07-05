import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Mail,
  Phone,
  Building2,
  Calendar,
  StickyNote,
  Pencil,
  Trash2,
} from "lucide-react";


import AXIOS_API from "../api/api"

export default function CustomerDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);




useEffect(() => {
  const fetchCustomer = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await AXIOS_API.get(
        `/user/getcustomer/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

     

      setCustomer(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  fetchCustomer();
}, [id]);

  if (!customer)
    return (
      <div className="text-center mt-20 text-xl">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Cover */}

        <div className="h-40 bg-gradient-to-r from-blue-600 to-cyan-500"></div>


     

        <div className="p-8">

          <h1 className="text-3xl font-bold text-center">
            {customer.name}
          </h1>

          <p className="text-center text-gray-500 mt-2">
            {customer.company}
          </p>

          <div className="flex justify-center mt-4">

            <span
              className={`px-5 py-2 rounded-full text-white ${
                customer.status === "Active"
                  ? "bg-green-500"
                  : customer.status === "Lead"
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            >
              {customer.status}
            </span>

          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-10">

            <div className="flex items-center gap-3">
              <Mail className="text-blue-600" />
              {customer.email}
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-green-600" />
              {customer.phone}
            </div>

            <div className="flex items-center gap-3">
              <Building2 className="text-purple-600" />
              {customer.company}
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="text-orange-600" />
              Joined :
              {new Date(customer.createdAt).toLocaleDateString()}
            </div>

          </div>

          <div className="mt-8">

            <h2 className="text-xl font-bold flex items-center gap-2 mb-3">
              <StickyNote />
              Notes
            </h2>

            <div className="bg-gray-100 rounded-xl p-5">
              {customer.notes || "No Notes"}
            </div>

          </div>

          <div className="mt-10 flex justify-center gap-4">

         

            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 bg-gray-300 rounded-xl"
            >
              Back
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}