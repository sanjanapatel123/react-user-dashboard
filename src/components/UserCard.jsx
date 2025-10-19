import React from "react";
import { Link } from "react-router-dom";
import { Building2, Mail } from "lucide-react";

export default function UserCard({ user, highlight }) {
  return (
    <div
      className={`p-5 rounded-xl shadow-md bg-white border hover:shadow-lg transition relative overflow-hidden ${
        highlight ? "ring-2 ring-indigo-400" : ""
      }`}
    >
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
        <p className="flex items-center gap-1 text-gray-600 text-sm">
          <Mail size={14} /> {user.email}
        </p>
        <p className="flex items-center gap-1 text-gray-500 text-sm mt-1">
          <Building2 size={14} /> {user.company?.name}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <Link
          to={`/user/${user.id}`}
          className="text-sm font-medium text-indigo-600 border border-indigo-200 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition"
        >
          View Details
        </Link>

        {highlight && (
          <span className="text-xs text-indigo-600 font-semibold animate-pulse">
            Last Visited
          </span>
        )}
      </div>
    </div>
  );
}
