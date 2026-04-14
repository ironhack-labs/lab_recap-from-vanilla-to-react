const userListContainer = document.getElementById("user-list-container");
const loadMoreBtn = document.getElementById("load-more-btn");

const API_URL = "https://dummyjson.com/users";

const fetchUsers = async () => {
  try {
    // desactivar botón
    loadMoreBtn.disabled = true;
    loadMoreBtn.textContent = "Loading...";

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const users = data.users;

    users.forEach((user) => {
      //crear contenedor tarjeta

      const userCard = document.createElement("div");
      userCard.classList.add("user-card");

      //relleno de la tarjeta
      userCard.innerHTML = `
            <img src="${user.image}" alt="${user.firstName} ${user.lastName}">
            <h3>${user.firstName} ${user.lastName}</h3>
            <p>${user.email}</p>
            `;

      //añadir tarjeta al contenedor
      userListContainer.appendChild(userCard);
    });
  } catch (error) {
    console.error("Error fetching users:", error.message);
    const errorMsg = document.createElement("p");
    errorMsg.textContent = "Failed to load users. Please try again later.";
    userListContainer.appendChild(errorMsg);
  } finally {
    // reactivar botón
    loadMoreBtn.disabled = false;
    loadMoreBtn.textContent = "Load More";
  }
};

//agregar oyente al botón
loadMoreBtn.addEventListener("click", fetchUsers);

fetchUsers(); // Cargar usuarios al iniciar la página
