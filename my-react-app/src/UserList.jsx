import { useState } from 'react'

function UserList() {
  const [users, setUsers] = useState([])

  return (
    <div className="user-list-container">
      <h2>Lista de Usuarios</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
      <button className="load-more-btn">Cargar más</button>
    </div>
  )
}

export default UserList
