import React,{useState, useEffect, useRef}  from "react";
import "./App.css";

function App(){
  const[users, setUsers] = useState([]);
  const[skip, setSkip] = useState(0);
  const[loading, setLoading] = useState(false);

  const hasFetched = useRef(false);
  const limit = 4;
  const API_URL = "https://dummyjson.com/users";
  
  const fetchUsers = async () =>{
    setLoading(true);
    try{
      const response = await fetch(
        `${API_URL}?limit=${limit}&skip=${skip}`
    );
      const data = await response.json();

      setUsers((prevUsers) => [...prevUsers, ...data.users]);
      setSkip((prevSkip) => prevSkip + limit);
    } catch (error){
      console.error("Failed to fetch users:", error);
    } finally{
      setLoading(false);
    } 
  } ;

  useEffect(() => {
    if (hasFetched.current) return;

    fetchUsers();
    hasFetched.current = true;
  }, []);

  return (
    <div className="App">
      <header>
        <h1>User Profiles</h1>
      </header>
      <main>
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
      </main>
    </div>
  );
}

export default App;