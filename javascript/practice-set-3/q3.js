async function getUser(id) {
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    return await response.json();
}

async function getAllUsers() {
    const users = await Promise.all([
        getUser(1),
        getUser(2),
        getUser(3)
    ]);

    users.forEach(user => {
        console.log("Name:", user.name);
    });
}

getAllUsers();