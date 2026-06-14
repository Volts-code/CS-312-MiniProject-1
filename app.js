const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

let posts = [];

app.get("/", (req, res) => {
  res.render("index", { posts });
});

app.post("/create", (req, res) => {
  posts.push({
    id: Date.now(),
    author: req.body.author,
    title: req.body.title,
    content: req.body.content,
    createdAt: new Date().toLocaleString()
  });

  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  res.render("edit", { post });
});

app.post("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);

  post.author = req.body.author;
  post.title = req.body.title;
  post.content = req.body.content;

  res.redirect("/");
});

app.post("/delete/:id", (req, res) => {
  posts = posts.filter(
    p => p.id != req.params.id
  );

  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});