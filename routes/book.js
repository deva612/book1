const express = require('express');
const BookController = require('../controller/BookController');

const router = express.Router();
router.use(express.urlencoded({ extended: false }))
router.get('/',(req,res)=>{
    res.render('home')
})


router.post('/add/book',(req,res)=>{

BookController.addBook(req,res)});

router.get('/books',(req,res)=>{
 BookController.getBooks(req,res)});

router.get('/book/:bookId',(req,res)=>{
 BookController.getBookById(req,res)});

// Open Edit Page
router.get('/edit/book/:bookId', (req,res)=>{
    BookController.openEditPage(req,res)});

// Update Book
router.post('/edit/book/:bookId',(req,res)=>{ BookController.editBook(req,res)});

// Delete Book
router.get('/delete/book/:bookId',(req,res)=>{

 BookController.deleteBook(req,res)});

module.exports = router;