import {
  Mail,
  Phone,
  Building2,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CustomerCard({
  customer,
  onEdit,
  onDelete,
}) {
  const navigate = useNavigate();

  const handleView = () => {
    navigate(`/customer/${customer._id}`);
  };

const handleEdit = (id) => {
  navigate(`/editcustomer/${id}`);
};

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">

      {/* Cover */}
      <div className="h-20 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

      {/* Avatar */}
      <div className="flex justify-center -mt-10">
        <img
          src={
            customer.avatarUrl ||
            `https://ui-avatars.com/api/?name=${customer.name}`
          }
          alt={customer.name}
          className="w-20 h-20 rounded-full border-4 border-white object-cover"
        />
      </div>

      {/* Details */}
      <div className="p-6 text-center">

        <h2 className="text-xl font-bold text-gray-800">
          {customer.name}
        </h2>

        <p className="text-gray-500">{customer.company}</p>

        <span
          className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${customer.status === "active"
              ? "bg-green-100 text-green-700"
              : customer.status === "lead"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
        >
          {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
        </span>

        <div className="mt-6 space-y-3 text-left">

          <div className="flex items-center gap-3">
            <Mail className="text-blue-600" size={18} />
            <span>{customer.email}</span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="text-green-600" size={18} />
            <span>{customer.phone}</span>
          </div>

          <div className="flex items-center gap-3">
            <Building2 className="text-purple-600" size={18} />
            <span>{customer.company}</span>
          </div>

        </div>

        <div className="flex justify-center gap-3 mt-8">

          {/* View */}
          <button
            onClick={handleView}
            className="bg-blue-100 p-3 rounded-xl hover:bg-blue-200"
          >
            <Eye className="text-blue-700" size={18} />
          </button>

          {/* Edit */}
          <button
            onClick={() => onEdit(customer._id)}
            className="bg-yellow-100 p-3 rounded-xl hover:bg-yellow-200"
          >
            <Pencil className="text-yellow-700" size={18} />
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(customer)}
            className="bg-red-100 p-3 rounded-xl hover:bg-red-200"
          >
            <Trash2 className="text-red-700" size={18} />
          </button>

        </div>

      </div>
    </div>
  );
}