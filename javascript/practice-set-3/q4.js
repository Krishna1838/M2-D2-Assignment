async function getUser() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/999"
        );

        if (!response.ok) {
            throw new Error("User not found. Status: " + response.status);
        }

        const user = await response.json();

        console.log(user.name);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

getUser();