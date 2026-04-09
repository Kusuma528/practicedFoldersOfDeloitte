
async function apiCall() {
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/posts');
        let data = await res.json();
        console.log("API data:", data.slice(0, 2)); 
    } catch (err) {
        console.error("API Error:", err);
    }
}

function createUser(name, email, age, password, phone) {
    return {
        name,
        email,
        age,
        password,
        phone
    };
}

let users = [
    createUser("kusu", "kusu@gmail.com", 10, "123", "1234567890"),
    createUser("kuu", "kuu@gmail.com", 109, "1234", "1234567890")
];


async function login(user) {
    let foundUser = users.find(
        (u) => u.name === user.name && u.password === user.password
    );

    if (foundUser) {
        return foundUser;
    } else {
        throw new Error("Invalid login credentials");
    }
}


async function displayUser(user) {
    return users.filter((u) => u.name === user.name);
}


async function loginAndDisplayUser(user) {
    try {
        let loggedInUser = await login(user);
        console.log("Login successful:", loggedInUser);

        let userDetails = await displayUser(loggedInUser);
        console.log("User details:", userDetails);

    } catch (err) {
        console.error("Error:", err.message);
    }
}


async function main() {
    console.log("Start");

    await apiCall(); 

    await loginAndDisplayUser({
        name: "kusu",
        password: "123"
    });

    console.log("End");
}

main();