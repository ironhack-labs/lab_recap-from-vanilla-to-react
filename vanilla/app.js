const userListContainer = document.getElementById("user-list-container");
const loadMoreBtn = document.getElementById("load-more-btn");

let skip = 0;        
const limit = 10;    

async function fetchAndRenderUsers() {
  try {
    loadMoreBtn.textContent = "Loading...";
    loadMoreBtn.disabled = true;

    const res = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    data.users.forEach((user) => {
      const card = document.createElement("div");
      card.className = "user-card";
      card.innerHTML = `
        <img src="${user.image}" alt="${user.firstName}" />
        <p>${user.firstName} ${user.lastName}</p>
      `;
      userListContainer.appendChild(card);
    });

    skip += limit; 
  } catch (err) {
    console.error("Failed to fetch users:", err);
    userListContainer.insertAdjacentHTML("beforeend", "<p>Something went wrong.</p>");
  } finally {
    loadMoreBtn.textContent = "Load More";
    loadMoreBtn.disabled = false;
  }
}

loadMoreBtn.addEventListener("click", fetchAndRenderUsers);
fetchAndRenderUsers(); 
