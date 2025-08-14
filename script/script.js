// import  Book  from "./books.js";//
// import library from "./library.js";



// const myLibrary = new library(
//     "city Library",
//     "123 Main St"
// );

// const myLibraryName = document.getElementById("library-name");
// myLibraryName.innerText = myLibrary.name;

// // fetch all form elements
// const bookForm = document.getElementById("add-book-form");

// const bookTitleInput = document.getElementById("book-title");
// const bookAuthor = document.getElementById("book-author");
// const bookISBN = document.getElementById("book-isbn");
// const bookPublication = document.getElementById("book-publication");
// const bookGenre = document.getElementById("book-genre");
// const bookQuantity = document.getElementById("book-quantity");

// console.log(bookForm);

// bookForm.addEventListener("submit", addBookToLibrary);


// function addBookToLibrary(event) {
//     event.preventDefault(); 
//     //event.preventDefault(); prevents the default form submission behavior
//     //which would cause the page to refresh
//     //ka apan preventDefault use karayach karan apan jo form bharto ani dta bharto ty form madhe ani button submit kelyanantar to data refresh nako vahayala mahnun apn preventDefault vaprato.

//     // fetching values from the form inputs

//     const bookTitle = bookTitleInput.value; //value console made store hoil
//     console.log(bookTitle); //value console made store hoil same to all
//     const bookAuthorValue = bookAuthor.value;
//     console.log(bookAuthorValue);
//     const bookISBNValue = bookISBN.value;
//     console.log(bookISBNValue);
//     const bookPublicationValue = bookPublication.value;
//     console.log(bookPublicationValue);
//     const bookGenreValue = bookGenre.value;
//     console.log(bookGenreValue);
//     const bookQuantityValue = bookQuantity.value;
//     console.log(bookQuantityValue); 

//     // Create a new book object
//     const newBook = new Book(
//         bookTitle,
//         bookAuthorValue,
//         bookISBNValue,
//         bookPublicationValue,
//         bookGenreValue,
//         bookQuantityValue
//     );
//     // Add the new book to the library
//     myLibrary.addBook(newBook, displayBooks);
//     console.log(myLibrary);

// }
// function displayBooks (){
//     const bookCollection = document.getElementById("book-collection");
// const div =  document.createElement("div");
// const h2 = document.createElement("h2"); 
// const h3 = document.createElement("h3");
// const p = document.createElement("p");
// const span = document.createElement("span");


 
// // console.log(div);  
// div.classList.add("book-item");
// if(myLibrary.books){

// // div.innerText = "hello";
// // bookCollection.appendChild(div);  

// myLibrary.books.forEach((book) => {
// console.log(book);
// h2.innerText = book.bookTitle;
// h3.innerText = book.author; 
// p.innerText = book.isbn;
// span.innerText = book.quantity;

// div.appendChild(h2);
// div.appendChild(p);
// div.appendChild(h3);
// div.appendChild(span);
// bookCollection.appendChild(div); 
// });
// }

// }


// displayBooks();


import Book from "./books.js";
import Library from "./library.js";

const myLibrary = new Library(
    "City Library",
    "123 Main St"
);

const myLibraryName =
    document.getElementById("library-name");
myLibraryName.innerText = myLibrary.name;

// fetch all forms elements
const bookForm = document.getElementById("add-book-form");
// fetch all input elements from the form
const bookTitleInput =
    document.getElementById("book-title");
const isbnInput = document.getElementById("book-isbn");
const authorInput = document.getElementById("book-author");
const genreInput = document.getElementById("book-genre");
const quantityInput =
    document.getElementById("book-quantity");
const yearInput = document.getElementById("book-published");

console.log(bookForm);

bookForm.addEventListener("submit", addBookToLibrary);

function addBookToLibrary(event) {
    // event.preventDefault prevents the default form submission behavior
    // which would cause a page reload
    event.preventDefault();
    //   fetching values from the form inputs
    const bookTitle = bookTitleInput.value;
    const isbn = isbnInput.value;
    const author = authorInput.value;
    const genre = genreInput.value;
    const quantity = parseInt(quantityInput.value, 10) || 1;
    const year = parseInt(yearInput.value, 10) || NaN;

    // Create a new Book Class instance
    const newBook = new Book(
        bookTitle,
        isbn,
        author,
        genre,
        quantity,
        year
    );
    // Add the new book to the library
    myLibrary.addBook(newBook, myLibrary);
    console.log(myLibrary);
}
myLibrary.displayBooks();