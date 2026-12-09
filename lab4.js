// // 4.1.1
// document.body.addEventListener("click", () => console.log("BODY"));
// document.querySelector("table#books").addEventListener("click", () => console.log("books"));
// document.querySelector("#books tbody").addEventListener("click", () => console.log("TBODY"));

// // 4.1.2
// document.querySelector("#catalog").addEventListener("click", () => console.log("catalog"));
// document.querySelector("#catalog").addEventListener("click", () => console.log("catalog capture"), true);

// // 4.1.3
// // Нажмите «Взять» у «Мастера и Маргариты».

// // 4.1.4
// document.body.addEventListener("click", () => console.log("BODY"));
// document.querySelector("#books tbody").addEventListener("click", event => event.stopPropagation());
