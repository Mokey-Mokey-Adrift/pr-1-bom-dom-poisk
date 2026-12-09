const orderLog2 = document.querySelector("#order-log");

orderLog2.textContent += "2. order2.js\n";
console.log("order2.js", document.readyState);

window.addEventListener("load", () => {
  orderLog2.textContent += "4. load\n";
  console.log("load", document.readyState);
});
