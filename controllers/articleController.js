const Article=require("../models/Article");
exports.createArticle=async(r,s)=>s.json(await Article.create(r.body));
exports.getArticles=async(r,s)=>s.json(await Article.find());
exports.getArticle=async(r,s)=>s.json(await Article.findById(r.params.id));
exports.updateArticle=async(r,s)=>s.json(await Article.findByIdAndUpdate(r.params.id,r.body,{new:true}));
exports.deleteArticle=async(r,s)=>{await Article.findByIdAndDelete(r.params.id);s.json({message:"Deleted"})};