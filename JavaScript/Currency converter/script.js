const BASE_URL = "https://api.frankfurter.dev/v2/rate";

const dropdowns = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("form button");
let fromcurr = document.querySelector(".from select");
let tocurr = document.querySelector(".to select");
let msg = document.querySelector(".msg");
for (const select of dropdowns) {
  for (currcode in countryList) {
    let Newoption = document.createElement("option");
    Newoption.innerText = currcode;
    Newoption.value = currcode;
    if (select.name === "from" && currcode === "USD") {
      Newoption.selected = "selected";
    } else if (select.name === "to" && currcode === "INR") {
      Newoption.selected = "selected";

      //console.log(code, countryList[code]);
    }
    select.append(Newoption);
  }
  select.addEventListener("change", (evt) => {
    updateflag(evt.target);
  });
}

const updateflag = (element) => {
  //console.log(Element);
  let currcode = element.value;
  //console.log(currcode);
  let countrycode = countryList[currcode];
  // console.log(countrycode);
  let Newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = Newsrc;
};

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = document.querySelector("form input");
  let amtval = amount.value;
  // console.log(amtval);
  if (isNaN(amtval) || amtval < 1) {
    alert("Enter only numbers");
    amtval = 1;
    amount.value = "1";
  }
  const URL = `${BASE_URL}/${fromcurr.value}/${tocurr.value}`;

  //console.log(URL);
  const response = await fetch(URL);
  let data = await response.json();

  // console.log(response.status);
  // console.log(response);
  //console.log(data);
  let rate = data.rate;
  // console.log(rate);
  let finalexchange = amtval * rate;
  //console.log(finalexchange);
  //console.log(msg);
  msg.innerText = `${amtval} ${fromcurr.value} = ${finalexchange} ${tocurr.value}`;
});
