/**
 * 🎯 MỤC ĐÍCH
 * - Array cơ bản
 */

const users = ["Abc", "B"];

// // ❌ FAIL
// try {
//   console.log(users[5].toUpperCase());
// } catch (err) {
//   console.log("ERROR:", err.message);
// }

// ✅ PASS

// Add an element to end of array
users.push("COCA COLA")
console.log("user: ",users);

//for each
users.forEach(u => console.log(u))

//copy
let copyArray = users.copyWithin(1,0,1);
console.log("copy: ", copyArray);

//pop
users.push("Delete")
console.log("users: ",  users);
users.pop();
console.log("user after pop the last item: ", users);
users.shift();

//find string: find the first matching element
const array = [5, 12, 8, 130, 44];
const find = array.find((element) => element > 40)
console.log("find:  ", find);

//sort
const num = [5, 3, 1, 2, 4];
console.log("sort num: ",num.sort());

const month = ["Dec", "Nov", "May", "Aug", "Oct", "Jan", "March", "Apr", "July", "Jun", "Feb", "Sep"];
console.log("sort month: ", month.sort());

//values
const iterator = month.values();
console.log("value of month array: ");
for  (const value of iterator){
  console.log(value); 
}

//unshift - add element at begining of the array
console.log("new length of num: ", num.unshift(-1,0));
console.log("num after add element at the first: ", num);

//tostring
console.log("array tostring: ",  month.toString());


const test = [
  {name: "A", b: "B", c: "C"},
  {name: "a", b: "b"}
]

//map
console.log(test.map(i => ({name: "THanh"})))
console.log(test)

