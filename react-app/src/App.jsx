import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const limit = 10;

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setUsers(prev => [...prev, ...data.users]);   // إضافة دفعة جديدة
      setSkip(prev => prev + limit);                // تحضير الصفحة التالية
    } catch (e) {
      console.error("Failed to fetch users:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []); // أول تحميل مرة واحدة

  return (
    <div className="App">
      <header>
        <h1>User Profiles</h1>
      </header>
      <main>
        <div className="user-list-container">
          {users.map(user => (
            <div key={user.id} className="user-card">
              <img src={user.image} alt={user.firstName} />
              <p>{user.firstName} {user.lastName}</p>
            </div>
          ))}
        </div>
        <button onClick={fetchUsers} disabled={loading}>
          {loading ? "Loading..." : "Load More"}
        </button>
      </main>
    </div>
  );
}
