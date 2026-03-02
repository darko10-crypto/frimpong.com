 document.addEventListener("DOMContentLoaded", function(){

let prices = document.querySelectorAll(".price");

let total = 0;

prices.forEach(function(price){

let value = price.innerText.replace(/,/g,""); 
total += Number(value);

});

document.getElementById("total").innerText =
"GH₵ " + total.toLocaleString();

});
// Calculate Materials Total
let materialPrices = document.querySelectorAll(".price");
let materialTotal = 0;

materialPrices.forEach(function(item){
materialTotal += parseFloat(item.textContent);
});

document.getElementById("total").textContent =
"GH₵ " + materialTotal.toLocaleString();

document.getElementById("materialTotal").textContent =
"GH₵ " + materialTotal.toLocaleString();


// Calculate Workmanship Total
let workPrices = document.querySelectorAll(".workprice");
let workTotal = 0;

workPrices.forEach(function(item){
workTotal += parseFloat(item.textContent);
});

document.getElementById("worktotal").textContent =
"GH₵ " + workTotal.toLocaleString();

document.getElementById("workTotalDisplay").textContent =
"GH₵ " + workTotal.toLocaleString();


// Grand Total
let grandTotal = materialTotal + workTotal;

document.getElementById("grandTotal").textContent =
"GH₵ " + grandTotal.toLocaleString();