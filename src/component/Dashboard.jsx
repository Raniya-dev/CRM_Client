import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import {
  Users,
  UserCheck,
  UserPlus,
  UserX
} from "lucide-react";

import { useEffect, useState } from "react";
import axios from "axios";
import AXIOS_API from "../api/api";
import CustomerCard from "./CustomerCard";
import {useNavigate} from "react-router-dom"



export default function Dashboard() {

  const [customers, setCustomers] = useState([]);
const [loading, setLoading] = useState(true);

const navigate = useNavigate();

useEffect(() => {
  fetchCustomers();
}, []);

const fetchCustomers = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await AXIOS_API.get("/user/getallcustomers", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

   
    setCustomers(res.data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
const totalCustomers = customers.length;

const activeCustomers = customers.filter(
  (customer) => customer.status === "Active"
).length;

const leadCustomers = customers.filter(
  (customer) => customer.status === "Lead"
).length;

const inactiveCustomers = customers.filter(
  (customer) => customer.status === "Inactive"
).length;

const handleView = (customer) => {
  console.log("View:", customer);
};

const handleEdit = (id) => {
  navigate(`/editcustomer/${id}`);
};

const handleDelete = async (customer) => {
  if (!window.confirm("Delete this customer?")) return;

  try {
    const token = localStorage.getItem("token");

    await AXIOS_API.delete(
      `/user/deletecustomer/${customer._id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setCustomers((prev) =>
      prev.filter((c) => c._id !== customer._id)
    );

    alert("Customer deleted");
  } catch (error) {
    console.error(error);
  }
};

 

  if (loading) {
  return (
    <div className="flex justify-center items-center h-screen">
      Loading...
    </div>
  );
}

  return (
    <div className="flex bg-gray-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          {/* Statistics */}

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white rounded-2xl shadow p-6 flex justify-between">

              <div>

                <p className="text-gray-500">
                  Customers
                </p>

                <h2 className="text-3xl font-bold mt-2">
                 {totalCustomers}
                </h2>

              </div>

              <Users className="text-blue-600" size={40} />

            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex justify-between">

              <div>

                <p className="text-gray-500">
                  Active
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {activeCustomers}
                </h2>

              </div>

              <UserCheck
                className="text-green-600"
                size={40}
              />

            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex justify-between">

              <div>

                <p className="text-gray-500">
                  Leads
                </p>

                <h2 className="text-3xl font-bold mt-2">
                 {leadCustomers}
                </h2>

              </div>

              <UserPlus
                className="text-yellow-500"
                size={40}
              />

            </div>

            <div className="bg-white rounded-2xl shadow p-6 flex justify-between">

              <div>

                <p className="text-gray-500">
                  Inactive
                </p>

                <h2 className="text-3xl font-bold mt-2">
                 {inactiveCustomers}
                </h2>

              </div>

              <UserX
                className="text-red-500"
                size={40}
              />

            </div>

          </div>

          {/* Recent Customers */}

          

     <div className="bg-white rounded-2xl shadow mt-10">
  <div className="p-6 border-b">
    <h2 className="text-2xl font-semibold">
      Recent Customers
    </h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
    {customers.length > 0 ? (
      customers.map((customer) => (
        <CustomerCard
          key={customer._id}
          customer={customer}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))
    ) : (
      <div className="col-span-full text-center text-gray-500 py-10">
        No customers found.
      </div>
    )}
  </div>
</div>

          </div>

        </div>

      </div>

    
  );
}