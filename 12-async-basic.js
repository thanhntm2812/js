/**
 * 🎯 MỤC ĐÍCH
 * - Async cơ bản
 */

function fakeApi() {
  return new Promise(resolve => {
    setTimeout(() => resolve("DONE"), 1000);
  });
}

// ❌ FAIL
const result = fakeApi();
console.log(result);

// ✅ PASS
async function run() {
  const data = await fakeApi();
  console.log(data);
}

run();
