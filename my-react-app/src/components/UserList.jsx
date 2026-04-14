import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);
  const limit = 10;

  const fetchUsers = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const response = await fetch(
        `https://dummyjson.com/users?limit=${limit}&skip=${skip}`,
      );
      const data = await response.json();

      // Merge new users with existing ones
      setUsers((prevUsers) => [...prevUsers, ...data.users]);
      setSkip((prevSkip) => prevSkip + limit);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <div id="user-list-container">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
            <h3>
              {user.firstName} {user.lastName}
            </h3>
          </div>
        ))}
      </div>
      <button onClick={fetchUsers} disabled={loading}>
        {loading ? "Loading..." : "Load More"}
      </button>
    </>
  );
}

export default UserList;
