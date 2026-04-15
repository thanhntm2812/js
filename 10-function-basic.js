/**
 * 🎯 MỤC ĐÍCH
 * - Function cơ bản
 */

// ❌ FAIL
function greet(name) {
  return "Hello " + name.toUpperCase();
}

let a = () => {}

try {
  console.log(greet());
} catch (err) {
  console.log("ERROR:", err.message);
}

// ✅ PASS
function greet2(name = "Guest") {
  return "Hello " + name.toUpperCase();
}

console.log(greet2());
