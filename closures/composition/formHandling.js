function trimData(data) {
    return {
        name: data.name.trim(),
        email: data.email.trim()
    };
}

function validateData(data) {
    if (!data.name || !data.email.includes("@")) {
        throw new Error("Invalid form data");
    }
    return data;
}

function formatData(data) {
    return {
        name: data.name.toLowerCase(),
        email: data.email.toLowerCase()
    };
}

function submitData(data) {
    console.log("Form submitted:", data);
    return data;
}


function pipe(...fns) {
    return function(data) {
        return fns.reduce((acc, fn) => fn(acc), data);
    };
}


// submitData(formatData(validateData(trimData(data))))

const processForm = pipe(
    trimData,
    validateData,
    formatData,
    submitData
);



// let formInput = {
//     name: "  KUSUMA ",
//     email: " KUSUMA@GMAIL.COM "
// };

// try {
//     processForm(formInput);
// } catch (err) {
//     console.log("Error:", err.message);
// }

const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your name: ", function(name) {
    rl.question("Enter your email: ", function(email) {
        const formData = { name, email };

        try {
            processForm(formData); // Run the pipeline
        } catch (err) {
            console.log("Error:", err.message);
        }

        rl.close();
    });
});