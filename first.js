const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

const addbtn = document.getElementById("addbtn");

addbtn.addEventListener("click", function () {
  const inputnum1 = num1.value;
  const inputnum2 = num2.value;
  const n1 = Number(inputnum1);
  const n2 = Number(inputnum2);
  const sum = n1 + n2;
  result.innerText = " Result:" + sum;
});

const subbtn = document.getElementById("subbtn");
subbtn.addEventListener("click", function () {
  const inputnum1 = num1.value;
  const inputnum2 = num2.value;
  const n1 = Number(inputnum1);
  const n2 = Number(inputnum2);
  const difference = n1 - n2;
  result.innerText = "Result: " + difference;
});

const mulbtn = document.getElementById("mulbtn");
mulbtn.addEventListener("click", function () {
  const inputnum1 = num1.value;
  const inputnum2 = num2.value;
  const n1 = Number(inputnum1);
  const n2 = Number(inputnum2);
  const multiply = n1 * n2;
  result.innerText = "Result: " + multiply;
});


const divbtn =  document.getElementById("divbtn");
divbtn.addEventListener("click", function () {
const inputnum1 =  num1.value;
const inputnum2 =num2.value;
const n1 = Number(inputnum1);
const n2 = Number(inputnum2);
const divide = n1 / n2 ;
result.innerText = " Result :" + divide;

});