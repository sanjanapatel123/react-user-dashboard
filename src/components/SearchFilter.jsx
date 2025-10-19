import React from "react";
import { Search, X } from "lucide-react";

export default function SearchFilter({
  q,
  setQ,
  companyList,
  company,
  setCompany,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-8">
      {/* 🔍 Search Bar */}
      <div className="relative w-full md:w-1/2">
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full pl-9 pr-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
        />
      </div>

      {/* 🏢 Company Filter */}
      <div className="flex gap-2 items-center">
        <select
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
        >
          <option value="">All Companies</option>
          {companyList.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            setQ("");
            setCompany("");
          }}
          className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100 active:scale-95 transition"
        >
          <X size={14} /> Clear
        </button>
      </div>
    </div>
  );
}
