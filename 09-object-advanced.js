/**
 * 🎯 MỤC ĐÍCH
 * - Object nested
 */

const user = {};

// ❌ FAIL
try {
  console.log(user.profile.name);
} catch (err) {
  console.log("ERROR:", err.message);
}

// ✅ FIX
console.log(user.profile?.name);
