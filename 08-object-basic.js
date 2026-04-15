/**
 * 🎯 MỤC ĐÍCH
 * - Object cơ bản
 */

const user = { name: "K" };

// ❌ FAIL
// try {
//   console.log(user.age.toString());
// } catch (err) {
//   console.log("ERROR:", err.message);
// }

// ✅ FIX
console.log(user.age?.toString());
console.log(user.name?.toString())
