/**
 * 🎯 MỤC ĐÍCH
 * - map, filter
 */

const users = [
  { name: "A", age: 20, address: "HCM" },
  { name: "B", age: 30, address: "Ha Noi" },
  { name: "C", age: 35, address: "HCM"},
  { name: "D", age: 25, address: "Da Nang"},
  { name: "E", age: 25, address: "HCM"}
];

// ❌ FAIL
const result = users.filter(u => {
  u.age > 25;
});
console.log(result);

// ✅ PASS
const fixed = users.filter(u => u.age > 25);
console.log("age > 25: ", fixed);

const location = users.filter(u => u.address === "HCM");
console.log("address = HCM: ", location);

const aged = location.filter(u => u.age >=25);
console.log("age >= 25 and address = HCM", aged);

let arrayName = users.map(user => user.name);
console.log("name list: ", arrayName);

let arraryAddress = users.map(user => user.address);
console.log("address list: ", arraryAddress);