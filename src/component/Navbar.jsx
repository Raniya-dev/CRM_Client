import { Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white shadow px-8 py-5 flex justify-between items-center">

      <h2 className="text-3xl font-bold text-gray-700">
        Dashboard
      </h2>

      <div className="flex items-center gap-6">


        <Bell
          className="text-gray-600 cursor-pointer"
          size={24}
        />

        <UserCircle
          className="text-blue-600 cursor-pointer"
          size={38}
        />

      </div>

    </header>
  );
}