const set = new Set(); // memory allocation

set.add(100);
set.add(200);
set.add(300);
set.add(400);
set.add(500);
set.add(600);

set.delete(200);

console.log(set.has(200))

console.log(set.size);

set.clear();

console.log(set);

// remove duplicates from an array;

const arr = [1, 2, 3, 4, 5, 3, 2, 1, 43, 2, 4, 1, 2, 3, 4, 2, 3, 4];

const uniqueSet = new Set(arr);
// const array = [...uniqueSet];
const array = Array.from(uniqueSet);
console.log(array);

// Map -> Constructor Function;

// key -> value pair

const map = new Map();

map.set("name", "Amal");
map.set("age", 20);

const age = map.get("age");

console.log(map.has("age"));

map.delete("age");

console.log(map.size)

map.clear();

console.log(map);

