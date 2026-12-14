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

// spread & rest operator

const arr = [1, 2, 3];
const array = [...arr]; // pass by value
arr.push(4);
array.push(5);
console.log(array, arr);

// eg: pack -> table ->
// const res = ...arr
console.log([...arr]);

const a = [1, 2];
const b = [3, 4];
console.log([...a, ...b]);

// r]

const obj = { name: "Rahul" };
const obj2 = {...obj};
obj2.name = "Akshay";
console.log(obj, obj2);

const fobj = { name: "A" };
const sobj = { name: "B" };

const obj3 = { ...sobj, ...fobj };
console.log(obj3);

// rest operator

const user = {
    name: "Anjana",
    age: 20,
    place: "Kozhikode"
}

user.college = "GPT"

const { age, ...remainingUser } = user;

console.log(remainingUser);

const [first, ...restFruits] = fruits;

console.log(restFruits);

const updated = { ...user, age: 30, course: "Python"};
console.log(updated);