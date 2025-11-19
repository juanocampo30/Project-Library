let newBookButton = document.querySelector('#newBook');
let addBookButton = document.querySelector('#addBook');
let cancelButton = document.querySelector('#cancel');
let bookForm = document.querySelector('#form');
let booksTitle = document.querySelector('#title');
let booksAuthor = document.querySelector('#author');
let bookPages = document.querySelector('#pages');
let bookReadOrNot = document.querySelector('#readOrNot');
bookReadOrNot.selectedIndex = -1;
let libreria = document.querySelector('#libreria');
let arrayOfBooks = [];

function changeStatus(e) {
    let getId = e.target.parentElement.id;
    let bookIndex = arrayOfBooks.findIndex(function (book) {
        return book.id === getId;
    })
    if (arrayOfBooks[bookIndex].readOrNot === 'Yes') {
        arrayOfBooks[bookIndex].readOrNot = 'No';
    } else if (arrayOfBooks[bookIndex].readOrNot === 'No') {
        arrayOfBooks[bookIndex].readOrNot = 'Yes';
    }
    displayBooks();
}

/*-------------------------------------------------------------------------*/

function removeBook(e) {
    let getId = e.target.parentElement.id;
    let bookIndex = arrayOfBooks.findIndex(function (book) {
        return book.id === getId;
    })
    arrayOfBooks.splice(bookIndex, 1);
    displayBooks();
}

/*-------------------------------------------------------------------------*/

function clearForm() {
    booksTitle.value = '';
    booksAuthor.value = '';
    bookPages.value = '';
    bookReadOrNot.value = '';
}

/*-------------------------------------------------------------------------*/

function CreateBook(title, author, pages, readOrNot, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.readOrNot = readOrNot;
    this.id = id;
}

function createBookObject() {

    let title = booksTitle.value;
    let author = booksAuthor.value;
    let pages = bookPages.value;
    let readOrNot = bookReadOrNot.value;
    let id = crypto.randomUUID();

    let book = new CreateBook(title, author, pages, readOrNot, id);

    return book;
}


/*---------------------------------------------------------------------------*/

function pushBookToArray() {

    let book = createBookObject();
    arrayOfBooks.push(book);
}

/*---------------------------------------------------------------------------*/

function displayBooks() {
    libreria.innerHTML = '';
    arrayOfBooks.forEach(function (bookObject) {
        let bookCard = document.createElement('div');
        bookCard.style.boxSizing = 'border-box';
        bookCard.style.border = '3px solid black';
        bookCard.style.padding = '10px';
        let bookCardTitle = document.createElement('div');
        let bookCardAuthor = document.createElement('div');
        let bookCardPages = document.createElement('div');
        let bookCardReadOrNot = document.createElement('div');
        let removeButton = document.createElement('button');
        let changeStatusButton = document.createElement('button');
        bookCardReadOrNot.style.marginBottom = '10px';
        removeButton.setAttribute('type', 'button');
        removeButton.style.marginRight = '10px';
        removeButton.addEventListener('click', removeBook);
        changeStatusButton.setAttribute('type', 'button');
        removeButton.textContent = 'Remove book';
        changeStatusButton.textContent = 'Change Status';
        changeStatusButton.addEventListener('click', changeStatus);
        bookCard.id = bookObject.id;
        bookCardTitle.textContent = `Book title: ${bookObject.title}`;
        bookCardAuthor.textContent = `Book author: ${bookObject.author}`;
        bookCardPages.textContent = `Number of pages: ${bookObject.pages}`;
        if (bookObject.readOrNot === 'Yes') {
            bookCardReadOrNot.textContent = 'I have read this book';
        } else if (bookObject.readOrNot === 'No') {
            bookCardReadOrNot.textContent = 'I have not read this book';
        }
        bookCard.appendChild(bookCardTitle);
        bookCard.appendChild(bookCardAuthor);
        bookCard.appendChild(bookCardPages);
        bookCard.appendChild(bookCardReadOrNot);
        bookCard.appendChild(removeButton);
        bookCard.appendChild(changeStatusButton);
        libreria.appendChild(bookCard);
    })
}

/*---------------------------------------------------------------------------*/

newBookButton.addEventListener('click', function () {
    bookForm.style.display = 'flex';
})

cancelButton.addEventListener('click', function() {
    bookForm.style.display = 'none';
})


addBookButton.addEventListener('click', function () {
    if (booksTitle.value === '' || booksAuthor.value === '' || bookPages.value === '' || bookReadOrNot.value === '') {
        alert("please complete the form");
    } else {
        bookForm.style.display = 'none';
        pushBookToArray();
        displayBooks();
        clearForm();
    }
})