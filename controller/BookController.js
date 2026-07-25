const Book = require('../models/Book');

// Add Book
const addBook = async (req, res) => {
    try {

        const book = new Book(req.body);

        await book.save();

        res.render('addbooksuccess');

    } catch (err) {

        console.log(err);
        res.send("Error While Adding Book");
    }
};

// Get All Books
const getBooks = async (req, res) => {
    try {

        const books = await Book.find({});

        res.render('booklist', {
            books: books
        });

    } catch (err) {
        console.log(err);
    }
};

// Get Single Book
const getBookById = async (req, res) => {
    try {

        const book = await Book.findOne({
            bookId: req.params.bookId
        });

        if (!book) {
            return res.send("Book Not Found");
        }

        res.send(book);

    } catch (err) {
        console.log(err);
    }
};

// Open Edit Page
const openEditPage = async (req, res) => {

    try {

        const book = await Book.findOne({
            bookId: req.params.bookId
        });

        if (!book) {
            return res.send("Book Not Found");
        }

        res.render("bookeditpage", {
            book: book
        });

    } catch (err) {

        console.log(err);

    }

};

// Update Book
const editBook = async (req, res) => {

    try {

        const book = await Book.findOne({
            bookId: req.params.bookId
        });

        if (!book) {
            return res.send("Book Not Found");
        }

        book.bookName = req.body.bookName;
        book.author = req.body.author;
        book.category = req.body.category;
        book.price = req.body.price;
        book.publisher = req.body.publisher;
        book.quantity = req.body.quantity;

        await book.save();

        res.redirect("/books");

    } catch (err) {

        console.log(err);

    }

};

// Delete Book
const deleteBook = async (req, res) => {

    try {

        await Book.deleteOne({
            bookId: req.params.bookId
        });

        res.redirect("/books");

    } catch (err) {

        console.log(err);

    }

};

module.exports = {
    addBook,
    getBooks,
    getBookById,
    openEditPage,
    editBook,
    deleteBook
};