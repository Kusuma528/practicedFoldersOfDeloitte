class Student {
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }

    study() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.course);
    }
}


let student1 = new Student("KUSUMA", 22, "B.Tech");
let student2 = new Student("LIDIYA", 29, "MBA");
let student3 = new Student("SNEHA", 22, "B.Sc");


student1.study();
student2.study();
student3.study();