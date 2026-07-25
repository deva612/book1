const express = require('express');
const connect = require('./connection');
const book = require('./routes/book');

const path = require('path')
const app = express()

app.set('view engine', 'ejs')
app.set('views', path.resolve('./views'))
app.use(book)
connect()


app.listen(3000,(err) => {
    if(err){
        console.log(err)

    }else {
        console.log("sever is running on 3000...")
    }
})