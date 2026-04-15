/**
 * 🎯 MỤC ĐÍCH
 * - Async + fetch
 */

// ❌ FAIL
async function getUserFail() {
  const res = fetch("https://jsonplaceholder.typicode.com/users/1");
  console.log(res);
}

getUserFail();

// ✅ PASS
async function getUser() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await res.json();
  console.log(data.name);
}

getUser();
