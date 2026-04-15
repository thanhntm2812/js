/**
 * 🎯 MỤC ĐÍCH
 * - Hiểu boolean và điều kiện
 */

// ❌ FAIL
let role = "user";
if (role == "USEr") {
  console.log("This is a user");
}else {
  role = "admin";
}

// 🔍 Giải thích: dùng = thay vì ===

// ✅ PASS
if (role === "admin") {
  console.log("This is an Admin");
} else {
  console.log("This is Not admin");
}
