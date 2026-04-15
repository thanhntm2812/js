/**
 * 🎯 MỤC ĐÍCH
 * - Làm việc với number
 */

// ❌ FAIL
const result = 0.1 + 0.2;
console.log("FAIL:", result); // không chính xác tuyệt đối

// ✅ PASS
console.log("FIX:", (0.1 + 0.2).toFixed(2));

console.log("value of: ", result.valueOf());

console.log(result.toLocaleString());