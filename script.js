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
        if (this.haveRead) {
            haveReadString = "have read";
        }
        else {
            haveReadString = "have not read";
        }
        return `${this.title} by ${this.author}, ${this.numPages} pages, ${haveReadString}`;
    }
    this.toggleRead = function() {
        if (this.haveRead) {
            this.haveRead = false;
        }
        else {
            this.haveRead = true;
        }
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
        bookCard.dataset.uniqueID = book.id;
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
        bookRead.classList.add("book-read");
        if (book.haveRead) {
            bookRead.textContent = "Status: Have read it";
        }
        else {
            bookRead.textContent = "Status: Haven't read it yet";
        }
        bookCard.appendChild(bookRead);
        
        let bookCardIcons = document.createElement("div");
        bookCardIcons.classList.add("book-card-icons");
        
        let changeStatusButton = document.createElement("button");
        bookCardIcons.appendChild(changeStatusButton);
        let changeStatusButtonImg = document.createElement("img");
        changeStatusButtonImg.src = "icons/book-marker-outline.svg";
        changeStatusButtonImg.alt = "Small icon of a book with a marker symbol in the bottom right corner";
        changeStatusButton.appendChild(changeStatusButtonImg);
        
        let removeButton = document.createElement("button");
        bookCardIcons.appendChild(removeButton);
        let removeButtonImg = document.createElement("img");
        removeButtonImg.src = "icons/book-remove-outline.svg";
        removeButtonImg.alt = "Small icon of a book with an X symbol in the bottom right corner";
        removeButton.appendChild(removeButtonImg);
        
        bookCard.appendChild(bookCardIcons);
        
        bookCards.appendChild(bookCard);

        changeStatusButton.addEventListener("click", () => {
            let index = myLibrary.findIndex(book => book.id === bookCard.dataset.uniqueID);
            if (myLibrary[index].haveRead) {
                bookRead.innerHTML = "Status: Haven't read it yet";
            }
            else {
                bookRead.innerHTML = "Status: Have read it";
            }
            myLibrary[index].toggleRead();
        });

        removeButton.addEventListener("click", () => {
            bookCard.remove();
            let index = myLibrary.findIndex(book => book.id === bookCard.dataset.uniqueID);
            if (index !== -1) {
                myLibrary.splice(index, 1);
            }
        });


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