/**
 * 🎯 MINI PRACTICE
 */

async function run() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();

  const emails = data.map(u => u.email);

  console.log(emails);
}

run();
