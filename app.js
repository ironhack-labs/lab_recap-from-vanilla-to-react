const apiURL = "https://dummyjson.com/users";
const userListContainer = document.querySelector("#user-list-container");
const loadMoreBtn = document.querySelector("#load-more-btn");
let skip = 0;
const limit = 10;

async function fetchUser() {
  try {
    loadMoreBtn.textContent = "Loading...";
    loadMoreBtn.disabled = true;

    const response = await fetch(`${apiURL}?limit=${limit}&skip=${skip}`);
    const data = await response.json();
    const users = data.users;

    users.map((user) => {
      const user_card = document.createElement("div");
      user_card.setAttribute("class", "user-card");
      user_card.innerHTML = `
        <img src="${user.image}" alt="${user.firstName}" />
         <p>${user.firstName} ${user.lastName}</p>`;
      userListContainer.appendChild(user_card);
    });
    skip = skip + limit;
  } catch (error) {
    console.error("Failed to fetch users:", error);
    userListContainer.innerHTML = "<p>Something went wrong!</p>";
  } finally {
    loadMoreBtn.textContent = "Load More";
    loadMoreBtn.disabled = false;
  }
}

loadMoreBtn.addEventListener("click", fetchUser);
