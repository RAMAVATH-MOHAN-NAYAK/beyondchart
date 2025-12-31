require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const scrapeOldestArticles = require("./scraper/scrapeOldestBlogs");
const seedArticles = require("./seed/defaultArticles");

const app = express();
app.use(express.json());

connectDB();
app.use("/api/articles", require("./routes/articleRoutes"));

(async () => {
//   await seedArticles();
  await scrapeOldestArticles();
})();



app.listen(5000, () => console.log("Server running on port 5000"));
