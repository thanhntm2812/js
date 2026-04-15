/**
 * 🎯 MỤC ĐÍCH
 * - Xử lý string: includes, split, toUpperCase
 */

// // ❌ FAIL: email sai format
// const email1 = "testgmail@.com";

// function isValidEmail(email) {  
//   return email.includes("@");
// }

// console.log("FAIL:", isValidEmail(email1));


let username = "Thanh"
let splitedText = username.split()

console.log(username)

const string1 = "  The cat is yellow.  ";
const string2 = "I have 2 cats. ";
const string3 = "I like the tabby cat.";

//add string
let string4 = string1 + string2 + string3
console.log(string4);

string4 = `${string1}${string2}`
console.log(string4);

string4 = string2.concat("and ",string3," End. ");
console.log(string4);

string4 += string1;
console.log(string4);

console.log("Index of cat in string4: ",string4.indexOf("cat"));
console.log("Search cat in string4: ",string4.search("cat"));

//split
let stringSplit = string4.split(" ");
console.log("string4 after split by space: ", stringSplit);

stringSplit = string4.split();
console.log("string4 after split by nothing: ", stringSplit);

stringSplit = string4.split("cat");
console.log("string4 after split by cat: ", stringSplit);

//replace
let replaceString = string4.replace("cat","Kitten");
console.log("After replace one: ", replaceString);

replaceString = string4.replaceAll("cat","KITTEN");
console.log("After replace all: ", replaceString);

//sub string
let subString = string4.substring(0,9);
console.log("sub string: ", subString);

//include
if (string4.includes("cat")){
    console.log("There are cat in string4");
}else
    console.log("There are no cat in string4");


//trim
console.log("trim string1: ",string1.trim());

//print the char 7 in string
console.log("char 7 in string2 is: ",string2.charAt(7)); 
console.log("char 7 in string2 is: ",string2[7]); 

//compare string
if (string1 > string2){
    console.log(`${string1} is greater than ${string2}`);
}



// string: ""
// number: 3
// decimal: 3.1
// float: 
// double

// object: {}
// array: []