// 3.3
const library = new Library({ books, users, loans });

// 3.4
const state = {
  query: "",
  genre: "",
  sortKey: "",
  sortDir: 1
};

const $searchForm = $("#search-form");
const $queryInput = $searchForm.find("input[name=q]");
const $genreSelect = $searchForm.find("select[name=genre]");
const $catalogBody = $("#books tbody");
const $catalogHead = $("#books thead");
const $myList = $("#my-list");
const $historyList = $("#history");

const $loginSection = $("#login");
const $loginForm = $("#loginform");
const $loginError = $("#login-error");
const $auth = $("#auth");
const $message = $("#message");

const $addForm = $("#add-form");
const $addError = $("#add-error");

function cloneTemplate(selector) {
  return $($(selector).html());
}

// 4.3
function setLoginVisible(visible) {
  $loginSection.stop(true, true).toggleClass("hidden", !visible);

  if (visible) {
    $loginSection.hide().slideDown(200);
    $loginForm.find("input[name=login]").trigger("focus");
  } else {
    $loginSection.slideUp(200);
  }
}

function renderAuth() {
  const $button = $("<button>", {
    id: "login-btn",
    type: "button"
  });

  $auth.empty();

  if (library.currentUser) {
    $button.attr("data-action", "logout").text("Выйти");
    $auth.append(
      $("<span>", { text: `Здравствуйте, ${library.currentUser.name}! ` }),
      $button
    );
    return;
  }

  const isClosed = $loginSection.hasClass("hidden");
  $button
    .attr("data-action", isClosed ? "login" : "close")
    .text(isClosed ? "Войти" : "Закрыть");
  $auth.append($("<span>", { text: "Гость. " }), $button);
}

function showMessage(text) {
  $message.stop(true, true).text(text);

  if (text) {
    $message.fadeIn(150);
  } else {
    $message.fadeOut(150);
  }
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

$auth.on("click", "button[data-action]", function () {
  const action = $(this).data("action");

  if (action === "login") {
    setLoginVisible(true);
    renderAuth();
    return;
  }

  if (action === "close") {
    setLoginVisible(false);
    renderAuth();
    return;
  }

  if (action === "logout") {
    act(() => library.logout());
    $loginError.text("");
    setLoginVisible(false);
    renderAuth();
    refresh();
    renderMyBooks();
    renderHistory();
  }
});

$loginForm.on("submit", function (event) {
  event.preventDefault();

  const data = {};
  $(this).serializeArray().forEach(field => {
    data[field.name] = field.value;
  });

  try {
    library.login(data.login, data.password);
    $loginError.text("");
    $loginForm[0].reset();
    setLoginVisible(false);
    renderAuth();
    refresh();
    renderMyBooks();
    renderHistory();
  } catch (error) {
    $loginError.text(error.message);
  }
});

$(document).on("keydown", event => {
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

  const $row = $("<tr>", {
    class: "book",
    "data-id": book.id,
    "data-genre": book.genre,
    "data-available": String(available)
  });

  if (!available) {
    $row.addClass("unavailable");
  }

  const $title = $("<td>", { class: "title", text: book.title });
  const $author = $("<td>", { class: "author", text: book.author });
  const $year = $("<td>", { class: "year", text: book.year });
  const $genre = $("<td>", { class: "genre", text: book.genre });
  const $rating = $("<td>", {
    class: "rating",
    "data-value": book.rating,
    text: stars(book.rating)
  });

  if (Number(book.rating) >= 4.7) {
    $rating.addClass("top");
  }

  const $button = $("<button>", {
    class: "take",
    type: "button",
    text: available ? "Взять" : "Выдана",
    title: available ? "Взять книгу" : "Книга выдана"
  }).prop("disabled", !available);

  const $action = $("<td>").append($button);

  $row.append($title, $author, $year, $genre, $rating, $action);
  return $row;
}

function renderCatalog(list) {
  $catalogBody.empty();

  if (list.length === 0) {
    $catalogBody.append(
      $("<tr>").append(
        $("<td>", { colspan: 6, text: "Книги не найдены" })
      )
    );
    return;
  }

  $catalogBody.append(list.map(createRow));
}

function refresh() {
  renderCatalog(library.find(state));
}

$queryInput.on("input", function () {
  state.query = $(this).val();
  refresh();
});

$genreSelect.on("change", function () {
  state.genre = $(this).val();
  refresh();
});

$searchForm.on("submit", event => {
  event.preventDefault();
  refresh();
});

// 4.2
$catalogHead.on("click", "th[data-sort]", function () {
  const sortKey = $(this).data("sort");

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

$catalogBody.on("click", "button.take", function () {
  const bookId = Number($(this).closest("tr.book").data("id"));
  take(bookId);
});

// 4.4
$addForm.on("submit", function (event) {
  event.preventDefault();

  const data = {};
  $(this).serializeArray().forEach(field => {
    data[field.name] = field.value;
  });
  data.available = $(this).find("input[name=available]").prop("checked");

  try {
    library.addBook(data);
    $addError.text("");
    showMessage("");
    $addForm[0].reset();
    refresh();
  } catch (error) {
    $addError.text(error.message);
  }
});

// 4.5
function renderMyBooks() {
  $myList.empty();

  if (!library.currentUser) {
    $myList.append($("<li>", { text: "Войдите, чтобы увидеть свои книги" }));
    return;
  }

  const activeLoans = library.getActiveLoans(library.currentUser.id);

  if (activeLoans.length === 0) {
    $myList.append($("<li>", { text: "Нет выданных книг" }));
    return;
  }

  activeLoans.forEach(loan => {
    const book = library.books.find(item => item.id === loan.bookId);
    const $item = cloneTemplate("#my-book-template");
    const $return = $item.find("button.return");

    $item.attr({ "data-book-id": loan.bookId, "data-loan-id": loan.id });
    $return.attr("data-loan-id", loan.id);

    $item.find(".title").text(book ? book.title : "Книга не найдена");
    $item.find(".due").text(`— взята ${loan.takenAt}`);

    $myList.append($item);
  });
}

function renderHistory() {
  $historyList.empty();

  if (!library.currentUser) {
    $historyList.append($("<li>", { text: "Войдите, чтобы увидеть историю" }));
    return;
  }

  const history = library.getHistory(library.currentUser.id);

  if (history.length === 0) {
    $historyList.append($("<li>", { text: "История пуста" }));
    return;
  }

  history.forEach(loan => {
    const book = library.books.find(item => item.id === loan.bookId);
    const $item = cloneTemplate("#history-template");
    const $rating = $item.find("select.rating");

    $item.attr("data-loan-id", loan.id);
    $rating
      .attr("data-loan-id", loan.id)
      .val(loan.rating === null ? "" : String(loan.rating));

    $item.find(".title").text(book ? book.title : "Книга не найдена");
    $item.find(".returned").text(`— возвращена ${loan.returnedAt}`);

    $historyList.append($item);
  });
}

$myList.on("click", "button.return", function () {
  const loanId = Number($(this).data("loanId"));
  const loan = act(() => library.returnBook(loanId));

  if (loan) {
    refresh();
    renderMyBooks();
    renderHistory();
  }
});

$historyList.on("change", "select.rating", function () {
  const $select = $(this);

  if ($select.val() === "") {
    return;
  }

  const loanId = Number($select.data("loanId"));
  const loan = act(() => library.rateLoan(loanId, Number($select.val())));

  if (loan) {
    renderHistory();
  }
});

// 5.1
$(window).on("resize", () => {
  console.log(window.innerWidth);
});

let previousTitle = document.title;

$(document).on("visibilitychange", () => {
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

$("#year").text(new Date().getFullYear());
renderAuth();

// 3.4
refresh();

init();
