const userListContainer = document.getElementById('user-list-container');
const loadMoreBtn = document.getElementById('load-more-btn');

let skip = 0; // Variable para llevar el seguimiento de la cantidad de usuarios ya obtenidos
const limit = 10; // Cantidad de usuarios a obtener por cada solicitud


// Función para obtener usuarios desde la API
async function obtainUsers() {
    try {
        //deshabilitar el botón de cargar más mientras se obtienen los usuarios
        loadMoreBtn.textContent = "Loading...";
        loadMoreBtn.disabled = true;

        const response = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);
        const users = await response.json();

        // Crear elementos para cada usuario y agregarlos al contenedor
        users.users.forEach(user => {
            const userCard = document.createElement('div');
            userCard.classList.add('user-card');

            const img = document.createElement('img');
            img.src = user.image;
            img.alt = `${user.firstName} ${user.lastName}`;

            const name = document.createElement('h2');
            name.textContent = `${user.firstName} ${user.lastName}`;

            // Agregar la imagen y el nombre al contenedor del usuario
            userCard.appendChild(img);
            userCard.appendChild(name);

            // Agregar la tarjeta del usuario al contenedor principal
            userListContainer.appendChild(userCard);

        });

    } catch (error) {
        console.error('Error obtaining users:', error);

    } finally {
        // Habilitar el botón de cargar más después de obtener los usuarios
        loadMoreBtn.textContent = "Load More";
        loadMoreBtn.disabled = false;
        
        // Incrementar el valor de skip para la próxima solicitud (esto se hace UNA sola vez, no dentro del loop)
        skip += limit;
        console.log(skip);
    };
        
    
};


loadMoreBtn.addEventListener('click', () => {
    obtainUsers();
});

// Llamar a la función para obtener los primeros usuarios al cargar la página
obtainUsers();