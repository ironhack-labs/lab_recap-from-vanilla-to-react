const userListContainer = document.getElementById("user-list-container");

const loadMoreBtn = document.getElementById("load-more-btn");

async function fetchAndRenderUsers() {
    loadMoreBtn.disabled = true;

try{

  const response = await fetch("https://dummyjson.com/users");
  const jsonResponse = await response.json();
  const users = jsonResponse.users;

  users.forEach((user) => {
    const userCard = document.createElement("div");
    userCard.className = "user-card";
    userCard.innerHTML = `
        <img src="${user.image}" alt="${user.firstName}" />
        <p>${user.firstName} ${user.lastName}</p>
    `;
    userListContainer.appendChild(userCard);
  });

    } catch (error) {
        console.error("Failed to fetch users:", error);

    }  finally{
    loadMoreBtn.disabled = false;
}}

loadMoreBtn.addEventListener("click", fetchAndRenderUsers);
fetchAndRenderUsers();

