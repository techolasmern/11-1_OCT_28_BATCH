const student = {
    first_name: "Arjun",
    last_name: "Kumar",
    age: 18,
    address: {
        home: "Home Name",
        town: "Palazhi",
        city: "Kozhikode",
        state: "Keralam",
        country: "India",
    },
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Python"],
    is_active: true
}

console.log(student);

student.first_name = "Akshay";

console.log(student.first_name); // dot notation
console.log(student["address"]["state"]); // bracket notation

// destructure

const fn = student.first_name;
const ln = student.last_name;

console.log(fn + " " + ln);

const { address, first_name, last_name, skills } = student; // alias
const { town } = address;

console.log(first_name, skills, address, town);

// array destructure

const fruits = ["Apple", "Banana", "Orange", "Mango", "Grape"];

const [fv, sv, tv, frv, ffv] = fruits;

console.log(fv, sv, tv, frv, ffv);
