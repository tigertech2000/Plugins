// First code, function calling
/*
function myfunction() {
  console.log("Welcome to my code");
  console.log("Welcome to my page");
}
myfunction(); 



*/
// ***********************************************************

/*
function myfunction(msg)  //--- parameter --> input
{
  console.log(msg);
}
myfunction(" I love India");  // passing argument 
*/

//*************************************************************************
// creating function to calculate 2 number
/*
function sum(A , B)
{
  
  console.log("sum of ",A, "&", B, "is", A+B);
} */

//with return key
/*
function sum(A , B)
{
  
  result = A+B;
  return result;
}  */
// *************************************************************************

// Arrow Function

/*
function sum(A , B)
{
  
  console.log("sum of ",A, "&", B, "is", A+B);
} 
const sumfunction = (a, b) => {
  result = a + b;
  return result;
};

let say = () => {

  console.log(" hello");
}; */
// *****************************************************************************
/* create a function using "Function" keyword that takes a string as an argument & returns the number of vowels in the string.

Vowels -> A E I O U 
*/
// function detect(name){

//   for (const index of name) {

//     console.log(index);

//   }
// };
/*
function Detect(name) {
  let count = 0;
  for (const char of name) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }
  console.log("vowels in", name, "are", count);
} */

//same for arrow function
/*
const Detectvowels = (name) =>{

  let count = 0;
  for (const char of name) {
    if (
      char === "a" ||
      char === "A" ||
      char === "i" ||
      char === "I" ||
      char === "e" ||
      char === "E" ||
      char === "o" ||
      char === "O" ||
      char === "U" ||
      char === "u"
    ) {
      count++;
    }
  }
  console.log("vowels in", name, "are", count);

} */
//*****************************************************************************************

// ForEach loop in arrays (methods, call back functions)

// let arr =[1,4,,5,2,7];

// arr.forEach(function printVal(val){

//   console.log(val);
// })
// arrow function
/*let arr =[1,4,,5,2,7];

arr.forEach((val) =>{

  console.log(val);
})*/

// let arr = ["mumbai", "delhu", "chennai"];

// arr.forEach((val) => {
//   console.log(val.toUpperCase());
// });
/*
let arr = ["mumbai", "delhu", "chennai"];

arr.forEach((val, jdx, prr) => {              // ForEach gives us 3 parameter sequensially (array, Index, and what storing inside array)
  console.log(val.toUpperCase(), jdx, prr);
}); */

// Practice question

/* For a given array of numbers, print the square of each value using the ForEach loop*/

arr= [2, 32, 33];

arr.forEach((val) => {
  console.log("Squeare of",val,"is", val ** 2);
});