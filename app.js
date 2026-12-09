// 3.3
const library = new Library({ books, users, loans });

// 3.4
const state = {
  query: "",
  genre: "",
  sortKey: "",
  sortDir: 1
};

const searchForm = document.querySelector("#search-form");
const queryInput = searchForm.elements.q;
const genreSelect = searchForm.elements.genre;
const catalogBody = document.querySelector("#books tbody");
const catalogHead = document.querySelector("#books thead");
const myList = document.querySelector("#my-list");
const myBookTemplate = document.querySelector("#my-book-template");
const historyList = document.querySelector("#history");
const historyTemplate = document.querySelector("#history-template");

const loginSection = document.querySelector("#login");
const loginForm = document.querySelector("#loginform");
const loginError = document.querySelector("#login-error");
const auth = document.querySelector("#auth");
const message = document.querySelector("#message");

const addForm = document.querySelector("#add-form");
const addError = document.querySelector("#add-error");

// 4.3
function setLoginVisible(visible) {
  loginSection.classList.toggle("hidden", !visible);
  if (visible) {
    loginForm.elements.login.focus();
  }
}

function renderAuth() {
  const button = document.createElement("button");
  button.id = "login-btn";
  button.type = "button";

  if (library.currentUser) {
    button.dataset.action = "logout";
    button.textContent = "Выйти";
    auth.replaceChildren(
      document.createTextNode(`Здравствуйте, ${library.currentUser.name}! `),
      button
    );
    return;
  }

  const isClosed = loginSection.classList.contains("hidden");
  button.dataset.action = isClosed ? "login" : "close";
  button.textContent = isClosed ? "Войти" : "Закрыть";
  auth.replaceChildren(document.createTextNode("Гость. "), button);
}

function showMessage(text) {
  message.textContent = text;
}

function act(action) {
  showMessage("");

  try {
    return action();
  } catch (error) {
    showMessage(error.message);
    return null;
  }
}

auth.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  if (button.dataset.action === "login") {
    setLoginVisible(true);
    renderAuth();
    return;
  }

  if (button.dataset.action === "close") {
    setLoginVisible(false);
    renderAuth();
    return;
  }

  if (button.dataset.action === "logout") {
    act(() => library.logout());
    loginError.textContent = "";
    setLoginVisible(false);
    renderAuth();
    refresh();
    renderMyBooks();
    renderHistory();
  }
});

loginForm.addEventListener("submit", event => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(loginForm));

  try {
    library.login(data.login, data.password);
    loginError.textContent = "";
    loginForm.reset();
    setLoginVisible(false);
    renderAuth();
    refresh();
    renderMyBooks();
    renderHistory();
  } catch (error) {
    loginError.textContent = error.message;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    setLoginVisible(false);
    renderAuth();
  }
});

// 3.4
function stars(rating) {
  const filled = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  return "★".repeat(filled) + "☆".repeat(5 - filled);
}

function createRow(book) {
  const available = book.available === true || book.available === "true";

  const row = document.createElement("tr");
  row.className = "book";
  row.dataset.id = book.id;
  row.dataset.genre = book.genre;
  row.dataset.available = String(available);

  if (!available) {
    row.classList.add("unavailable");
  }

  const titleCell = document.createElement("td");
  titleCell.className = "title";
  titleCell.textContent = book.title;

  const authorCell = document.createElement("td");
  authorCell.className = "author";
  authorCell.textContent = book.author;

  const yearCell = document.createElement("td");
  yearCell.className = "year";
  yearCell.textContent = book.year;

  const genreCell = document.createElement("td");
  genreCell.className = "genre";
  genreCell.textContent = book.genre;

  const ratingCell = document.createElement("td");
  ratingCell.className = "rating";
  ratingCell.dataset.value = book.rating;
  ratingCell.textContent = stars(book.rating);

  if (Number(book.rating) >= 4.7) {
    ratingCell.classList.add("top");
  }

  const actionCell = document.createElement("td");
  const button = document.createElement("button");
  button.className = "take";
  button.type = "button";
  button.disabled = !available;
  button.textContent = available ? "Взять" : "Выдана";
  button.title = available ? "Взять книгу" : "Книга выдана";

  actionCell.append(button);
  row.append(titleCell, authorCell, yearCell, genreCell, ratingCell, actionCell);

  return row;
}

function renderCatalog(list) {
  catalogBody.replaceChildren();

  if (list.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.textContent = "Книги не найдены";
    row.append(cell);
    catalogBody.append(row);
    return;
  }

  list.forEach(book => catalogBody.append(createRow(book)));
}

function refresh() {
  renderCatalog(library.find(state));
}

queryInput.addEventListener("input", event => {
  state.query = event.target.value;
  refresh();
});

genreSelect.addEventListener("change", event => {
  state.genre = event.target.value;
  refresh();
});

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  refresh();
});

// 4.2
catalogHead.addEventListener("click", event => {
  const th = event.target.closest("th[data-sort]");
  if (!th) {
    return;
  }

  const sortKey = th.dataset.sort;

  if (state.sortKey === sortKey) {
    state.sortDir *= -1;
  } else {
    state.sortKey = sortKey;
    state.sortDir = 1;
  }

  refresh();
});

// 3.5
function take(bookId) {
  try {
    const loan = library.takeBook(bookId);
    refresh();
    renderMyBooks();
    renderHistory();
    return loan;
  } catch (error) {
    alert(error.message);
    return null;
  }
}

catalogBody.addEventListener("click", event => {
  const button = event.target.closest("button.take");
  if (!button) {
    return;
  }

  const row = button.closest("tr.book");
  if (!row) {
    return;
  }

  take(Number(row.dataset.id));
});

// 4.4
addForm.addEventListener("submit", event => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(addForm));
  data.available = addForm.elements.available.checked;

  try {
    library.addBook(data);
    addError.textContent = "";
    showMessage("");
    addForm.reset();
    refresh();
  } catch (error) {
    addError.textContent = error.message;
  }
});

// 4.5
function renderMyBooks() {
  myList.replaceChildren();

  if (!library.currentUser) {
    const item = document.createElement("li");
    item.textContent = "Войдите, чтобы увидеть свои книги";
    myList.append(item);
    return;
  }

  const activeLoans = library.getActiveLoans(library.currentUser.id);

  if (activeLoans.length === 0) {
    const item = document.createElement("li");
    item.textContent = "Нет выданных книг";
    myList.append(item);
    return;
  }

  activeLoans.forEach(loan => {
    const book = library.books.find(item => item.id === loan.bookId);
    const fragment = myBookTemplate.content.cloneNode(true);
    const item = fragment.querySelector("li");
    const returnButton = fragment.querySelector(".return");

    item.dataset.bookId = loan.bookId;
    item.dataset.loanId = loan.id;
    returnButton.dataset.loanId = loan.id;

    fragment.querySelector(".title").textContent = book
      ? book.title
      : "Книга не найдена";
    fragment.querySelector(".due").textContent = `— взята ${loan.takenAt}`;

    myList.append(fragment);
  });
}

function renderHistory() {
  historyList.replaceChildren();

  if (!library.currentUser) {
    const item = document.createElement("li");
    item.textContent = "Войдите, чтобы увидеть историю";
    historyList.append(item);
    return;
  }

  const history = library.getHistory(library.currentUser.id);

  if (history.length === 0) {
    const item = document.createElement("li");
    item.textContent = "История пуста";
    historyList.append(item);
    return;
  }

  history.forEach(loan => {
    const book = library.books.find(item => item.id === loan.bookId);
    const fragment = historyTemplate.content.cloneNode(true);
    const item = fragment.querySelector("li");
    const ratingSelect = fragment.querySelector(".rating");

    item.dataset.loanId = loan.id;
    ratingSelect.dataset.loanId = loan.id;
    ratingSelect.value = loan.rating === null ? "" : String(loan.rating);

    fragment.querySelector(".title").textContent = book
      ? book.title
      : "Книга не найдена";
    fragment.querySelector(".returned").textContent =
      `— возвращена ${loan.returnedAt}`;

    historyList.append(fragment);
  });
}

myList.addEventListener("click", event => {
  const button = event.target.closest("button.return");
  if (!button) {
    return;
  }

  const loan = act(() => library.returnBook(Number(button.dataset.loanId)));

  if (loan) {
    refresh();
    renderMyBooks();
    renderHistory();
  }
});

historyList.addEventListener("change", event => {
  const select = event.target.closest("select.rating");
  if (!select || select.value === "") {
    return;
  }

  const loan = act(() =>
    library.rateLoan(Number(select.dataset.loanId), Number(select.value))
  );

  if (loan) {
    renderHistory();
  }
});

// 5.1
window.addEventListener("resize", () => {
  console.log(window.innerWidth);
});

let previousTitle = document.title;

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    previousTitle = document.title;
    document.title = "Вернись";
  } else {
    document.title = previousTitle;
  }
});

// 5.3
async function init() {
  try {
    await library.load();
    refresh();
    renderAuth();
    renderMyBooks();
    renderHistory();
  } catch (error) {
    showMessage("Не удалось загрузить данные: " + error.message);
    refresh();
    renderAuth();
    renderMyBooks();
    renderHistory();
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();
renderAuth();

// 3.4
refresh();

init();
