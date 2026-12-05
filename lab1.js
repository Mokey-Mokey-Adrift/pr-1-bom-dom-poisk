// // 1.1
// console.log(location.href, navigator.language, navigator.onLine, window.innerHeight, window.innerWidth);

// let name = prompt("Введите имя");
// if (name === null) name = "Аноним";
// console.log(name);

// setTimeout(() => {
//     location.hash = "#my";
//     setTimeout(() => { location.hash = "#catalog"; }, 3000);
// }, 3000);

// let timer = 0;
// const timerInterval = setInterval(() => {
//     timer += 1;
//     if (timer === 10) clearInterval(timerInterval);
//     console.log(`Вы на странице ${timer} с`);
// }, 1000);

// // 1.2
// let nav = document.querySelector("nav");
// console.log(nav.childNodes.length, nav.children.length);

// let my = document.getElementById("my");
// console.log(my.childNodes.length, my.children.length);

// let myList = document.getElementById("my-list");
// console.log(myList.childNodes.length, myList.children.length);

// let main = document.querySelector("main");
// console.log(main.childNodes.length, main.children.length);

// console.log(myList.firstChild.nodeType, myList.lastChild.nodeType);

// // 1.3
// const table = document.getElementById("books");
// const thead = table.tHead.rows[0];
// const titles = [...thead.cells].map(el => el.textContent);
// console.log(titles);

// const author3 = table.tBodies[0].rows[2].cells[1].textContent;
// console.log(author3);

// const tbody = table.tBodies[0];
// for (const row of tbody.rows) {
//     console.log(`${row.cells[0].textContent} - ${row.cells[2].textContent}`);
// }

// console.log(tbody.lastElementChild.cells[0].textContent);

// let curr = tbody.firstElementChild;
// while (curr) {
//     console.log(curr.dataset.id);
//     curr = curr.nextElementSibling;
// }

// // 1.4
// const allTitles = [...document.querySelectorAll("td.title")].map(el => el.textContent);
// console.log(allTitles);

// const available = document.querySelectorAll('.book[data-available="true"]').length;
// console.log(available);

// const borrowed = [...document.querySelectorAll('.book[data-available="false"]')]
//     .map(el => el.querySelector(".title").textContent);
// console.log(borrowed);

// const sciFi = [...document.querySelectorAll('.book[data-genre="Фантастика"]')]
//     .map(el => el.querySelector(".title").textContent);
// console.log(sciFi);

// const bulgakov = [...document.querySelectorAll(".book")]
//     .filter(el => el.querySelector(".author").textContent.includes("Булгаков"))
//     .map(el => el.querySelector(".title").textContent);
// console.log(bulgakov);

// const lastCh = document.querySelector(".book:last-child");
// console.log(lastCh);

// const even = document.querySelectorAll(".book:nth-child(even)");
// console.log(even);

// const sort = document.querySelectorAll("th[data-sort]");
// console.log(sort);

// const anchor = document.querySelectorAll('a[href^="#"]');
// console.log(anchor);

// const requiredFields = document.querySelectorAll("#add-form [required]");
// console.log(requiredFields);

// // 1.5
// document.querySelectorAll(".book").forEach(row => row.remove());
// console.log(document.getElementsByClassName("book").length);