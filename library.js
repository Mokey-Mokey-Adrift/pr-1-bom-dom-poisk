// 3.3
class Library {
  constructor({ books = [], users = [], loans = [] } = {}) {
    this.books = books;
    this.users = users;
    this.loans = loans;
    this.currentUser = null;
  }

  // 5.3
  async load() {
    const saved = localStorage.getItem("library");

    if (saved) {
      try {
        const data = JSON.parse(saved);
        this.books = data.books ?? [];
        this.users = data.users ?? [];
        this.loans = data.loans ?? [];
        this.currentUser =
          this.users.find(user => user.id === data.currentUserId) ?? null;
        return;
      } catch {
        localStorage.removeItem("library");
      }
    }

    let data;

    try {
      data = await $.getJSON("seed.json");
    } catch (xhr) {
      throw new Error(
        xhr.status ? `${xhr.status} ${xhr.statusText}` : "Ошибка загрузки"
      );
    }

    this.books = data.books ?? [];
    this.users = data.users ?? [];
    this.loans = data.loans ?? [];
    this.currentUser = null;
  }

  // 5.4
  save() {
    localStorage.setItem(
      "library",
      JSON.stringify({
        books: this.books,
        users: this.users,
        loans: this.loans,
        currentUserId: this.currentUser ? this.currentUser.id : null
      })
    );
  }

  find({ query = "", genre = "", sortKey = "", sortDir = 1 } = {}) {
    const search = String(query).trim().toLowerCase();

    const result = this.books.filter(book => {
      const matchesQuery =
        search === "" ||
        book.title.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search);

      const matchesGenre = genre === "" || book.genre === genre;

      return matchesQuery && matchesGenre;
    });

    if (sortKey) {
      const direction = Number(sortDir) < 0 ? -1 : 1;

      result.sort((a, b) => {
        const left = a[sortKey];
        const right = b[sortKey];

        const comparison =
          typeof left === "number" && typeof right === "number"
            ? left - right
            : String(left).localeCompare(String(right), "ru");

        return comparison * direction;
      });
    }

    return result;
  }

  // 4.3
  login(login, password) {
    const user = this.users.find(
      item =>
        item.login === String(login).trim() &&
        item.password === String(password)
    );

    if (!user) {
      throw new Error("Неверный логин или пароль");
    }

    this.currentUser = user;
    this.save();
    return user;
  }

  logout() {
    this.currentUser = null;
    this.save();
  }

  // 3.5
  takeBook(bookId) {
    if (!this.currentUser) {
      throw new Error("Войдите, чтобы взять книгу");
    }

    const book = this.books.find(item => item.id === Number(bookId));

    if (!book) {
      throw new Error("Книга не найдена");
    }

    if (!book.available) {
      throw new Error("Книга уже выдана");
    }

    const nextId =
      this.loans.reduce((maxId, loan) => Math.max(maxId, loan.id), 0) + 1;

    const loan = {
      id: nextId,
      userId: this.currentUser.id,
      bookId: book.id,
      takenAt: new Date().toISOString().slice(0, 10),
      returnedAt: null,
      rating: null
    };

    this.loans.push(loan);
    book.available = false;
    this.save();

    return loan;
  }

  // 4.5
  returnBook(loanId) {
    const loan = this.loans.find(item => item.id === Number(loanId));

    if (!loan) {
      throw new Error("Выдача не найдена");
    }

    if (loan.returnedAt !== null) {
      throw new Error("Книга уже возвращена");
    }

    loan.returnedAt = new Date().toISOString().slice(0, 10);

    const book = this.books.find(item => item.id === loan.bookId);
    if (book) {
      book.available = true;
    }

    this.save();
    return loan;
  }

  rateLoan(loanId, rating) {
    const loan = this.loans.find(item => item.id === Number(loanId));

    if (!loan) {
      throw new Error("Выдача не найдена");
    }

    if (loan.returnedAt === null) {
      throw new Error("Сначала верните книгу");
    }

    const value = Number(rating);

    if (!Number.isInteger(value) || value < 1 || value > 5) {
      throw new Error("Оценка должна быть целым числом от 1 до 5");
    }

    loan.rating = value;
    this.save();
    return loan;
  }

  getHistory(userId) {
    return this.loans.filter(
      loan => loan.userId === userId && loan.returnedAt !== null
    );
  }

  getActiveLoans(userId) {
    return this.loans.filter(
      loan => loan.userId === userId && loan.returnedAt === null
    );
  }

  // 4.4
  addBook(data = {}) {
    const title = String(data.title ?? "").trim();
    const author = String(data.author ?? "").trim();
    const year = Number(data.year);
    const genre = String(data.genre ?? "").trim();

    if (title.length < 2) {
      throw new Error("Название должно содержать не менее 2 символов");
    }

    if (author === "") {
      throw new Error("Укажите автора");
    }

    if (!Number.isInteger(year) || year < 1450 || year > 2026) {
      throw new Error("Год должен быть целым числом от 1450 до 2026");
    }

    if (!["Роман", "Фантастика", "Повесть"].includes(genre)) {
      throw new Error("Выберите жанр из списка");
    }

    const nextId =
      this.books.reduce((maxId, book) => Math.max(maxId, book.id), 0) + 1;

    const book = {
      id: nextId,
      title,
      author,
      year,
      genre,
      available:
        data.available === undefined
          ? true
          : data.available === true || data.available === "on",
      rating: 0
    };

    this.books.push(book);
    this.save();
    return book;
  }
}
