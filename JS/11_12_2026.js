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


