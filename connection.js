const mongoose = require('mongoose')

async function connect() {
    try {
        await mongoose.connect('mongodb://localhost:27017/mearn2026books')
        console.log('database is connected')
    } catch (err) {
        console.log(err)
    }
}

module.exports = connect