import React, { useContext, useMemo, useState } from "react";
import { UserContext } from "../context/UserContext";
import UserCard from "../components/UserCard";
import SearchFilter from "../components/SearchFilter";
import Spinner from "../components/Spinner";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { users, loading, error, lastVisited } = useContext(UserContext);
  const [q, setQ] = useState("");
  const [company, setCompany] = useState("");

  const companyList = useMemo(() => {
    const setC = new Set(users.map((u) => u.company?.name).filter(Boolean));
    return Array.from(setC);
  }, [users]);

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchQ =
        q.trim() === "" ||
        [u.name, u.email].join(" ").toLowerCase().includes(q.toLowerCase());
      const matchC = company === "" || u.company?.name === company;
      return matchQ && matchC;
    });
  }, [users, q, company]);

  if (loading) return <Spinner />;
  if (error)
    return (
      <div className="text-center text-red-600 font-medium mt-10">
        Error: {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white px-6 py-8 rounded-2xl shadow-inner">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">User Dashboard</h2>
          <p className="text-gray-500 text-sm mt-1">
            Manage users, filter by company, and view user details
          </p>
        </div>
        <div className="mt-3 sm:mt-0 text-sm bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full shadow">
          Total Users: {users.length}
        </div>
      </div>

      <SearchFilter
        q={q}
        setQ={setQ}
        companyList={companyList}
        company={company}
        setCompany={setCompany}
      />

      {lastVisited && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 text-sm bg-indigo-50 border-l-4 border-indigo-400 px-4 py-2 rounded"
        >
          Last visited: <b>{lastVisited.name}</b> (ID: {lastVisited.id})
        </motion.div>
      )}

      {filtered.length === 0 ? (
        <div className="text-center text-gray-500 py-16 text-lg">
          No users found 😕
        </div>
      ) : (
        <motion.div
          layout
          className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((u) => (
            <motion.div
              key={u.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <UserCard user={u} highlight={lastVisited?.id === u.id} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
