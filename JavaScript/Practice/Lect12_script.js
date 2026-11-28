/*
*********Async function*********************
console.log("one");
console.log("two");
setTimeout(() => {console.log("hello")}, 2000);
console.log("three");*/
/* 

*********** Call back********************

function sum(a, b) {
  console.log("Your sum is", a + b);
}

function calculator(a, b, callback) {
  callback(a, b);
}

calculator(1, 2, sum); */

// callback hell

function getdata(ID, getdata) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data is", ID);
      resolve("success");
      if (getdata) {
        getdata();
      }
    }, 5000);
  });
}

// getdata(1, () => {
//     console.log("getting data 2");
//   getdata(2, () => {
//      console.log("getting data 3");
//     getdata(3, () => {
//          console.log("getting data 4");
//       getdata(4);
//     });
//   });
// });
