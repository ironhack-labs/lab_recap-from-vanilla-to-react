let userListContainer = document.getElementById("user-list-container");
let loadMoreBtn = document.getElementById("load-more-btn");

async function fetchUsers() {
  try {
    const respuesta = await fetch("https://dummyjson.com/users");
    const infoUsuario = await respuesta.json();
    infoUsuario.users.forEach((usuario) => {
      const userCard = document.createElement("div");
      userCard.classList.add("user-card");
      const imageUser = usuario.image;
      const nombreUser = usuario.firstName;
      const apellidoUser = usuario.lastName;
      userCard.innerHTML = `
      <img src="${imageUser}" alt="${nombreUser}">
      <p>${nombreUser} ${apellidoUser}</p>
      `;
      userListContainer.appendChild(userCard);
      // ESTOY CARGANDO LOS DATOS, NECESITO AHORA AÑADIRLOS AL HTML
    });
  } catch (error) {
    console.error("Que fallo loco", error);
  } finally {
    loadMoreBtn.disabled = false;
    loadMoreBtn.textContent = "Load more";
  }
}

loadMoreBtn.addEventListener("click", fetchUsers);
