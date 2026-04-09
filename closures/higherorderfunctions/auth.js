let user = {
    id: 1,
    name: "kusu",
    phone: "1234567890",
    type: "admin" 
};

function update(id, user) {
    console.log(`Updating user with ID: ${id}`);
    console.log("New User Info:", user);
}

function deleteUser(id) {
    console.log(`Deleting user with ID: ${id}`);
}

function create(user) {
    console.log("Creating new user:", user);
}


function read(id) {
    console.log(`Reading user with ID: ${id}`);
    return { id, name: "kusu", phone: "1234567890", type: "admin" };
}


function authenticate(user, fn, ...args) {
    if (user.type === "admin") {
        console.log(`${user.name} has access to all actions.`);
        fn(...args); 
    } else if (user.type === "manager" && fn !== create) {
        console.log(`${user.name} has access to read, update, and delete.`);
        fn(...args); 
    } else if (user.type === "editor" && (fn === update || fn === read)) {
        console.log(`${user.name} has access to read and update.`);
        fn(...args);
    } else if (user.type === "user" && fn === read) {
        console.log(`${user.name} has access to read only.`);
        fn(...args); 
    } else {
        console.log(`${user.name} does not have permission to perform this action.`);
    }
}

// Example Usage

// Trying to create a user (only admins can create)
authenticate(user, create, { id: 2, name: "Jane Doe", phone: "987-654-3210", type: "user" });

// Trying to update a user (admins, managers, and editors can update)
authenticate(user, update, 1, { name: "John Updated", phone: "111-222-3333" });

// Trying to delete a user (admins and managers can delete)
authenticate(user, deleteUser, 1);

// Trying to read a user (everyone can read)
authenticate(user, read, 1);
