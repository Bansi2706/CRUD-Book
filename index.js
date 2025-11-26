const express = require("express");
const db = require("./config/database");
let mongoose = require("mongoose");
const bookTbl = require("./model/bookSchema");  

const port = 9000;

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded());


// SHOW ALL BOOKS
app.get("/", (req, res) => {
  bookTbl
    .find({})
    .then((allBooks) => {
      return res.render("bookHome", { books: allBooks });
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
});

// CREATE
app.post("/createBook", (req, res) => {
  let { bookName, author, price, category, description } = req.body;

  bookTbl
    .create({
      bookName,
      author,
      price,
      category,
      description,
    })
    .then(() => {
      console.log("Book added...");
      return res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
});

// DELETE
app.get("/deleteBook", (req, res) => {
  let id = req.query.id;

  bookTbl
    .findByIdAndDelete(id)
    .then(() => {
      return res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
});

// EDIT
app.get("/editBook", (req, res) => {
  let id = req.query.id;

  bookTbl
    .findById(id)
    .then((bookData) => {
      return res.render("editBook", { book: bookData });
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
});

// UPDATE
app.post("/updateBook", (req, res) => {
  let { id, bookName, author, price, category, description } = req.body;

  bookTbl
    .findByIdAndUpdate(id, {
      bookName,
      author,
      price,
      category,
      description,
    })
    .then(() => {
      console.log("Book updated...");
      return res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
});

app.listen(port, (err) => {
  if (err) {
    console.log("Server is not connected...");
    return false;
  }
  console.log("Server is running on port", port);
  console.log(`http://localhost:${port}`);
});
