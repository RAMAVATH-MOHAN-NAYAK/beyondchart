const r=require("express").Router();
const c=require("../controllers/articleController");
r.post("/",c.createArticle);
r.get("/",c.getArticles);
r.get("/:id",c.getArticle);
r.put("/:id",c.updateArticle);
r.delete("/:id",c.deleteArticle);
module.exports=r;