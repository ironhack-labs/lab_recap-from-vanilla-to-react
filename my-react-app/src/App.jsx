import { useState, useEffect } from "react";
import { useRef } from "react"; // Importamos useRef para evitar que se vuelva a ejecutar el useEffect al cambiar el estado de skip
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);

  const hasFetched = useRef(false); // Ref para controlar si ya se ha ejecutado el useEffect  

  const limit = 10;

  // Función para obtener usuarios desde la API
  const obtainUsers = async () => {
    
    try {
      
      setLoading(true);

      const response = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
      const data = await response.json();

      console.log("Obtained users:", data.users);
      // Igual que appendChild pero declarativo
      setUsers((prevUsers) => [...prevUsers, ...data.users]);

      // Incrementar skip UNA sola vez (no dentro del loop)
      setSkip((prevSkip) => prevSkip + limit);

    } catch (error) {
      console.error("Error obtaining users:", error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar usuarios al inicio (como al cargar la página)
  
  useEffect(() => {
    if (!hasFetched.current) {
      obtainUsers();
      hasFetched.current = true;
    }
  }, []);

  return (
    <div className="App">
      <h1>User Profiles</h1>

      {/* Contenedor equivalente a userListContainer */}
      <div id="user-list-container" className="user-list-container">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <img
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
            />
            <h2>
              {user.firstName} {user.lastName}
            </h2>
          </div>
        ))}
      </div>

      {/* Botón equivalente a loadMoreBtn */}
      <button
        id="load-more-btn"
        onClick={obtainUsers}
        disabled={loading}
      >
        {loading ? "Loading..." : "Load More"}
      </button>
    </div>
  );
}

export default App;
