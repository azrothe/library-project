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