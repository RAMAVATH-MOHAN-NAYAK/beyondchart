const axios=require("axios");
const cheerio=require("cheerio");
const Article=require("../models/Article");
module.exports=async()=>{
const {data}=await axios.get("https://beyondchats.com/blogs/");
const $=cheerio.load(data);
let last=1;
$("a").each((_,e)=>{const t=$(e).text().trim();if(!isNaN(t))last=Math.max(last,t)});
const page=await axios.get(`https://beyondchats.com/blogs/page/${last}/`);
const p$=cheerio.load(page.data);
let arr=[];
p$("article").slice(0,5).each((_,e)=>arr.push({
title:p$(e).find("h2").text().trim(),
url:"https://beyondchats.com"+p$(e).find("a").attr("href"),
summary:p$(e).find("p").first().text().trim()
}));
await Article.insertMany(arr);
};