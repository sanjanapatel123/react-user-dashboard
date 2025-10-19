// import React, { useEffect, useState, useContext } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { fetchUserById } from '../api/users'
// import Spinner from '../components/Spinner'
// import { UserContext } from '../context/UserContext'

// export default function UserDetails() {
// const { id } = useParams()
// const navigate = useNavigate()
// const { setLastVisited } = useContext(UserContext)

// const [user, setUser] = useState(null)
// const [loading, setLoading] = useState(true)
// const [error, setError] = useState(null)

// useEffect(() => {
// setLoading(true)
// fetchUserById(id)
// .then(data => {
// setUser(data)
// setError(null)
// setLastVisited({ id: data.id, name: data.name })
// })
// .catch(err => setError(err.message || 'Failed to fetch'))
// .finally(() => setLoading(false))
// }, [id])

// if (loading) return <Spinner />
// if (error) return <div className="text-center text-red-600">Error: {error}</div>
// }

import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchUserById } from "../api/users";
import Spinner from "../components/Spinner";
import { UserContext } from "../context/UserContext";
import { ArrowLeft, Mail, Phone, Globe, Building2, MapPin } from "lucide-react";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setLastVisited } = useContext(UserContext);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchUserById(id)
      .then((data) => {
        setUser(data);
        setError(null);
        setLastVisited({ id: data.id, name: data.name });
      })
      .catch((err) => setError(err.message || "Failed to fetch"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (error)
    return <div className="text-center text-red-600 mt-10">Error: {error}</div>;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white flex flex-col items-center py-10 px-6">
      {/* Back Button */}
      <div className="w-full max-w-3xl mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-indigo-700 hover:text-indigo-900 font-medium mb-2"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
      </div>

      {/* Card Container */}
      <div className="bg-white w-full max-w-3xl shadow-lg rounded-2xl border border-gray-100 p-8 transition hover:shadow-xl">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b pb-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
            <p className="text-sm text-gray-500 mt-1">User ID: {user.id}</p>
          </div>
          <div className="mt-3 sm:mt-0">
            <span className="px-4 py-1.5 text-xs font-semibold bg-indigo-100 text-indigo-800 rounded-full">
              {user.company?.name || "No Company"}
            </span>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-gray-700">
              <Mail size={16} className="text-indigo-500" />
              <span>{user.email}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <Phone size={16} className="text-indigo-500" />
              <span>{user.phone}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-700">
              <Globe size={16} className="text-indigo-500" />
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline text-indigo-600"
              >
                {user.website}
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-2 text-gray-700">
              <MapPin size={16} className="text-indigo-500 mt-1" />
              <div>
                <p>
                  {user.address?.suite}, {user.address?.street}
                </p>
                <p>
                  {user.address?.city}, {user.address?.zipcode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 text-gray-700">
              <Building2 size={16} className="text-indigo-500 mt-1" />
              <div>
                <p className="font-semibold">{user.company?.name}</p>
                <p className="text-sm italic text-gray-500">
                  {user.company?.catchPhrase}
                </p>
                <p className="text-xs text-gray-400">
                  {user.company?.bs?.toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
