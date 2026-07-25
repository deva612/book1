const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    bookId: Number,
    bookName: String,
    author: String,
    category: String,
    price: Number,
    publisher: String,
    quantity: Number
});

module.exports = mongoose.model("Book", bookSchema);