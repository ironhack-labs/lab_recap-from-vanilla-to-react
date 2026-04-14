

const API_URL = "https://dummyjson.com/users";
const userListContainer = document.getElementById("user-list-container");
const loadMore = document.getElementById("load-more-btn");
let skip = 0;
const limit = 7;


async function getUsers() {

    try{
        loadMore.textContent = "Loading...";
        loadMore.disabled = true;
        const response = await fetch(`${API_URL}?limit=${limit}&skip=${skip}`);
        if (!response.ok) throw new Error("Conection Error...");

        const data = await response.json();

        data.users.forEach((user) => {
            userListContainer.innerHTML += `<div class="user-card">
                <img src="${user.image}" alt="Foto de ${user.firstName}">
                <h2>${user.firstName}</h2>
            </div>`
            
        });

        skip += limit;
    } catch (error){
        if (userListContainer) { userListContainer.innerHTML = `Error: ${error.message}`}; 
    } finally{
    loadMore.textContent = "Load More";
    loadMore.disabled = false;
    } 
}



loadMore.addEventListener('click', getUsers)