/**
 * 🎯 MỤC ĐÍCH
 * - Phân biệt null vs undefined
 */

let a;
const b = null;

console.log(a, b);

// ❌ FAIL
try {
  console.log(a.toString());
} catch (err) {
  console.log("ERROR:", err.message);
}

// ✅ FIX
a = 1;
if (a != null) {
  console.log(a.toString());
}
