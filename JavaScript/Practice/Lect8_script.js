/*  let bt1 = document.querySelector("#bt1");
/*
bt1.onclick = () =>{
 document.body.style.background = "red";
 };

 bt1.onmouseover = () =>{
document.body.style.background = "yellow";

 }; 

 bt1.addEventListener("dblclick", ()=>{

    console.log("button ko kisne hat lagaya");
 } )
 bt1.addEventListener("dblclick", ()=>{

    console.log("button ko kisne hat lagaya phirse");
 } ) */

//******************************************************* */

//dark them project
/*
let modebtn = document.querySelector("#mode");
let currmodebtn = "light";

modebtn.addEventListener("click", () => {
  if (currmodebtn === "light") {
    document.querySelector("body").style.backgroundColor = "black";
    currmodebtn = "dark";
    console.log(currmodebtn);
  } else {
    currmodebtn = "light";
    document.querySelector("body").style.backgroundColor = "white";
    console.log(currmodebtn);
  }
}); */

let modebtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currmodebtn = "light";

modebtn.addEventListener("click", () => {
  if (currmodebtn === "light") {
    currmodebtn = "dark";
    body.classList.add("dark");
    body.classList.remove("light");
    console.log(currmodebtn);
  } else {
    currmodebtn = "light";
    body.classList.add("light");
    body.classList.remove("dark");
    console.log(currmodebtn);
  }
});
