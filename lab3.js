// // 3.1
// const tbody = document.querySelector("#books tbody");
// tbody.prepend(tbody.lastElementChild);

// const rows = [...tbody.querySelectorAll("tr.book")];
// rows.sort((a, b) =>
//   a.querySelector(".title").textContent.localeCompare(
//     b.querySelector(".title").textContent,
//     "ru"
//   )
// );
// rows.forEach(row => tbody.append(row));

// const itemTemplate = document.createElement("template");
// itemTemplate.innerHTML = `
//   <li data-book-id="">
//     <span class="title"></span>
//     <span class="due"></span>
//   </li>
// `;

// const myList = document.querySelector("#my-list");

// ["Гиперион", "Солярис"].forEach((title, index) => {
//   const item = itemTemplate.content.cloneNode(true);
//   const li = item.querySelector("li");
//   li.dataset.bookId = 100 + index;
//   item.querySelector(".title").textContent = title;
//   myList.append(item);
// });


// // 3.2
// const loginSection = document.querySelector("#login");
// const auth = document.querySelector("#auth");

// auth.innerHTML = '<button id="login-btn" type="button">Войти</button>';
// const loginButton = document.querySelector("#login-btn");

// loginButton.addEventListener("click", () => {
//   const hidden = loginSection.classList.toggle("hidden");
//   loginButton.textContent = hidden ? "Войти" : "Закрыть";
// });

// document.addEventListener("keydown", event => {
//   if (event.key === "Escape") {
//     loginSection.classList.add("hidden");
//     loginButton.textContent = "Войти";
//   }
// });

// const heading = document.querySelector("h1");

// const firstHandler = () => console.log("Первый обработчик");
// const secondHandler = () => console.log("Второй обработчик");

// heading.addEventListener("click", firstHandler);
// heading.addEventListener("click", secondHandler);

// heading.removeEventListener("click", firstHandler);

// document.addEventListener("click", event => {
//   console.log(event.type, event.target.tagName, event.clientX, event.clientY);
// });


// // 3.3
// library.find().length
// library.find({ query: "БУЛ" }).map(book => book.title)
// library.find({ genre: "Повесть" }).length
// library.find({ query: "гипер", genre: "Роман" }).length
// library.find({ sortKey: "title" }).map(book => book.title)
// library.find({ sortKey: "year", sortDir: -1 })[0].title
// library.books[0].title


// // 3.4
// state.query = "БУЛ";
// refresh();
// state.query = "";
// state.genre = "Повесть";
// refresh();
// state.genre = "";
// state.sortKey = "year";
// state.sortDir = -1;
// refresh();


// // 3.5
// library.currentUser = library.users[0];
// library.takeBook(4);
// library.getActiveLoans(library.users[0].id);
// library.takeBook(3);
