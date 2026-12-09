const orderLog = document.querySelector("#order-log");

orderLog.textContent += "1. order.js\n";
console.log("order.js", document.readyState);

document.addEventListener("DOMContentLoaded", () => {
  orderLog.textContent += "3. DOMContentLoaded\n";
  console.log("DOMContentLoaded", document.readyState);
});
