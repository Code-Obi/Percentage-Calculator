"use strict";
let div = document.getElementsByClassName("display")[0];

let input1 = document.getElementsByTagName("input")[0];
let input2 = document.getElementsByTagName("input")[1];
let input3 = document.getElementsByTagName("input")[2];
let input4 = document.getElementsByTagName("input")[3];
let input5 = document.getElementsByTagName("input")[4];
let input6 = document.getElementsByTagName("input")[5];
let total;
let first;
let second;
let third;
let forth;
let fifth;
let display;

let calculateBtn = document.getElementsByTagName("input")[6];
calculateBtn.addEventListener("click", (e) => {
  e.preventDefault();
  first = parseInt(input1.value);
  second = parseInt(input2.value);
  third = parseInt(input3.value);
  forth = parseInt(input4.value);
  fifth = parseInt(input5.value);
  function summing(bangla, english, math, physics, chemistry) {
    let addition = bangla + english + math + physics + chemistry;
    return addition;
  }
  let firstResult = summing(first, second, third, forth, fifth);

  function percentage(tm) {
    let sumTotal = (tm / 500) * 100;
    return sumTotal;
  }
  let grandTotal = percentage(firstResult);

  switch (true) {
    case grandTotal >= 80 && grandTotal < 100:
      display = "You Are Merit";
      break;
    case grandTotal >= 65 && grandTotal < 85:
      display = "You Are In 1st Division";
      break;
    case grandTotal >= 45 && grandTotal < 65:
      display = "You Are In 2nd Division";
      break;
    case grandTotal >= 33 && grandTotal < 45:
      display = "You Are In 3rd Division";
      break;
    case grandTotal > 1 && grandTotal < 33:
      display = "You Are Failed";
      break;
    default:
      display = "Please Enter Valid Percentage !";
      break;
  }
  Math.round(display,4);
  div.innerHTML = "Your Total Percentage Is : " + grandTotal + "<br>" + display;
});
