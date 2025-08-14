// //  this is simple calss export =export class Book.

//   class Book {
//     constructor
//     (bookTitle, isbn, author, genre, quantity, year, borrowedCopies)
    
//     {
//         this.bookTitle = bookTitle;
//         this.isbn = isbn;
//         this.author = author;
//         this.genre = genre;
//         this.quantity = quantity || 1;
//         this.year = year || NaN;
//         this.borrowedCopies = borrowedCopies || 0;

//     }
// }
// // console.log("book class loaded");
// // const book1 = new Book("1984", "1234567890", "George Orwell", "Dystopism",5,1949,0);
// // console.log(book1);

// // export function abc (){
// //     console.log("abc function called");
// // }

// export  default Book;//this is default export you can change name in script.js in import time like import b from './books.js'; because you can do deafult export. 


class Book {
  constructor(
    bookTitle,
    isbn,
    author,
    genre,
    quantity,
    year,
    borrowedCopies
  ) {
    this.bookTitle = bookTitle;
    this.isbn = isbn;
    this.author = author;
    this.genre = genre;
    this.quantity = quantity || 1;
    this.year = year || NaN;
    this.borrowedCopies = borrowedCopies || 0;
  }

  getAvaliableCoppies() {
    const availble = this.quantity - this.borrowedCopies;
    return availble > 0 ? availble : 0;
  }

  borrowCopy() {
    if (this.getAvaliableCoppies() > 0) {
      console.log("hello from borrow");
      this.borrowedCopies++;
      this.quantity--;
    } else {
      const error = document.getElementById("error");
      error.innerText = "No coppies avaliable";
    }
  }

  returnCopy() {
    if (this.borrowedCopies > 0) {
      this.borrowedCopies--;
      this.quantity++;
    } else {
      const error = document.getElementById("error");
      error.innerText = "No Borrowed book";
    }
  }
}

export default Book;