/**
 * 🎯 MỤC ĐÍCH
 * - Object params
 */

// ❌ FAIL
function createUser({ name }) {
  console.log(name);
}

try {
  createUser();
} catch (err) {
  console.log("ERROR:", err.message);
}

// ✅ FIX
function createUser2({ name } = {}) {
  console.log(name);
}

createUser2({ name: "K" });
