function helloworld() {
    console.log("hello frnds");
}

function createuser(name, age, email) {
    return { name, age, email };
}

function User(name, age, email) {
    this.name = name;
    this.age = age;
    this.email = email;
}


class Student {
    constructor(name) {
        this.name = name;
    }
}

const literalObject = {
    name: "kusuma"
};

const user = createuser("kusu", 20, "kusu@gmail.com");
const sneha = new User("sneha", 18, "sneha@gmail.com");
const student1 = new Student("kusu");

helloworld();


console.log(helloworld.prototype);
console.log(createuser.prototype);
console.log(User.prototype);
console.log(Student.prototype);

console.log(user.__proto__);
console.log(literalObject.__proto__);
console.log(sneha.__proto__);
console.log(student1.__proto__);