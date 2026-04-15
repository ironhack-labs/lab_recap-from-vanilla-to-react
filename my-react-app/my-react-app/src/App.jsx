import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);

  const limit = 10;

  const fetchUsers = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
      );

      const data = await response.json();

      setUsers((prevUsers) => [...prevUsers, ...data.users]);

      setSkip((prevSkip) => prevSkip + limit);
    } catch (error) {
      console.log("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>User Profiles</h1>
      <p>{users.length}</p>
      <div className="user-list-container">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <img src={user.image} alt={user.firstName} />
            <p>
              {user.firstName} {user.lastName}
            </p>
          </div>
        ))}
      </div>

      <button onClick={fetchUsers} disabled={loading}>
        {loading ? "Loading..." : "Load More"}
      </button>
    </div>
  );
}

export default App;