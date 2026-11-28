const URL = "https://catfact.ninja/fact";
const getid = document.querySelector("#fact");
const btn = document.querySelector("#btn");

let getFacts = async () => {
  console.log("getting data..");
  let response = await fetch(URL);
  console.log(response.status);
  console.log(response);
  let data = await response.json();
  console.log(data);
  getid.innerText = data.fact;
};
btn.addEventListener("click", getFacts);
