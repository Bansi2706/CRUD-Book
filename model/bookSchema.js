const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
    bookName: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
});

const bookTbl = mongoose.model("book", bookSchema);
module.exports = bookTbl;
