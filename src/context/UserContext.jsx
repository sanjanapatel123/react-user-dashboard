import React, { createContext, useState, useEffect } from 'react'
import { fetchUsers } from '../api/users'


export const UserContext = createContext(null)


export function UserProvider({ children }) {
const [users, setUsers] = useState([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)
const [lastVisited, setLastVisited] = useState(() => {
try {
return JSON.parse(localStorage.getItem('lastVisited')) || null
} catch (e) { return null }
})


useEffect(() => {
setLoading(true)
fetchUsers()
.then(data => { setUsers(data); setError(null) })
.catch(err => setError(err.message || 'Failed to fetch'))
.finally(() => setLoading(false))
}, [])


useEffect(() => {
if (lastVisited) localStorage.setItem('lastVisited', JSON.stringify(lastVisited))
}, [lastVisited])


return (
<UserContext.Provider value={{ users, setUsers, loading, error, lastVisited, setLastVisited }}>
{children}
</UserContext.Provider>
)
}