const Article=require("../models/Article");
module.exports=async()=>{
if(await Article.countDocuments())return;
await Article.insertMany(Array.from({length:5},(_,i)=>({
title:`Default Article ${i+1}`,
url:`https://example.com/${i+1}`,
author:"Admin",
summary:"Sample article"
})));
};