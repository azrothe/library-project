const myLibrary = [];

function Book(title, author, numPages, haveRead) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    } 
    this.title = title;
    this.author = author;
    this.numPages = numPages;
    this.haveRead = haveRead;
    this.id = crypto.randomUUID();
    this.info = function() {
        let haveReadString = ""
        if (haveRead) {
            haveReadString = "have read";
        }
        else {
            haveReadString = "have not read";
        }
        return `${this.title} by ${this.author}, ${this.numPages} pages, ${haveReadString}`;
    }
}

function addBookToLibrary(title, author, numPages, haveRead) {
    myLibrary.push(new Book(title, author, numPages, haveRead));
}

function displayBooks() {
    let bookCards = document.querySelector(".book-cards");
    bookCards.replaceChildren();
    for (book of myLibrary) {
        let bookCard = document.createElement("div");
        bookCard.classList.add("book-card");
        let bookTitle = document.createElement("p");
        bookTitle.textContent = `Title: ${book.title}`;
        bookCard.appendChild(bookTitle);
        let bookAuthor = document.createElement("p");
        bookAuthor.textContent = `Author: ${book.author}`;
        bookCard.appendChild(bookAuthor);
        let bookPages = document.createElement("p");
        bookPages.textContent = `Length: ${book.numPages} pages`;
        bookCard.appendChild(bookPages);
        let bookRead = document.createElement("p");
        if (book.haveRead) {
            bookRead.textContent = "Status: Have read it";
        }
        else {
            bookRead.textContent = "Status: Haven't read it yet";
        }
        bookCard.appendChild(bookRead);
        bookCards.appendChild(bookCard);
    }
}

let addBookButton = document.querySelector(".add-book-button");
let addBookForm = document.querySelector(".add-book-form");
addBookButton.addEventListener("click", () => {
    if (!addBookForm.classList.contains('hidden')) {
        addBookForm.classList.add('hidden');
        addBookButton.textContent = "+ Add Book";
    }
    else {
    addBookForm.classList.remove('hidden');
    addBookButton.textContent = "\u2212 Close Form";
    }
});

let bookForm = document.getElementById('book-form');

bookForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let data = Object.fromEntries(new FormData(bookForm).entries());
    let readBook = data['read-book'];
    let booleanReadBook;
    if (readBook === "yes") {
        booleanReadBook = true;
    }
    else if (readBook === "no") {
        booleanReadBook = false;
    }
    bookForm.reset();
    addBookToLibrary(data.title, data.author, data['num-pages'], booleanReadBook);
    displayBooks();
});