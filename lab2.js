// // 2.1
// document.querySelector("h1").textContent = "Библиотека колледжа";
// document.querySelector("#year").textContent = new Date().getFullYear();

// const auth = document.querySelector("#auth");
// auth.textContent = "Здравствуйте, Анна!";
// auth.insertAdjacentHTML("beforeend", ' <a href="#">Выйти</a>');

// auth.textContent = "Здравствуйте, <b>Анна</b>!";
// auth.insertAdjacentHTML("beforeend", ' <a href="#">Выйти</a>');
// console.log("2.1, textContent:", auth.innerHTML);

// auth.innerHTML = "Здравствуйте, <b>Анна</b>!";
// auth.insertAdjacentHTML("beforeend", ' <a href="#">Выйти</a>');
// console.log("2.1, innerHTML:", auth.innerHTML);


// // 2.2
// const sortValues = [...document.querySelectorAll("th[data-sort]")].map(th => th.dataset.sort);
// console.log("2.2.1, data-sort:", sortValues);

// document.querySelectorAll(".take").forEach(button => {
//   button.setAttribute("title", button.disabled ? "Книга выдана" : "Взять книгу");
// });

// const book6 = document.querySelector('.book[data-id="6"]');
// book6.dataset.available = "true";

// const book6Button = book6.querySelector(".take");
// book6Button.disabled = false;
// book6Button.textContent = "Взять";
// book6Button.title = "Взять книгу";

// const book6Data = books.find(book => book.id === 6);
// if (book6Data) {
//   book6Data.available = true;
// }

// function normalizeDataset(data) {
//   const result = {};

//   for (const [key, value] of Object.entries(data)) {
//     if (value === "true") {
//       result[key] = true;
//     } else if (value === "false") {
//       result[key] = false;
//     } else if (value.trim() !== "" && !Number.isNaN(Number(value))) {
//       result[key] = Number(value);
//     } else {
//       result[key] = value;
//     }
//   }

//   return result;
// }

// const datasetObjects = [...document.querySelectorAll(".book")]
//   .map(row => ({ ...row.dataset }));

// const normalizedRows = datasetObjects.map(normalizeDataset);

// console.log("2.2.B, data-* как объекты:", datasetObjects);
// console.log("2.2.B, нормализованные объекты:", normalizedRows);


// // 2.3
// document.querySelectorAll(".book").forEach(row => {
//   const rating = Number(row.querySelector(".rating").textContent);

//   if (rating >= 4.5) {
//     row.classList.add("highlight");
//   }
// });

// const login = document.querySelector("#login");
// login.classList.remove("hidden");
// console.log("2.3.2, форма входа показана:", !login.classList.contains("hidden"));
// login.classList.add("hidden");
// console.log("2.3.2, форма входа скрыта:", login.classList.contains("hidden"));

// const firstBookRow = document.querySelector(".book");
// console.log(
//   "2.3.3, у первой строки есть highlight:",
//   firstBookRow.classList.contains("highlight"),
//   "| className:",
//   firstBookRow.className
// );

// const unavailableRows = document.querySelectorAll('.book[data-available="false"]');
// unavailableRows.forEach(row => {
//   row.style.opacity = "0.5";
// });
// console.log("2.3.4, opacity выставлена:", [...unavailableRows].map(row => row.style.opacity));

// unavailableRows.forEach(row => {
//   row.style.removeProperty("opacity");
// });
// console.log("2.3.4, opacity убрана:", [...unavailableRows].map(row => row.style.opacity));

// const zebraStyle = document.createElement("style");
// zebraStyle.textContent = ".odd { background: #f4f4f4 }";
// document.head.append(zebraStyle);

// document.querySelectorAll("#books tbody tr").forEach((row, index) => {
//   if (index % 2 === 0) {
//     row.classList.add("odd");
//   }
// });


// // 2.4
// const myList = document.querySelector("#my-list");

// const hyperionItem = document.createElement("li");
// hyperionItem.textContent = "Гиперион";
// myList.append(hyperionItem);

// const warAndPeaceItem = document.createElement("li");
// warAndPeaceItem.textContent = "Война и мир";
// myList.prepend(warAndPeaceItem);

// const dogHeartItem = document.createElement("li");
// dogHeartItem.textContent = "Собачье сердце";
// myList.firstElementChild.after(dogHeartItem);

// myList.lastElementChild.remove();

// const solarisItem = document.createElement("li");
// solarisItem.textContent = "Солярис";
// myList.children[1].replaceWith(solarisItem);

// const catalogBody = document.querySelector("#books tbody");
// const copiedRow = catalogBody.querySelector("tr.book").cloneNode(true);
// copiedRow.dataset.id = "7";
// copiedRow.querySelector(".title").textContent = "Копия";
// catalogBody.append(copiedRow);

// myList.insertAdjacentHTML("beforebegin", '<p class="demo">beforebegin — перед списком</p>');
// myList.insertAdjacentHTML("afterbegin", "<li>afterbegin — в начале списка</li>");
// myList.insertAdjacentHTML("beforeend", "<li>beforeend — в конце списка</li>");
// myList.insertAdjacentHTML("afterend", '<p class="demo">afterend — после списка</p>');


// // 2.5
// function stars(rating) {
//   const filled = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
//   return "★".repeat(filled) + "☆".repeat(5 - filled);
// }

// function createRow(book) {
//   const available = book.available === true || book.available === "true";

//   const row = document.createElement("tr");
//   row.className = "book";
//   row.dataset.id = book.id;
//   row.dataset.genre = book.genre;
//   row.dataset.available = String(available);

//   const titleCell = document.createElement("td");
//   titleCell.className = "title";
//   titleCell.textContent = book.title;

//   const authorCell = document.createElement("td");
//   authorCell.className = "author";
//   authorCell.textContent = book.author;

//   const yearCell = document.createElement("td");
//   yearCell.className = "year";
//   yearCell.textContent = book.year;

//   const genreCell = document.createElement("td");
//   genreCell.className = "genre";
//   genreCell.textContent = book.genre;

//   const ratingCell = document.createElement("td");
//   ratingCell.className = "rating";
//   ratingCell.dataset.value = book.rating;
//   ratingCell.textContent = stars(book.rating);

//   if (Number(book.rating) >= 4.7) {
//     ratingCell.classList.add("top");
//   }

//   const actionCell = document.createElement("td");
//   const button = document.createElement("button");
//   button.className = "take";
//   button.type = "button";
//   button.disabled = !available;
//   button.textContent = available ? "Взять" : "Выдана";
//   button.title = available ? "Взять книгу" : "Книга выдана";
//   actionCell.append(button);

//   row.append(titleCell, authorCell, yearCell, genreCell, ratingCell, actionCell);
//   return row;
// }

// function renderCatalog(list) {
//   const tbody = document.querySelector("#books tbody");
//   tbody.replaceChildren();

//   if (list.length === 0) {
//     const row = document.createElement("tr");
//     const cell = document.createElement("td");
//     cell.colSpan = 6;
//     cell.textContent = "Книги не найдены";
//     row.append(cell);
//     tbody.append(row);
//     return;
//   }

//   list.forEach(book => tbody.append(createRow(book)));
// }

// console.log("2.5, все книги");
// renderCatalog(books);

// console.log("2.5, только доступные");
// renderCatalog(books.filter(book => book.available));

// console.log("2.5, только жанр «Роман»");
// renderCatalog(books.filter(book => book.genre === "Роман"));

// console.log("2.5, сортировка по году по убыванию (копия массива)");
// const booksByYearDesc = [...books].sort((a, b) => b.year - a.year);
// renderCatalog(booksByYearDesc);

// console.log("2.5, пустой список");
// renderCatalog([]);

// console.log("2.5, название <i>Тест</i> выводится как текст, а не как тег");
// renderCatalog([
//   { id: 99, title: "<i>Тест</i>", author: "Тест", year: 2026, genre: "Тест", available: true, rating: 5 }
// ]);

// renderCatalog(books);


// // 2.6
// function renderHistory(userId) {
//   let history = document.querySelector("#history");

//   if (!history) {
//     const historyTitle = document.createElement("h3");
//     historyTitle.textContent = "История";

//     history = document.createElement("ul");
//     history.id = "history";

//     const list = document.querySelector("#my-list");
//     list.after(historyTitle);
//     historyTitle.after(history);
//   }

//   history.replaceChildren();

//   loans
//     .filter(loan => loan.userId === userId && loan.returnedAt !== null)
//     .forEach(loan => {
//       const book = books.find(item => item.id === loan.bookId);
//       const item = document.createElement("li");
//       item.textContent = `${book.title} — ${stars(loan.rating)}`;
//       history.append(item);
//     });
// }

// function renderMyBooks(userId) {
//   const list = document.querySelector("#my-list");
//   list.replaceChildren();

//   const userLoans = loans.filter(
//     loan => loan.userId === userId && loan.returnedAt === null
//   );

//   if (userLoans.length === 0) {
//     const item = document.createElement("li");
//     item.textContent = "Нет выданных книг";
//     list.append(item);
//   } else {
//     userLoans.forEach(loan => {
//       const book = books.find(item => item.id === loan.bookId);
//       const item = document.createElement("li");
//       item.dataset.bookId = loan.bookId;
//       item.textContent = `${book.title} — взята ${loan.takenAt}`;
//       list.append(item);
//     });
//   }

//   renderHistory(userId);
// }

// console.log("2.6, пользователь 1");
// renderMyBooks(1);

// console.log("2.6, пользователь 2");
// renderMyBooks(2);

// console.log("2.6, неизвестный пользователь 99");
// renderMyBooks(99);

// renderMyBooks(1);
